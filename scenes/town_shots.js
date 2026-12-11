// ===== SHOTS for "In this town, everything you draw becomes real"
CAST.forEach(c => c.userData.s0 = c.scale.x);
const baseScale = new Map([[bike, 1.25], [tinyCar, 0.32], [cupcake, 1], [mouth, 1], [puppy, 1], [rocket, 1], [castle, 1], [noDoor, 1], [pancake, 1], [badcake, 0.9], [gift, 1], [like, 1], [subBtn, 1]]);
function reset() {
  ALL.forEach(o => { o.visible = false; });
  CAST.forEach(c => { c.position.set(0, 0, 0); c.rotation.order = 'XYZ'; c.rotation.set(0, 0, 0); c.scale.setScalar(c.userData.s0); });
  for (const [o, s] of baseScale) { o.scale.setScalar(s); o.rotation.set(0, 0, 0); o.position.set(0, 0, 0); }
  cupIn.rotation.set(0, 0, 0); cupIn.position.set(0, 0, 0); mouthOpen(0.15);
  sparks.forEach(s => s.visible = false); poofRing.visible = false; poofRing.material.color.set('#ffffff'); confetti.forEach(c => c.visible = false);
  chalkStick.visible = false; goldStick.visible = false; goldChalk.visible = true; glowL.intensity = 0;
  parked.forEach(c => c.scale.set(1.45, 1.45, 1.45)); mayorCar.scale.set(1.5, 1.5, 1.5);
  rocket.userData.flame.visible = true; puppy.userData.head.rotation.set(0, 0, 0);
}
const show = (...o) => o.forEach(x => x.visible = true);
function put(o, x, y, z, ry = 0) { o.visible = true; o.position.set(x, y, z); o.rotation.set(0, ry, 0); return o; }
function art(a, x, z, prog, alpha = 1, y = 0.06, ry = 0) { a.visible = true; a.position.set(x, y, z); a.rotation.set(-Math.PI / 2, 0, ry); a.userData.set(prog, alpha); }
function popIn(o, s0, t, t0, at) { const k = pop(t, t0); o.visible = t >= t0; o.scale.setScalar(s0 * k); if (at) { burst(at.x, at.y, at.z, t - t0, 4); poof(at.x, 0.3, at.z, t - t0, 4); } }
function puppyAnim(T, run = 0) { puppy.userData.tail.rotation.z = 0.9 + Math.sin(T * 18) * 0.5; puppy.userData.head.rotation.z = Math.sin(T * 6) * 0.15; puppy.position.y += Math.abs(Math.sin(T * (run ? 14 : 5))) * (run ? 0.8 : 0.2); }
function bobBubble(b, o, x, y, z, T) { b.visible = true; b.position.set(x, y + Math.sin(T * 6) * 0.1, z); }
const day = (x, z, o = {}) => env({ x, z, ...o });
const dusk = (x, z, o = {}) => env({ x, z, sunC: '#ffb070', sunI: 3.0, hemiI: 0.9, top: '#3b5fa8', mid: '#e7a77c', bot: '#ffb36b', fog: '#e9b88f', exp: 1.0, sunOff: [-40, 16, -10], ...o });

const SHOTS = {
  t_hook(t, T, d) { day(0, 0); const k = clamp01(t / (d * 0.55)), t0 = d * 0.6;
    put(girl, -1.6, 0, 7.6, Math.PI); animRbx(girl, T, { expr: t > t0 ? 'laugh' : 'happy', draw: t < t0 ? 1 : 0, cheer: t > t0 + 0.2 ? 1 : 0 }); if (t < t0) holdStick(chalkStick, girl);
    art(ART.bike, -1.8, 4, k, t > t0 ? Math.max(0, 1 - (t - t0) * 3) : 1);
    bike.rotation.y = Math.PI / 2; bike.position.set(-1.8, 0, 4); popIn(bike, 1.25, t, t0, V(-1.8, 1.5, 4));
    return { wide: rig(V(0.5, 7.5, -6.5), V(-1.6, 1.4, 5), 50), close: rig(V(1.5, 5.2, -5.5), V(-1.7, 2.2, 5.5), 50) }; },
  t_bike(t, T, d) { day(0, 10); const z = 4 + t * 5; put(bike, -1.8, 0, z, 0); bike.scale.setScalar(1.25);
    put(girl, -1.8, 1.45, z - 0.2, 0); animRbx(girl, T, { expr: 'laugh', sit: 1 }); girl.userData.armL.rotation.x = -1.3; girl.userData.armR.rotation.x = -1.3; girl.userData.body.position.y += 1.6 - 0.2;
    return { wide: rig(V(7, 5, z + 10), V(-1.8, 2.6, z), 48), close: rig(V(4.5, 4.5, z + 9), V(-1.8, 3, z), 46) }; },
  t_car(t, T, d) { day(4, -20); const t0 = d * 0.3; art(ART.car, 4, -22, clamp01(t / (d * 0.25)), t > t0 ? Math.max(0, 1 - (t - t0) * 3) : 1);
    put(tinyCar, 4, 0, -22, Math.PI / 2); popIn(tinyCar, 0.32, t, t0, V(4, 0.6, -22));
    const sitk = ease((t - d * 0.55) / 0.4); put(carMan, 4, 0, -19.2, Math.PI); animRbx(carMan, T, { expr: t > t0 ? (sitk > 0.5 ? 'sad' : 'shocked') : 'happy', crouch: sitk * 0.8, draw: t < t0 ? 1 : 0 });
    if (t < t0) holdStick(chalkStick, carMan);
    return { wide: rig(V(11, 6.5, -31), V(4, 2.2, -20.5), 48), close: rig(V(10, 3, -27.5), V(4, 1.6, -21), 46) }; },
  t_pool(t, T, d) { day(ST.pool, 0); const px = ST.pool; const j = clamp01((t - d * 0.4) / (d * 0.3));
    art(ART.pool, px, 0, 1, 0.35, 0.08);
    let y = 0.1, z = 10.2, rx = 0; if (j > 0) { z = lerp(10.2, 1.5, j); y = lerp(0.1, -3.9, j) + Math.sin(j * Math.PI) * 4; rx = -Math.PI / 2 * j; }
    put(poolMan, px, y, z, Math.PI); poolMan.rotation.x = rx; animRbx(poolMan, T, { expr: j >= 1 ? 'sleepy' : j > 0 ? 'happy' : 'happy', cheer: j <= 0 ? 0 : 0 }); if (j > 0 && j < 1) { poolMan.userData.armL.rotation.x = Math.PI; poolMan.userData.armR.rotation.x = Math.PI; }
    if (j >= 1) stars.forEach((s, i) => { s.visible = true; const a = T * 5 + i * 1.256; s.position.set(px + Math.cos(a) * 1.2, -3.2, 1.5 - 5.2 + Math.sin(a) * 1.2 + 0.0); s.position.z = 1.5 - 5.0 + Math.sin(a) * 1.2; });
    if (j < 0.05) { poolMan.userData.armL.rotation.x = -0.4 + Math.sin(T * 8) * 0.3; poolMan.userData.armR.rotation.x = -0.4 - Math.sin(T * 8) * 0.3; }
    return { wide: rig(V(px + 9, 15, 24), V(px, -2, 0), 46), close: rig(V(px + 7, 6, 18), V(px, 0, 4), 44) }; },
  t_breakfast(t, T, d) { day(ST.kitchen, 0, { sunOff: [10, 30, 40], sunI: 1.6, hemiI: 1.5 }); const kx = ST.kitchen; show(kTable); const t0 = d * 0.5;
    put(mom, kx - 2.4, 0, -2.3, 0); animRbx(mom, T, { expr: t > t0 ? 'laugh' : 'happy', draw: t < t0 ? 0.35 : 0 }); if (t < t0) { mom.userData.armR.rotation.set(-1.2 + Math.sin(T * 9) * 0.2, Math.cos(T * 9) * 0.3, 0); holdStick(chalkStick, mom); }
    art(ART.pancake, kx - 2.4, 1.8, clamp01(t / (d * 0.45)), t > t0 ? 0 : 1, 4.02);
    put(pancake, kx - 2.4, 3.98, 1.8); popIn(pancake, 1, t, t0, V(kx - 2.4, 4.5, 1.8)); show(dad); dad.position.set(kx + 2.4, 0, -2.3); animRbx(dad, T, { expr: 'happy' });
    return { wide: rig(V(kx + 1.5, 8.5, 14), V(kx - 1, 4.4, 0), 46), close: rig(V(kx - 1.5, 8, 11), V(kx - 2.4, 4.8, 0.5), 44) }; },
  t_badcake(t, T, d) { day(ST.kitchen, 0, { sunOff: [10, 30, 40], sunI: 1.6, hemiI: 1.5 }); const kx = ST.kitchen; show(kTable); const t0 = d * 0.35;
    put(dad, kx + 2.4, 0, -2.3, 0); animRbx(dad, T, { expr: t > t0 ? 'sad' : 'happy' }); if (t < t0) { dad.userData.armR.rotation.set(-1.2 + Math.sin(T * 9) * 0.2, Math.cos(T * 9) * 0.3, 0); holdStick(chalkStick, dad); }
    art(ART.badcake, kx + 2.4, 1.8, clamp01(t / (d * 0.3)), t > t0 ? 0 : 1, 4.02);
    put(badcake, kx + 2.4, 3.98, 1.8); popIn(badcake, 0.9, t, t0, V(kx + 2.4, 4.5, 1.8)); badcake.rotation.z = Math.sin(T * 9) * 0.12; badcake.position.y += Math.abs(Math.sin(T * 7)) * 0.2;
    put(mom, kx - 2.4, 0, -2.3, 0.3); animRbx(mom, T, { expr: 'laugh' });
    return { close: rig(V(kx + 3.3, 6.8, 8), V(kx + 2.4, 4.7, 1.2), 42), wide: rig(V(kx + 0.5, 8.5, 14), V(kx + 0.5, 4.4, 0), 44) }; },
  t_arrive(t, T, d) { day(10, -10); const z = -14 + t * 3.2;
    put(bobo, 10.5, 0.4, z, 0); animRbx(bobo, T, { expr: 'happy', walk: 1 }); bobo.userData.armR.rotation.x = -0.2;
    put(suitcase, 11.9, 0.4, z - 0.4, 0); suitcase.rotation.x = 0.25;
    put(reesha, 8.9, 0.4, z + 0.6, 0); animFoxRbx(reesha, T, { expr: 'happy', walk: 1 });
    return { wide: rig(V(14.5, 5.5, z + 14), V(10.2, 3.2, z), 46), close: rig(V(12, 4.8, z + 9), V(10.3, 3.9, z), 42) }; },
  t_gift(t, T, d) { day(10, -2); put(bobo, 8.6, 0.4, -2, Math.PI / 2); animRbx(bobo, T, { expr: t > d * 0.4 ? 'laugh' : 'happy' }); bobo.userData.armL.rotation.x = -1.2; bobo.userData.armR.rotation.x = -1.2;
    put(mayor, 12.6, 0.4, -2, -Math.PI / 2); animRbx(mayor, T, { expr: 'smug', talk: 1 }); mayor.userData.armL.rotation.x = -1.2; mayor.userData.armR.rotation.x = -1.2;
    put(gift, 10.6, 3.35, -2); put(reesha, 9.6, 0.4, 0.4, 0.4); animFoxRbx(reesha, T, { expr: 'happy' });
    return { close: rig(V(10.6, 5, 7.5), V(10.6, 3.8, -2), 46), wide: rig(V(11.5, 6.5, 12), V(10.6, 3.6, -2), 48) }; },
  t_worst(t, T, d) { day(11, -3); wallArtPlane.visible = true; wallArtPlane.position.set(10.3, 0.43, -3.5); wallArtPlane.rotation.set(-Math.PI / 2, 0, 0); wallArtPlane.scale.setScalar(0.8);
    put(bobo, 12.4, 0.4, -1.4, -0.5); animRbx(bobo, T, { expr: 'smug' }); bobo.userData.armL.rotation.set(0.2, 0, 0.7); bobo.userData.armR.rotation.set(0.2, 0, -0.7);
    put(reesha, 8.6, 0.4, -0.2, 0.9); animFoxRbx(reesha, T, { expr: 'meh' }); show(chalkStick); chalkStick.position.set(12.9, 0.5, 0.2); chalkStick.rotation.set(0, 0, Math.PI / 2);
    return { wide: rig(V(15.5, 10.5, 7.5), V(10.8, 1.6, -2.2), 46), close: rig(V(13.4, 5.2, 4.8), V(12.3, 4.3, -1.4), 40) }; },
  t_draw_dog(t, T, d) { day(2, -28); const k = clamp01(t / (d * 0.95)); art(ART.puppy, 2, -30, k);
    put(bobo, 2, 0, -26.2, Math.PI); animRbx(bobo, T, { expr: 'happy', draw: 1 }); holdStick(chalkStick, bobo); put(reesha, 5.2, 0, -26.6, -2.4); animFoxRbx(reesha, T, { expr: 'meh', sit: 1 });
    return { close: rig(V(2.6, 4.8, -35.5), V(2, 1.8, -28), 46), wide: rig(V(4.5, 10, -39), V(2, 0.6, -29), 46) }; },
  t_dog_pop(t, T, d) { day(2, -28); const t0 = 0.08; art(ART.puppy, 2, -30, 1, Math.max(0, 1 - t * 4));
    put(puppy, 2, 0, -30, 0.35); popIn(puppy, 1, t, t0, V(2, 2.5, -30)); puppyAnim(T);
    put(bobo, 0.2, 0, -25.4, 2.4); animRbx(bobo, T, { expr: 'shocked', scare: 0.4 }); put(reesha, -2.2, 0, -26.5, 1.8); animFoxRbx(reesha, T, { expr: 'shocked', scare: 1 });
    const r = rig(V(13, 6, -21.5), V(1.6, 2.8, -28), 50); return { shake: r, wide: r, close: rig(V(10, 5, -24), V(2.4, 3.2, -29.4), 46) }; },
  t_dog_talk(t, T, d) { day(2, -28); put(puppy, 2, 0, -30, 0.35); puppyAnim(T);
    const b = t < d * 0.33 ? bubble : t < d * 0.66 ? bubble2 : bubble3; bobBubble(b, null, 2.6, 5.9, -30.2, T); b.scale.set(3.0, 1.5, 1);
    put(bobo, 0.2, 0, -25.4, 2.4); animRbx(bobo, T, { expr: t > d * 0.66 ? 'shocked' : 'laugh' }); put(reesha, -2.2, 0, -26.5, 1.8); animFoxRbx(reesha, T, { expr: 'shocked' });
    return { wide: rig(V(14, 7, -19.5), V(2.4, 4, -28.5), 50), close: rig(V(10.5, 6, -23.5), V(3.2, 4.4, -29.6), 46) }; },
  t_reesha_meh(t, T, d) { day(4, -27); put(reesha, 5.2, 0, -26.4, 0.4); animFoxRbx(reesha, T, { expr: 'meh' });
    put(puppy, 1.4, 0, -27.5, 0.2); puppyAnim(T); puppy.userData.head.rotation.y = 0.3;
    return { wide: rig(V(7.8, 3.6, -18.5), V(4.4, 1.9, -26.6), 42), close: rig(V(6.6, 2.6, -21.2), V(5.2, 1.9, -26.4), 38) }; },
  t_park_laugh(t, T, d) { day(ST.park, -8); const pk = ST.park;
    put(bobo, pk - 1, 0, -2, 0.5); animRbx(bobo, T, { expr: 'sad' }); put(puppy, pk - 4.5, 0, -4.5, 0.5); puppyAnim(T);
    [[girl, 1.5, -10], [kidRocket, 3.8, -12], [kidCastle, 0, -13.5], [kidBoy, 2.4, -15.5]].forEach(([k, x, z], i) => { put(k, pk + x, 0, z, -0.2); animRbx(k, T + i, { expr: 'laugh', point: i % 2 ? 0 : 1, jump: Math.abs(Math.sin(T * 7 + i)) * 0.25 }); });
    return { close: rig(V(pk + 3, 4.5, -2.5), V(pk + 2, 3.2, -12.5), 50), wide: rig(V(pk - 3, 6, 9), V(pk + 1, 3, -8), 50) }; },
  t_kids_draw(t, T, d) { day(ST.park, -24); const pk = ST.park, t1 = d * 0.25, t2 = d * 0.55;
    art(ART.rocket, pk - 2.5, -22, clamp01(t / t1), t > t1 ? 0 : 1); art(ART.castle, pk + 3, -31, clamp01((t - t1 * 0.5) / t2), t > t2 ? 0 : 1);
    put(rocket, pk - 2.5, 0, -22); popIn(rocket, 1, t, t1, V(pk - 2.5, 3, -22)); rocket.position.y = t > t1 + 0.6 ? Math.min(6, (t - t1 - 0.6) * 4) : 0; rocket.userData.flame.visible = rocket.position.y > 0; rocket.userData.flame.scale.y = 1 + Math.sin(T * 40) * 0.2;
    put(castle, pk + 3, 0, -31); popIn(castle, 1, t, t2, V(pk + 3, 3, -31));
    put(kidRocket, pk - 5, 0, -18.5, 0.5); animRbx(kidRocket, T, { expr: t > t1 ? 'laugh' : 'happy', draw: t < t1 ? 1 : 0, cheer: t > t1 ? 1 : 0 }); put(kidCastle, pk + 3.5, 0, -26.5, -0.2); animRbx(kidCastle, T, { expr: t > t2 ? 'laugh' : 'happy', draw: t < t2 ? 1 : 0, cheer: t > t2 ? 1 : 0 });
    return { wide: rig(V(pk + 1, 9, -1), V(pk, 4.5, -25), 52), close: rig(V(pk - 0.5, 6, -9), V(pk - 2.5, 4.5, -22), 50) }; },
  t_no_door(t, T, d) { day(ST.park, -40); const pk = ST.park, t0 = 0.12; art(ART.house, pk, -40, 1, Math.max(0, 1 - t * 3));
    put(noDoor, pk, 0, -40); popIn(noDoor, 1, t, t0, V(pk, 3, -40));
    const a = -0.4 + t * 1.2; put(bobo, pk + Math.sin(a) * 6.5, 0, -40 + Math.cos(a) * 5.4, a + Math.PI / 2); animRbx(bobo, T, { expr: t > d * 0.4 ? 'shocked' : 'happy', walk: 1 }); bobo.rotation.y = a + Math.PI / 2 + Math.PI;
    put(kidBoy, pk - 9, 0, -31, 0.9); animRbx(kidBoy, T, { expr: 'laugh', point: 1 });
    return { close: rig(V(pk + 7, 5.5, -26), V(pk + 1.5, 3.8, -37.5), 46), wide: rig(V(pk + 10, 9, -22), V(pk, 4, -40), 46) }; },
  t_window(t, T, d) { day(ST.park, -40); const pk = ST.park; put(noDoor, pk, 0, -40);
    put(bobo, pk - 1.8, 1.6, -35.4, 0); bobo.rotation.order = 'YXZ'; bobo.rotation.set(1.2, Math.PI, 0); animRbx(bobo, T, { expr: 'scared' }); bobo.userData.legL.rotation.x = Math.sin(T * 16) * 0.7; bobo.userData.legR.rotation.x = -Math.sin(T * 16) * 0.7;
    put(reesha, pk + 4.5, 0, -31, -0.6); animFoxRbx(reesha, T, { expr: 'meh' });
    return { wide: rig(V(pk + 2, 4, -24), V(pk - 1.5, 2.8, -36), 46), close: rig(V(pk + 1.5, 3.6, -27.5), V(pk - 1.6, 2.6, -36), 44) }; },
  t_rule2(t, T, d) { dusk(ST.square, -10); const sq = ST.square; glowL.position.set(sq, 6, -11); glowL.intensity = 40 + Math.sin(T * 6) * 10; burst(sq, 5, -12, (t * 0.7) % 0.8, 2, 20);
    return { wide: rig(V(sq, 7, 22), V(sq, 5, -12), 44), close: rig(V(sq + 0.5, 5.6, -4.5), V(sq, 5, -12), 38) }; },
  t_golden(t, T, d) { dusk(ST.square, -10); const sq = ST.square; glowL.position.set(sq, 6, -11); glowL.intensity = 45; goldChalk.rotation.y = T * 0.6; burst(sq, 5, -12, (t * 0.7) % 0.8, 2, 20);
    return { wide: rig(V(sq + 5, 6.2, 3), V(sq + 2.2, 5, -11), 46), close: rig(V(sq + 1.4, 5.6, -5.8), V(sq + 0.4, 5.1, -12), 38) }; },
  t_sunflower(t, T, d) { dusk(ST.square, -30); const sq = ST.square; put(mayor, sq - 30, 0, -52, 0.3); animRbx(mayor, T, { expr: 'scared' });
    const up = ease(t / d);
    return { close: rig(V(sq - 22, 4, -36), V(sq - 33, lerp(8, 50, up), -58), 52), wide: rig(V(sq - 6, 8, 14), V(sq - 30, 36, -58), 52) }; },
  t_guard(t, T, d) { dusk(ST.square, -10); const sq = ST.square; put(stool, sq + 10, 0, -10.8); put(guard, sq + 10, 0.4, -10.5, -0.5); animRbx(guard, T, { expr: 'sleepy', sit: 1 }); guard.userData.body.position.y += 1.95; guard.userData.neck.rotation.x = 0.35 + Math.sin(T * 1.5) * 0.08;
    zzz.visible = true; zzz.position.set(sq + 10.5, 7.5 + (T % 1.5) * 0.8, -10.5); zzz.material.opacity = 1 - (T % 1.5) / 1.5; glowL.position.set(sq, 6, -11); glowL.intensity = 40;
    return { wide: rig(V(sq + 15, 5.5, 1), V(sq + 8, 3.5, -11), 46), close: rig(V(sq + 13, 5, -1.5), V(sq + 10, 3.6, -10.6), 44) }; },
  t_pickup(t, T, d) { dusk(ST.square, -10); const sq = ST.square; const got = t > d * 0.35; glowL.position.set(sq, 6, -11); glowL.intensity = 45;
    put(bobo, sq + 2.7, 0, -11.6, -Math.PI / 2 + 0.9); animRbx(bobo, T, { expr: got ? 'smug' : 'happy', point: got ? 0 : 1 }); if (got) { goldChalk.visible = false; bobo.userData.armR.rotation.set(-2.6, 0, 0); holdStick(goldStick, bobo); burst(goldStick.position.x, goldStick.position.y, goldStick.position.z, t - d * 0.35, 2.5, 30); }
    return { wide: rig(V(sq - 4, 7, 2), V(sq + 1.5, 4.6, -11.5), 48), close: rig(V(sq - 2.5, 5.8, -3), V(sq + 2, 4.8, -11.5), 44) }; },
  t_reesha_stop(t, T, d) { dusk(ST.square, -6); const sq = ST.square; const z = -10 + t * 2.5;
    put(bobo, sq + 2.5, 0, z, 0.3); animRbx(bobo, T, { expr: 'smug', walk: 1 }); bobo.userData.armR.rotation.x = -2.4; holdStick(goldStick, bobo);
    put(reesha, sq + 2.6, 0, z - 2.6, 0.2); animFoxRbx(reesha, T, { expr: 'scared', run: 1, jump: Math.abs(Math.sin(T * 9)) * 0.8 });
    return { wide: rig(V(sq + 9, 4.8, z + 9), V(sq + 2.4, 2.8, z - 1), 46), close: rig(V(sq + 8, 4.5, z + 7.5), V(sq + 2.5, 3, z - 1), 44) }; },
  t_idea(t, T, d) { dusk(ST.square, -4); const sq = ST.square; put(bobo, sq, 0, -4, 0.15); animRbx(bobo, T, { expr: 'happy' }); bobo.userData.armR.rotation.set(-2.2, 0, 0.3); bobo.userData.neck.rotation.z = Math.sin(T * 3) * 0.12; holdStick(goldStick, bobo);
    burst(sq + 0.4, 7.5, -4, (t * 1.2) % 0.8, 1.8, 18);
    return { close: rig(V(sq + 0.8, 5, 3.6), V(sq, 4.4, -4), 40), wide: rig(V(sq + 2.6, 6, 8.5), V(sq, 3.8, -4), 44) }; },
  t_cupcake(t, T, d) { dusk(ST.square, 0); const sq = ST.square, t0 = d * 0.45; art(ART.cupcake, sq + 2.2, 0.5, clamp01(t / (d * 0.4)), t > t0 ? Math.max(0, 1 - (t - t0) * 3) : 1);
    put(bobo, sq - 1.4, 0, -1.8, 0.4); animRbx(bobo, T, { expr: t > t0 ? 'laugh' : 'happy', draw: t < t0 ? 1 : 0, cheer: t > t0 + 0.3 ? 0.6 : 0 }); holdStick(goldStick, bobo);
    put(cupcake, sq + 2.2, 0, 0.5); popIn(cupcake, 1, t, t0, V(sq + 2.2, 1.5, 0.5)); put(reesha, sq - 3.2, 0, 1.5, 0.3); animFoxRbx(reesha, T, { expr: t > t0 ? 'happy' : 'meh' });
    return { wide: rig(V(sq + 1, 8, 12), V(sq + 0.4, 1.8, -0.5), 48), close: rig(V(sq + 0.3, 4.6, 11.5), V(sq + 0.3, 2.8, -0.5), 50) }; },
  t_grow1(t, T, d) { dusk(ST.square, 0); const sq = ST.square; put(cupcake, sq + 1.5, 0, -2); cupcake.scale.setScalar(lerp(1, 3, ease(t / d)) + Math.sin(T * 20) * 0.03);
    put(bobo, sq - 2.2, 0, 3.5, 0.3); animRbx(bobo, T, { expr: 'shocked' }); holdStick(goldStick, bobo); put(reesha, sq + 2.4, 0, 4.5, -0.3); animFoxRbx(reesha, T, { expr: 'shocked' });
    return { close: rig(V(sq + 0.5, 5, 16), V(sq, 4, 0), 50), wide: rig(V(sq + 1, 7, 20), V(sq, 4.5, 0), 52) }; },
  t_grow2(t, T, d) { dusk(ST.square, 0); const sq = ST.square; put(cupcake, sq + 1.5, 0, -2); cupcake.scale.setScalar(lerp(3, 7, ease(t / d)));
    put(bobo, sq - 2.5, 0, 9 + t * 2, 0); animRbx(bobo, T, { expr: 'scared', walk: 1 }); put(reesha, sq + 2.5, 0, 10 + t * 2, -0.2); animFoxRbx(reesha, T, { expr: 'scared', run: 1 });
    return { wide: rig(V(sq + 1, 6, 32), V(sq, 9, 0), 56), close: rig(V(sq + 1, 5, 27), V(sq - 1, 8, 0), 54) }; },
  t_grow3(t, T, d) { dusk(ST.square, 0); const sq = ST.square; put(cupcake, sq + 1.5, 0, -2); cupcake.scale.setScalar(lerp(7, 15, ease(t / d)));
    put(bobo, sq - 2.2, 0, 40, 0.1); animRbx(bobo, T, { expr: 'scared', scare: 1 }); put(reesha, sq + 1.8, 0, 41, -0.1); animFoxRbx(reesha, T, { expr: 'scared', scare: 1 });
    const r = rig(V(sq + 3, 2.5, 52), V(sq, 17, 0), 62); return { shake: r, wide: r, close: rig(V(sq + 2, 3, 50), V(sq, 20, 0), 62) }; },
  t_roll(t, T, d) { day(0, -50, { sunOff: [-40, 18, -6], sunC: '#ffc080' }); const z = -112 + t * 48;
    put(cupcake, 0, 0, z); cupcake.scale.setScalar(4.2); cupIn.rotation.set(0, 0, Math.PI / 2); cupIn.position.set(0, 0, 0); cupcake.position.y = 4.6 * 1.0; cupcake.rotation.x = t * 6;
    parked.forEach(c => { if (z + 9 > c.position.z && z - 40 < c.position.z) { const sq = clamp01((z + 9 - c.position.z) / 3); c.scale.set(1.45, 1.45 * (1 - 0.8 * sq), 1.45); } });
    return { shake: rig(V(11, 4, -14), V(0, 5, -62), 52), wide: rig(V(11, 4, -14), V(0, 5, -62), 52), close: rig(V(9, 3.5, -30), V(0, 4.5, -70), 46) }; },
  t_flat(t, T, d) { day(-6, -150, { sunOff: [-40, 18, -6], sunC: '#ffc080' }); mayorCar.scale.set(1.5, 0.3, 1.5);
    put(mayor, -1.2, 0, -145.5, 0.9); animRbx(mayor, T, { expr: 'cry' }); mayor.userData.armL.rotation.set(-2.6, 0, 0.4); mayor.userData.armR.rotation.set(-2.6, 0, -0.4);
    put(cupcake, 0, 4.6, -200 - t * 20); cupcake.scale.setScalar(4.2); cupIn.rotation.set(0, 0, Math.PI / 2); cupcake.rotation.x = -t * 6;
    return { close: rig(V(5, 5, -136), V(-3, 2.5, -148), 48), wide: rig(V(6, 7, -130), V(-3.5, 2.5, -152), 50) }; },
  t_run(t, T, d) { day(0, -30, { sunOff: [-40, 18, -6], sunC: '#ffc080' }); const base = -36 + t * 9;
    CROWD.forEach((c, i) => { put(c, -5 + (i % 4) * 3.2 + (i > 3 ? 1.5 : 0), 0, base - (i > 3 ? 4 : 0) - hash(i) * 2, 0); animRbx(c, T + i * 0.3, { expr: 'scared', run: 1 }); if (i % 2) { c.userData.armL.rotation.set(-2.6, 0, 0.4); c.userData.armR.rotation.set(-2.6, 0, -0.4); } });
    put(puppy, 6.5, 0, base - 1, -Math.PI / 2 + 0.0); puppy.rotation.y = -Math.PI / 2; puppyAnim(T, 1); bobBubble(bubble2, null, 6.5, 6.8, base - 1, T);
    put(cupcake, 0, 4.6, base - 30); cupcake.scale.setScalar(4.2); cupIn.rotation.set(0, 0, Math.PI / 2); cupcake.rotation.x = t * 5;
    return { wide: rig(V(2, 5, base + 13), V(0, 4.5, base - 8), 48), close: rig(V(1, 4.5, base + 8), V(0, 4, base - 3), 44) }; },
  t_rocket(t, T, d) { day(0, -55, { sunOff: [-40, 18, -6], sunC: '#ffc080' }); put(cupcake, 0, 0, -62); cupcake.scale.setScalar(9);
    const k = clamp01(t / (d * 0.45)); put(rocket, lerp(14, 3.2, k), lerp(6, 21, k), lerp(-28, -58, k)); rocket.rotation.set(-0.9 * (1 - k * 0.3), 0, 0.45);
    if (k >= 1) { rocket.rotation.set(-0.5, 0, 0.55 + Math.sin(T * 30) * 0.03); rocket.userData.flame.visible = Math.sin(T * 25) > 0.3; burst(3.2, 21, -58, t - d * 0.45, 3, 25); } rocket.userData.flame.scale.y = 1 + Math.sin(T * 40) * 0.25;
    put(kidRocket, 6, 0, -22, Math.PI - 0.2); animRbx(kidRocket, T, { expr: k >= 1 ? 'shocked' : 'happy', point: 1 });
    return { close: rig(V(14, 9, -30), V(4, 16, -56), 50), wide: rig(V(16, 6, -14), V(2, 15, -58), 52) }; },
  t_idea2(t, T, d) { day(3, -20, { sunOff: [-40, 18, -6], sunC: '#ffc080' }); put(bobo, 3, 0, -20, 0.2); animRbx(bobo, T, { expr: t > d * 0.45 ? 'smug' : 'happy' }); bobo.userData.armR.rotation.set(-2.4, 0, 0.2); holdStick(goldStick, bobo);
    if (t > d * 0.45) burst(3.3, 7.8, -20, (t - d * 0.45) % 0.8, 1.8, 20);
    put(reesha, 6, 0, -18.5, -0.6); animFoxRbx(reesha, T, { expr: 'meh' });
    return { wide: rig(V(5.5, 5.5, -9.5), V(3.3, 4, -20), 44), close: rig(V(3.8, 4.9, -13.6), V(3.1, 4.4, -20), 40) }; },
  t_mouth_draw(t, T, d) { day(0, -32, { sunOff: [-40, 18, -6], sunC: '#ffc080' }); const k = clamp01(t / (d * 0.55)), t0 = d * 0.6;
    art(ART.mouth, 0, -32, k, t > t0 ? Math.max(0, 1 - (t - t0) * 2) : 1); const [u, v] = ART.mouth.userData.tip(k);
    put(bobo, (u - 0.5) * 16, 0, -32 + (v - 0.5) * 16 + 1.2, Math.PI); animRbx(bobo, T, { expr: 'smug', draw: t < t0 ? 1 : 0 }); holdStick(goldStick, bobo);
    if (t > t0) { bobo.position.set(2.5, 0, -18); animRbx(bobo, T, { expr: 'laugh', cheer: 1 }); bobo.rotation.y = 0.3; }
    put(mouth, 0, 7, -32); mouth.scale.setScalar(1.7 * pop(t, t0, 0.5)); mouth.visible = t > t0; mouthOpen(0.15 + Math.sin(T * 4) * 0.05); if (t > t0) burst(0, 7, -32, t - t0, 9, 60, 1.0);
    return { wide: rig(V(0, 27, -7), V(0, 0, -31), 52), close: rig(V(3, 7, -2), V(0, 6.5, -30), 52) }; },
  t_mouth_ugly(t, T, d) { day(0, -32, { sunOff: [-40, 18, -6], sunC: '#ffc080' }); put(mouth, 0, 7.5, -32); mouth.scale.setScalar(1.7); mouthOpen(0.3 + Math.sin(T * 5) * 0.2); mouth.rotation.z = Math.sin(T * 2) * 0.05;
    put(bobo, 2.5, 0, -17, 0.4); animRbx(bobo, T, { expr: 'laugh' }); put(reesha, -2.5, 0, -16, -0.3); animFoxRbx(reesha, T, { expr: 'meh' });
    return { wide: rig(V(3, 6, -1), V(0, 7, -28), 52), close: rig(V(2, 8, -12), V(0, 7.5, -32), 50) }; },
  t_chomp(t, T, d) { day(0, -40, { sunOff: [-40, 18, -6], sunC: '#ffc080' }); const t0 = d * 0.42; const app = ease(t / t0);
    put(cupcake, 0, 0, -34); cupcake.scale.setScalar(t < t0 ? 4.5 : Math.max(0.001, 4.5 * (1 - (t - t0) * 5))); cupcake.visible = t < t0 + 0.2;
    put(mouth, 0, 8.5, lerp(-62, -38, app), 0); mouth.scale.setScalar(2.4); mouthOpen(t < t0 ? lerp(0.3, 1.4, app) : Math.max(0.05, 1.4 - (t - t0) * 10) + (t > t0 + 0.3 ? Math.abs(Math.sin(T * 10)) * 0.2 : 0));
    if (t > t0) { burst(0, 8, -36, t - t0, 10, 60, 1.0); chompTxt.visible = true; chompTxt.position.set(0, 19, -36); chompTxt.scale.set(12 * pop(t, t0), 6 * pop(t, t0), 1); }
    const r = rig(V(10, 9, -2), V(0, 9, -40), 54); return { shake: r, wide: r, close: rig(V(8, 9, -10), V(0, 9, -40), 52) }; },
  t_burp(t, T, d) { day(0, -36, { sunOff: [-40, 18, -6], sunC: '#ffc080' }); put(mouth, 0, 8, -36, 0); mouth.scale.setScalar(2); const b = clamp01((t - d * 0.2) / 0.5); mouthOpen(b > 0 && b < 1 ? 1.2 : 0.2);
    poofRing.material.color.set('#b2ff59'); poof(0, 8, -30, (t - d * 0.2) * 0.6, 12); burpTxt.visible = t > d * 0.2; burpTxt.position.set(0, 18, -32); burpTxt.scale.set(11, 5.5, 1);
    houses.forEach((h, i) => { h.rotation.z = Math.sin(T * 50 + i) * 0.01 * (b > 0 ? 1 : 0); });
    put(bobo, 2.5, 0, -16, 0.3); animRbx(bobo, T, { expr: 'shocked' }); put(reesha, -2, 0, -15, -0.2); animFoxRbx(reesha, T, { expr: 'shocked', scare: 1 });
    return { wide: rig(V(6, 7, 2), V(0, 9, -30), 52), close: rig(V(4, 7, -4), V(0, 9, -32), 50) }; },
  t_cheer(t, T, d) { day(0, -14, { sunOff: [-40, 18, -6], sunC: '#ffc080' }); houses.forEach(h => h.rotation.z = 0);
    put(bobo, 0, 0, -14, 0); animRbx(bobo, T, { expr: 'laugh', cheer: 1 }); put(reesha, 2.5, 0, -12.5, -0.3); animFoxRbx(reesha, T, { expr: 'laugh', jump: Math.abs(Math.sin(T * 8)) * 0.9 });
    CROWD.forEach((c, i) => { const a = -1.2 + i * 0.34; put(c, Math.sin(a) * 8, 0, -18 - Math.cos(a) * 3, -a * 0.6); animRbx(c, T + i, { expr: 'laugh', cheer: 1 }); });
    put(mouth, -9, 10, -32, 0.3); mouth.scale.setScalar(2.4); mouthOpen(0.2 + Math.abs(Math.sin(T * 3)) * 0.15); confettiAt(0, -16, T, 16, 22);
    return { close: rig(V(1, 5, -4), V(0, 4.4, -14.5), 44), wide: rig(V(3, 8.5, 6), V(0, 4.5, -16), 48) }; },
  t_hungry(t, T, d) { day(0, -18, { sunOff: [-40, 18, -6], sunC: '#ffa060', sunI: 2.6 }); const k = ease(t / d);
    put(mouth, 0, 9 - k * 1.5, lerp(-36, -28, k), lerp(0.8, 0, ease(t / (d * 0.4)))); mouth.scale.setScalar(1.6); mouthOpen(t > d * 0.55 ? 0.5 + Math.sin(T * 14) * 0.3 : 0.15);
    if (t > d * 0.5) { bubbleHungry.visible = true; bubbleHungry.position.set(0.6, 11, -18); bubbleHungry.scale.set(4.6, 2.3, 1); }
    put(bobo, 0.5, 0, -15, 0.15); animRbx(bobo, T, { expr: 'scared', scare: t > d * 0.5 ? 1 : 0 }); put(reesha, 2.8, 0, -14, -0.4); animFoxRbx(reesha, T, { expr: 'scared', scare: 1 });
    const r = rig(V(2, 5.5, 1), V(0.5, 8.5, -24), 52); return { shake: r, wide: r, close: rig(V(1.5, 5, -3), V(0.5, 6.5, -20), 50) }; },
  t_cta(t, T, d, L) { day(0, -10, { sunOff: [-40, 18, -6], sunC: '#ffa060', sunI: 2.6 }); const z = -10 + (L.i === 41 ? 3.7 : 0) * 1.5 + t * 1.5;
    put(bobo, -1.2, 0, z, 0); animRbx(bobo, T, { expr: L.i === 40 ? 'happy' : 'scared', run: 1, talk: L.i === 40 ? 1 : 0 }); if (L.i === 40) { bobo.userData.armR.rotation.set(Math.PI, 0, -0.3 + Math.sin(T * 10) * 0.3); }
    put(reesha, 2.2, 0, z + 0.6, 0); animFoxRbx(reesha, T, { expr: L.i === 41 ? 'scared' : 'happy', run: 1, talk: L.i === 41 ? 1 : 0 });
    put(mouth, 0, 7, z - 20, 0); mouth.scale.setScalar(1.5); mouthOpen(0.3 + Math.abs(Math.sin(T * 6)) * 0.8);
    const lk = L.i === 40 ? pop(t, 0.6) : 1, sk = L.i === 40 ? pop(t, 1.6) : 1;
    put(like, -2.2, 11.8 + Math.sin(T * 3) * 0.2, z + 1); like.scale.setScalar(lk * 0.85); like.rotation.y = 0.2; put(subBtn, 1.6, 11.6 + Math.sin(T * 3 + 1) * 0.2, z + 1); subBtn.scale.setScalar(sk * 0.75); subBtn.rotation.y = -0.15;
    return { close: rig(V(0.5, 6.5, z + 15), V(0.3, 7, z - 2), 50), wide: rig(V(1, 7.5, z + 18), V(0.3, 7.5, z - 4), 52) }; },
};
