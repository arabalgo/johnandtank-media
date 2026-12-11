// ===== In This Town Pt 3: "one sound turns you to STONE" (t05). Loaded after ring_world.js.
// Close-up, face-first style. Every hiccup turns Bobo a bit more to stone.
const BZ = -14;                                   // Bobo's spot on the Silent Town street (x = SL)
const F3 = 4.9;                                   // face height of a standing avatar
const m3 = (x, z, { y = F3, dist = 5.4, fov = 40, dx = 0, dy = -0.2, lookDy = -1.05 } = {}) => rig(V(x + dx, y + dy, z + dist * 1.4), V(x, y + lookDy, z), fov);
const fox3 = (x, z, { dist = 6.4, y = 2.9, look = 2.7, dx = 0 } = {}) => rig(V(x + dx, y, z + dist), V(x, look, z), 40);
const p3 = [];
const P3 = (o) => { scene.add(o); p3.push(o); return o; };
// Bobo turning to stone from the feet up
const boboMats3 = []; bobo.traverse(o => { if (o.isMesh) boboMats3.push([o, o.material]); });
function stoneUp(level) { bobo.updateWorldMatrix(true, true); const p = V();
  boboMats3.forEach(([o, m]) => { if (o === bobo.userData.face) return; o.getWorldPosition(p); o.material = (p.y - bobo.position.y) < level ? stoneMat : m; }); }
const L3 = { feet: 1.1, legs: 2.4, belly: 3.5, neck: 4.3 };
const boboSkin3 = bobo.userData.head.material;
const skin3 = boboSkin3.color.clone();
// stone chips for cracking
const chips3 = []; for (let i = 0; i < 40; i++) { const c = new THREE.Mesh(new THREE.BoxGeometry(0.22 + hash(i) * 0.25, 0.18 + hash(i + 1) * 0.2, 0.2), stoneMat); P3(c); chips3.push(c); }
function chipsFall(cx, cy, cz, t, spread = 1, n = 40) { chips3.forEach((c, i) => { if (i >= n || t < 0) { c.visible = false; return; } c.visible = true;
  const vx = (hash(i + 3) - 0.5) * 4 * spread, vz = (hash(i + 5) - 0.2) * 3 * spread, vy = 2 + hash(i + 7) * 3;
  c.position.set(cx + (hash(i) - 0.5) * spread + vx * t, Math.max(0.1, cy + (hash(i + 9) - 0.5) * 2.5 + vy * t - 9 * t * t), cz + vz * t); c.rotation.set(t * 8 + i, t * 5, i); }); }
// cup of water + the HIC! word
const cup3 = P3(new THREE.Group()); { const g = mesh(new THREE.CylinderGeometry(0.35, 0.28, 0.8, 14), new THREE.MeshStandardMaterial({ color: '#e1f5fe', transparent: true, opacity: 0.5, roughness: 0.05 })); cup3.add(g);
  Cy(0.3, 0.25, 0.5, M('#4fc3f7', { roughness: 0.1 }), 0, -0.12, 0, cup3, 14); }
const ringH = hooded.userData.armR.children.find(o => o.geometry && o.geometry.type === 'TorusGeometry');
const hoodLight = new THREE.PointLight('#b04dff', 0, 10); scene.add(hoodLight);
function hic3(t, at, x, y, z) { const k = t - at; if (k < 0 || k > 0.9) return; hicTxt.visible = true; hicTxt.position.set(x, y + k * 1.2, z); const s = pop(t, at) * 1.0; hicTxt.scale.set(4.2 * s, 4.2 * s * 0.42, 1); hicTxt.material.opacity = 1 - Math.max(0, (k - 0.6) / 0.3); }
function resetN() { p3.forEach(o => { o.visible = false; o.position.set(0, 0, 0); o.rotation.set(0, 0, 0); o.scale.setScalar(1); });
  boboMats3.forEach(([o, m]) => o.material = m); boboSkin3.color.copy(skin3); hoodLight.intensity = 0; if (ringH) ringH.scale.setScalar(1); hicTxt.material.opacity = 1; }
const town3 = (eyes = false, look = 0) => { STATUES.forEach(o => statuePose(o, look, eyes)); show(silentSign); };
const boboAt = (expr = 'scared', o = {}) => { put(bobo, SL, 0, BZ, 0); animRbx(bobo, o.T || 0, { expr, ...o }); };
const reeshaAt = (T, expr = 'scared', o = {}) => { put(reesha, SL + 2.5, 0, BZ + 1, -0.35); animFoxRbx(reesha, T, { expr, ...o }); };

const SHOTS3 = {
  // Hic!
  s3_hook(t, T, d) { greyEnv(-15); town3(); boboAt('shocked', { T }); const u = bobo.userData; u.armL.rotation.set(-2.5, 0, -0.75); u.armR.rotation.set(-2.5, 0, 0.75);
    bobo.position.y = t > 0.05 && t < 0.35 ? 0.35 * Math.sin((t - 0.05) / 0.3 * Math.PI) : 0; hic3(t, 0.05, SL, F3 + 1.3, BZ + 0.8);
    const m = m3(SL, BZ, { dist: 3.8 }); return { wide: m, shake: m, close: m3(SL, BZ, { dist: 3.2 }) }; },
  s3_rule(t, T, d) { greyEnv(-15); town3(); boboAt('scared', { T }); const u = bobo.userData; u.armL.rotation.set(-2.5, 0, -0.75); u.armR.rotation.set(-2.5, 0, 0.75);
    return { wide: m3(SL, BZ, { dist: 5.6, dx: 1.2 }), close: m3(SL, BZ, { dist: 4.2 }) }; },
  // quick recap: ring + gate
  s3_recap(t, T, d) { purple(SL, BZ); put(portal, SL, 7.2, BZ - 9); portal.scale.setScalar(0.9); portalLight.position.set(SL, 7, BZ - 6); portalLight.intensity = 60;
    boboAt('happy', { T }); bobo.userData.armR.rotation.set(-2.0, 0, 0.2); holdRing(bobo); ringG.scale.setScalar(1.6); ringLight.intensity = 10;
    reeshaAt(T, 'shocked');
    return { wide: rig(V(SL + 0.6, 5.2, BZ + 9), V(SL, 5.2, BZ - 4), 46) }; },
  // every stone eye turns
  s3_eyes(t, T, d) { greyEnv(-20, { sunI: 0.9, hemiI: 0.8, exp: 0.85 }); const k = ease(t / (d * 0.5)); STATUES.forEach((o, i) => statuePose(o, (hash(i) - 0.5) * 0.6 * k, t > d * 0.3));
    return { wide: rig(V(SL, 5.4, -14.5), V(SL + 1.2 * (t / d), 4.6, -26), 40) }; },
  s3_sneezer(t, T, d) { greyEnv(-26); town3(); const o = STATUES[1];
    return { wide: m3(SL + o.p[0], o.p[1], { dist: 6.0, y: 4.8, dx: 0.8 }), close: m3(SL + o.p[0], o.p[1], { dist: 5.0, y: 4.8 }) }; },
  s3_laugher(t, T, d) { greyEnv(-34); town3(); const o = STATUES[3];
    return { wide: m3(SL + o.p[0], o.p[1], { dist: 5.6, dx: -0.6 }) }; },
  // Reesha signs with her paws
  s3_paws(t, T, d) { greyEnv(-15); town3(); put(reesha, SL, 0, BZ, 0); animFoxRbx(reesha, T, { expr: 'shocked' }); const u = reesha.userData;
    u.legs[0].rotation.x = -1.6 + Math.sin(T * 9) * 0.5; u.legs[1].rotation.x = -1.6 + Math.cos(T * 9) * 0.5;
    return { wide: fox3(SL, BZ, { dist: 6.8 }) }; },
  // holding breath: face red, cheeks puffed
  s3_breath(t, T, d) { greyEnv(-15); town3(); boboAt('angry', { T }); const k = ease(t / d); boboSkin3.color.copy(skin3).lerp(new THREE.Color('#ff3b2f'), 0.8 * k).lerp(new THREE.Color('#7b1fa2'), 0.5 * Math.max(0, k - 0.6) / 0.4);
    bobo.userData.neck.scale.set(1 + 0.12 * k, 1 + 0.04 * k, 1 + 0.12 * k); bobo.position.x += Math.sin(T * 40) * 0.025 * k;
    return { wide: m3(SL, BZ, { dist: 4.4 }), close: m3(SL, BZ, { dist: 3.6 }) }; },
  s3_hic1(t, T, d) { greyEnv(-15); town3(true); boboAt('shocked', { T }); stoneUp(L3.feet * ease(t / 0.5)); hic3(t, 0.02, SL, F3 + 1.3, BZ + 0.8); bobo.position.y = t < 0.3 ? 0.3 * Math.sin(t / 0.3 * Math.PI) : 0;
    const m = m3(SL, BZ, { dist: 4.4 }); return { wide: m, shake: m }; },
  s3_feet(t, T, d) { greyEnv(-15); town3(); boboAt('scared', { T }); stoneUp(L3.feet);
    return { wide: rig(V(SL + 1.0, 2.6, BZ + 8.0), V(SL, 1.8, BZ), 44) }; },
  // Reesha's silent scary face
  s3_scare(t, T, d) { greyEnv(-15); town3(); put(reesha, SL, 0, BZ + 3.5, Math.PI); animFoxRbx(reesha, T, { expr: 'angry', jump: Math.abs(Math.sin(T * 6)) * 0.6 }); const u = reesha.userData; u.legs[0].rotation.x = -2.2; u.legs[1].rotation.x = -2.2;
    boboAt(t < d * 0.75 ? 'meh' : 'sad', { T }); stoneUp(L3.feet);
    return { wide: rig(V(SL + 5.5, 3.4, BZ - 2.0), V(SL + 0.2, 2.6, BZ + 3.3), 44) }; },
  s3_nowork(t, T, d) { greyEnv(-15); town3(); boboAt('meh', { T }); stoneUp(L3.feet); return { wide: m3(SL, BZ, { dist: 4.0 }) }; },
  s3_hic2(t, T, d) { greyEnv(-15); town3(true); boboAt('shocked', { T }); stoneUp(L3.feet + (L3.legs - L3.feet) * ease(t / 0.5)); hic3(t, 0.02, SL, F3 + 1.3, BZ + 0.8);
    const m = m3(SL, BZ, { dist: 5.6 }); return { wide: m, shake: m }; },
  s3_legs(t, T, d) { greyEnv(-15); town3(); boboAt('scared', { T }); stoneUp(L3.legs); reeshaAt(T, 'scared', { scare: 1 });
    return { wide: rig(V(SL + 1.2, 3.0, BZ + 9.5), V(SL + 0.8, 2.6, BZ), 44) }; },
  // tail tickles his nose
  s3_tickle(t, T, d) { greyEnv(-15); town3(); boboAt('happy', { T }); stoneUp(L3.legs); put(reesha, SL + 1.6, 1.7, BZ + 0.4, Math.PI / 2 + 0.2); animFoxRbx(reesha, T, { expr: 'smug' });
    reesha.userData.tail.rotation.set(0.9, Math.sin(T * 14) * 0.5, 0);
    return { wide: m3(SL + 0.4, BZ, { dist: 4.2 }) }; },
  s3_almost(t, T, d) { greyEnv(-15); town3(); boboAt('shocked', { T }); stoneUp(L3.legs); const k = ease(t / (d * 0.6)); bobo.userData.neck.rotation.x = -0.45 * k; if (t > d * 0.6) bobo.userData.face.userData.set('scared', 0, 0);
    if (t > d * 0.6) { const u = bobo.userData; u.armR.rotation.set(-2.6, 0, 0.5); bobo.userData.neck.rotation.x = 0; }
    return { close: m3(SL, BZ, { dist: 3.4 }), wide: m3(SL, BZ, { dist: 4.2 }) }; },
  // drinking upside down (as much as a half-stone boy can)
  s3_water(t, T, d) { greyEnv(-15); town3(); boboAt('happy', { T }); stoneUp(L3.legs); const u = bobo.userData; u.body.rotation.x = 0.55 + Math.sin(T * 3) * 0.04; u.neck.rotation.x = 0.6;
    put(reesha, SL - 1.9, 0, BZ + 1.8, 0.7); animFoxRbx(reesha, T, { expr: 'happy' }); put(cup3, SL + 0.1, 3.3, BZ + 1.9); cup3.rotation.set(2.6, 0, 0.2);
    return { wide: rig(V(SL + 4.5, 4.6, BZ + 8.5), V(SL - 0.2, 3.2, BZ + 0.8), 42) }; },
  s3_hic3(t, T, d) { greyEnv(-15); town3(true); boboAt('shocked', { T }); stoneUp(L3.legs + (L3.belly - L3.legs) * ease(t / 0.5)); hic3(t, 0.02, SL, F3 + 1.3, BZ + 0.8);
    const m = m3(SL, BZ, { dist: 5.0 }); return { wide: m, shake: m }; },
  s3_belly(t, T, d) { greyEnv(-15); town3(); boboAt('cry', { T }); stoneUp(L3.belly); return { wide: m3(SL, BZ, { dist: 6.0 }), close: m3(SL, BZ, { dist: 4.6 }) }; },
  s3_count(t, T, d) { greyEnv(-15); town3(); boboAt('sleepy', { T }); stoneUp(L3.belly); bobo.userData.neck.rotation.z = Math.sin(T * 2.5) * 0.08; return { wide: m3(SL, BZ, { dist: 4.0 }) }; },
  s3_hic4(t, T, d) { greyEnv(-15); town3(true); boboAt('shocked', { T }); stoneUp(L3.belly + (L3.neck - L3.belly) * ease(t / 0.5)); hic3(t, 0.02, SL, F3 + 1.3, BZ + 0.8);
    const m = m3(SL, BZ, { dist: 4.6 }); return { wide: m, shake: m }; },
  s3_neck(t, T, d) { greyEnv(-15); town3(); boboAt('cry', { T }); stoneUp(L3.neck); reeshaAt(T, 'cry');
    return { wide: rig(V(SL + 1.1, 4.0, BZ + 10.5), V(SL + 0.9, 3.4, BZ), 44), close: m3(SL, BZ, { dist: 4.4 }) }; },
  s3_forever(t, T, d) { greyEnv(-15, { sunI: 1.0, hemiI: 0.9 }); town3(true); boboAt('scared', { T }); stoneUp(L3.neck);
    return { wide: m3(SL, BZ, { dist: 3.6, y: F3 + 0.2 }), close: m3(SL, BZ, { dist: 3.0, y: F3 + 0.2 }) }; },
  // a tap on the shoulder: the hooded stranger
  s3_tap(t, T, d) { greyEnv(-15, { sunI: 1.0, hemiI: 0.9 }); town3(true); boboAt(t < d * 0.55 ? 'scared' : 'shocked', { T }); stoneUp(L3.neck);
    const k = ease(t / (d * 0.5)); put(hooded, SL - 1.6, 0, BZ - 2.2 + k * 0.6, 0.35); animRbx(hooded, T, {}); hooded.userData.armR.rotation.set(-1.9 * k, 0, 0.55 * k);
    return { wide: rig(V(SL + 1.4, 4.8, BZ + 8.5), V(SL - 0.5, 4.3, BZ - 1), 42) }; },
  s3_stranger(t, T, d) { greyEnv(-15, { sunC: '#c9b6e6', sunI: 1.0, top: '#4b3d63', mid: '#8a7aa3', bot: '#c7b2d6', fog: '#9d92ad' }); town3(true);
    put(hooded, SL, 0, BZ - 2, 0); animRbx(hooded, T, {}); hooded.userData.armR.rotation.set(-1.5, 0, 0.25); hoodLight.intensity = 6; hooded.updateWorldMatrix(true, true); hoodLight.position.copy(V(0.4, 5, BZ - 0.5).add(V(SL, 0, 0)));
    return { wide: rig(V(SL + 0.2, 4.55, BZ - 2 + 6.2), V(SL, 5.15, BZ - 2), 40), close: rig(V(SL + 0.2, 4.55, BZ - 2 + 4.6), V(SL, 5.15, BZ - 2), 40) }; },
  s3_glow(t, T, d) { greyEnv(-15, { sunC: '#c9b6e6', sunI: 0.8, top: '#2b1f40', mid: '#6a5a85', bot: '#a996bd', fog: '#7d7290' }); town3(true);
    put(hooded, SL, 0, BZ - 2, 0); animRbx(hooded, T, {}); hooded.userData.armR.rotation.set(-1.6, 0, 0.1); if (ringH) ringH.scale.setScalar(1.3 + Math.sin(T * 18) * 0.15);
    hoodLight.position.set(SL + 0.3, 4.2, BZ - 0.6); hoodLight.intensity = 10 + Math.sin(T * 18) * 4;
    return { wide: rig(V(SL + 0.6, 4.4, BZ + 3.6), V(SL + 0.2, 4.4, BZ - 2), 40), close: rig(V(SL + 0.2, 4.55, BZ - 2 + 4.4), V(SL, 5.15, BZ - 2), 40) }; },
  s3_lean(t, T, d) { greyEnv(-15, { sunC: '#c9b6e6', sunI: 0.9, top: '#2b1f40', mid: '#6a5a85', bot: '#a996bd', fog: '#7d7290' }); town3(true); boboAt('scared', { T }); stoneUp(L3.neck);
    const k = ease(t / d); put(hooded, SL - 1.3 + k * 0.3, 0, BZ - 1.4, 0.9); animRbx(hooded, T, {}); hooded.userData.body.rotation.x = 0.25 * k; hooded.userData.neck.rotation.y = 0.3;
    return { wide: rig(V(SL + 0.9, 5.0, BZ + 6), V(SL - 0.5, 4.7, BZ - 0.8), 40) }; },
  s3_boo(t, T, d) { greyEnv(-15, { sunC: '#c9b6e6', sunI: 1.1, top: '#4b3d63', mid: '#8a7aa3', bot: '#c7b2d6', fog: '#9d92ad' }); town3(true); boboAt('shocked', { T }); stoneUp(L3.neck);
    put(hooded, SL - 1.0, 0, BZ - 1.2, 0.9); animRbx(hooded, T, { talk: 1 }); hooded.userData.armL.rotation.set(-2.6, 0, -0.6); hooded.userData.armR.rotation.set(-2.6, 0, 0.6);
    const m = m3(SL - 0.3, BZ, { dist: 4.2 }); return { wide: m, shake: m }; },
  // the jump: hiccups fly out, stone shatters
  s3_jump(t, T, d) { greyEnv(-15); town3(true); const k = Math.sin(Math.min(1, t / (d * 0.7)) * Math.PI); boboAt('shocked', { T, cheer: 1 }); bobo.position.y = k * 4.5; stoneUp(t < 0.25 ? L3.neck : 0);
    if (t > 0.25) chipsFall(SL, 2.2 + bobo.position.y * 0.3, BZ, t - 0.25, 1.4);
    hicTxt.visible = t > d * 0.35; hicTxt.position.set(SL + (t - d * 0.35) * 6, F3 + 3 + (t - d * 0.35) * 5, BZ + 1); hicTxt.scale.set(3, 3 * 0.42, 1); hicTxt.material.rotation = -(t * 3);
    return { wide: rig(V(SL + 1.5, 4.2, BZ + 13), V(SL + 0.5, 5.2, BZ), 48) }; },
  s3_free(t, T, d) { greyEnv(-15); town3(true); boboAt(t < d * 0.4 ? 'shocked' : 'laugh', { T, cheer: t > d * 0.4 ? 1 : 0 }); chipsFall(SL, 2.0, BZ, t + 0.5, 1.6);
    return { wide: m3(SL, BZ, { dist: 5.8 }), close: m3(SL, BZ, { dist: 4.4 }) }; },
  s3_hug(t, T, d) { greyEnv(-15); town3(true); put(bobo, SL - 0.4, 0, BZ, 0.25); animRbx(bobo, T, { expr: 'happy' }); put(reesha, SL + 0.9, 1.3, BZ + 0.7, -1.2); animFoxRbx(reesha, T, { expr: 'laugh' });
    bobo.userData.armL.rotation.set(-1.2, 0, -0.5); bobo.userData.armR.rotation.set(-1.4, 0, 0.9); bobo.userData.face.userData.set(t > d * 0.6 ? 'shocked' : 'happy', 0, 0);
    return { wide: rig(V(SL + 0.4, 4.4, BZ + 7.5), V(SL + 0.2, 3.8, BZ), 42) }; },
  s3_wait(t, T, d) { greyEnv(-15, { sunC: '#c9b6e6', sunI: 1.0, top: '#4b3d63', mid: '#8a7aa3', bot: '#c7b2d6', fog: '#9d92ad' }); town3(true); boboAt(t < d * 0.4 ? 'happy' : 'shocked', { T });
    bobo.userData.neck.rotation.y = t > d * 0.3 ? -0.5 : 0; put(hooded, SL - 2.4, 0, BZ - 2.5, 0.5); animRbx(hooded, T, {});
    return { wide: m3(SL - 0.6, BZ, { dist: 5.2, dx: 1.0 }), close: m3(SL, BZ, { dist: 4.0 }) }; },
  // the statues start to crack and wake up
  s3_crack(t, T, d) { greyEnv(-28, { sunI: 0.9, hemiI: 0.8 }); STATUES.forEach((o, i) => { statuePose(o, 0, true); o.s.position.x += Math.sin(T * 50 + i) * 0.06; });
    chips3.forEach((c, i) => { const o = STATUES[i % STATUES.length]; const s = (t * 1.3 + hash(i)) % 1; c.visible = true; c.position.set(SL + o.p[0] + (hash(i + 1) - 0.5) * 1.6, Math.max(0.1, 2 + hash(i + 2) * 3 - s * s * 5), o.p[1] + (hash(i + 3) - 0.5)); c.rotation.set(s * 6, i, s * 3); });
    const m = rig(V(SL, 5.6, -12), V(SL, 4.0, -30), 46); return { wide: m, shake: m }; },
  s3_wake(t, T, d) { greyEnv(-28, { sunC: '#c9b6e6', sunI: 1.0, top: '#4b3d63', mid: '#8a7aa3', bot: '#c7b2d6', fog: '#9d92ad' }); const k = ease(t / d);
    STATUES.forEach((o, i) => { statuePose(o, 0, true); const turn = ease((t - i * 0.25) / 0.5); o.s.rotation.y = o.r + (Math.PI - o.r) * turn * 0.85; });
    put(hooded, SL - 3.2, 0, -15, Math.PI - 0.4); animRbx(hooded, T, {});
    return { wide: rig(V(SL + 3 - k * 2, 4.8, -11), V(SL, 4.2, -30), 46) }; },
  s3_mine(t, T, d) { greyEnv(-15, { sunC: '#c9b6e6', sunI: 0.8, top: '#2b1f40', mid: '#6a5a85', bot: '#a996bd', fog: '#7d7290' }); town3(true);
    put(hooded, SL, 0, BZ - 2, 0); animRbx(hooded, T, { talk: t < d * 0.6 ? 1 : 0, point: 1 }); if (ringH) ringH.scale.setScalar(1.4); hoodLight.position.set(SL + 0.3, 4.6, BZ - 0.4); hoodLight.intensity = 12;
    return { wide: rig(V(SL + 0.2, 4.55, BZ - 2 + 6.0), V(SL, 5.15, BZ - 2), 40), close: rig(V(SL + 0.2, 4.55, BZ - 2 + 4.4), V(SL, 5.15, BZ - 2), 40) }; },
  s3_cta(t, T, d, L) { greyEnv(-15); town3(true); const c0 = TL.lines.find(l => l.shot === 's3_cta'); const boboTalks = !L || L.start === c0.start;
    put(bobo, SL - 1.3, 0, BZ, 0.15); animRbx(bobo, T, { expr: 'happy', wave: 1, talk: boboTalks ? 1 : 0 });
    put(reesha, SL + 1.6, 0, BZ + 1.4, -0.25); animFoxRbx(reesha, T, { expr: 'smug', talk: boboTalks ? 0 : 1 });
    put(like, SL - 1.25, 6.7, BZ - 0.5); like.scale.setScalar(0.25 * pop(T, c0.start + 0.1)); put(subBtn, SL + 1.05, 6.7, BZ - 0.5); subBtn.scale.setScalar(0.25 * pop(T, c0.start + 0.6));
    return { wide: rig(V(SL, 4.4, BZ + 9.5), V(SL, 4.2, BZ), 46), close: rig(V(SL - 0.3, 4.5, BZ + 7.6), V(SL - 0.4, 4.4, BZ), 46) }; },
};
