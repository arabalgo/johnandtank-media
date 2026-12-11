// Part 3 additions (needs part2_world.js for the classroom, teacher, ruler, basement door + sign).
const C = SC;
// classroom door (right wall) + ceiling lights
const cDoor = new THREE.Group(); cDoor.position.set(C + 10.7, 0, 7.5); scene.add(cDoor);
B(0.25, 6.5, 3, M('#6b4a33'), 0, 3.25, 1.5, cDoor);
const cDoorLight = B(0.1, 6.5, 3, M('#fff', { emissive: '#fff2d0', emissiveIntensity: 1.5 }), C + 11.0, 3.25, 9);
const classPanels = []; for (let i = 0; i < 4; i++) classPanels.push(B(3, 0.1, 1.2, M('#fff', { emissive: '#fffbe8', emissiveIntensity: 1.3 }), C + (i % 2 ? 4.5 : -4.5), 11.8, -4 + Math.floor(i / 2) * 9));
// chalkboard vortex
const vortexTex = canvasTex(256, 256, (g) => { const grd = g.createRadialGradient(128, 128, 5, 128, 128, 128); grd.addColorStop(0, '#000'); grd.addColorStop(0.6, '#2a0d4a'); grd.addColorStop(1, 'rgba(60,20,90,0)');
  g.fillStyle = grd; g.fillRect(0, 0, 256, 256); g.strokeStyle = '#b77bff'; g.lineWidth = 6;
  for (let k = 0; k < 4; k++) { g.beginPath(); for (let a = 0; a < 12; a += 0.1) { const r = a * 9; g.lineTo(128 + Math.cos(a + k * 1.57) * r, 128 + Math.sin(a + k * 1.57) * r); } g.stroke(); } });
const vortex = new THREE.Mesh(new THREE.PlaneGeometry(7, 7), new THREE.MeshStandardMaterial({ map: vortexTex, transparent: true, emissive: '#7a3cff', emissiveMap: vortexTex, emissiveIntensity: 0.9 }));
vortex.position.set(C, 6.5, -9.55); scene.add(vortex);
const vortexLight = new THREE.PointLight('#9a5cff', 0, 20); vortexLight.position.set(C, 6.5, -7); scene.add(vortexLight);
// props
const paper = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 1.0), M('#ffffff', { side: THREE.DoubleSide })); scene.add(paper);
const pencilCase = new THREE.Group(); scene.add(pencilCase);
B(1.6, 0.6, 0.8, M('#e84393'), 0, 0.3, 0, pencilCase); const pcLid = B(1.6, 0.08, 0.8, M('#c2185b'), 0, 0.64, -0.3, pencilCase); pcLid.rotation.x = -1.0;
const puffs = []; for (let i = 0; i < 14; i++) { const p = B(0.35, 0.35, 0.35, M('#bfbfbf', { transparent: true, opacity: 0.8 })); p.castShadow = false; p.visible = false; puffs.push(p); }
const crumb = B(0.15, 0.15, 0.15, M('#c98a45'));
const speaker = B(1.6, 1.1, 0.4, M('#3a3a3a'), C - 6.5, 10, -9.6);
const speakerGrill = B(1.2, 0.7, 0.05, M('#111', { emissive: '#ff4040', emissiveIntensity: 0 }), C - 6.5, 10, -9.38);
// principal door: new sign + glowing cracks
const pSignTex = canvasTex(512, 256, (g) => { g.fillStyle = '#2b2b2b'; g.fillRect(0, 0, 512, 256); g.strokeStyle = '#c9a227'; g.lineWidth = 12; g.strokeRect(10, 10, 492, 236);
  g.fillStyle = '#e8c547'; g.font = 'bold 76px DejaVu Sans, sans-serif'; g.textAlign = 'center'; g.fillText('PRINCIPAL', 256, 150); });
const pSign = new THREE.Mesh(new THREE.PlaneGeometry(2.8, 1.4), M('#fff', { map: pSignTex })); pSign.position.set(SB, 7.1, 12.46); scene.add(pSign);
const crackMat = M('#ff5a1a', { emissive: '#ff3a00', emissiveIntensity: 3 });
const cracks = [B(3.2, 0.12, 0.05, crackMat, SB, 0.1, 12.48), B(0.1, 6.2, 0.05, crackMat, SB - 1.55, 3.1, 12.48), B(0.1, 6.2, 0.05, crackMat, SB + 1.55, 3.1, 12.48), B(0.08, 6.2, 0.05, crackMat, SB, 3.1, 12.48)];
cracks.forEach(c => c.castShadow = false);
const pGlow = new THREE.PointLight('#ff5a1a', 0, 14); pGlow.position.set(SB, 2, 14); scene.add(pGlow);

ALL.push(vortex, paper, pencilCase, crumb, pSign, ...cracks);

const DESK = { bobo: [C, 4.4], k: [[C - 5, 0.4], [C + 5, 0.4], [C - 5, 4.4], [C + 5, 4.4]] };
function sit(a) { const u = a.userData; u.legL.rotation.x = -1.5; u.legR.rotation.x = -1.5; u.body.position.y = -1.05; }
function classEnv(o = {}) { env({ x: C, z: 0, bg: '#141a24', hemiC: '#fff6e0', hemiI: 1.3, sunI: 1.4, ...o }); }
function seatKids(T, list = [0, 1, 2, 3], expr = 'happy') {
  list.forEach(i => { const k = kids[i]; k.visible = true; k.position.set(DESK.k[i][0], 0, DESK.k[i][1]); k.rotation.y = Math.PI; animateAvatar(k, T + i, { expr }); sit(k); });
}
function seatBobo(T, expr = 'smug', o = {}) { bobo.visible = true; bobo.position.set(DESK.bobo[0], 0, DESK.bobo[1]); bobo.rotation.y = Math.PI; animateAvatar(bobo, T, { expr, ...o }); sit(bobo); }
function holdRuler(scale = 0.5) { teacher.userData.armR.add(ruler); ruler.position.set(0.1, -2.2, 0.4); ruler.rotation.set(0.3, 0, 0); ruler.scale.setScalar(scale); ruler.visible = true; }
const front = (x, y, z, d = 8) => V(x, y, z - d);
const rim = new THREE.PointLight('#8fb0ff', 0, 22); scene.add(rim);
function rimOn(x, y, z, i = 45) { rim.position.set(x, y, z); rim.intensity = i; }   // camera on the board side, looking at seated students

const SHOTS3 = {
  c01(t, T) { classEnv(); seatBobo(T, 'smug'); seatKids(T, [1, 2, 3]); show(reesha);
    reesha.position.set(C + 1.8, 0, 4.6); reesha.rotation.y = Math.PI; animateFox(reesha, T, { expr: 'happy' }); reesha.userData.cap.visible = true;
    return { wide: rig(V(C + 2.5, 5.5, -5), V(C, 2.8, 4.4), 40), close: rig(front(C + 0.6, 3.8, 4.4), V(C, 3.5, 4.4), 32) }; },
  c03(t, T, d) { env({ x: H0, z: -6 }); show(bobo, reesha); const z = -12 + (t / d) * 6;
    bobo.position.set(H0 - 1, 0, z); animateAvatar(bobo, T, { walk: 1, expr: 'smug' });
    reesha.position.set(H0 + 1.5, 0, z + 0.4); reesha.userData.cap.visible = true; animateFox(reesha, T, { walk: 1, expr: 'scared' });
    return { wide: rig(V(H0 + 0.8, 4.5, z + 14), V(H0, 3.5, z), 36), close: rig(V(H0 + 0.4, 4.7, z + 8), V(H0 - 1, 4.6, z), 30) }; },
  c04(t, T, d) { const k = ease((t - 0.1) / 0.6); cDoor.rotation.y = -1.3 * k; cDoorLight.visible = k > 0.05;
    const dark = t > d * 0.55; classEnv({ hemiI: dark ? 0.3 : 1.3, sunI: dark ? 0.3 : 1.4, bg: dark ? '#05060a' : '#141a24' });
    classPanels.forEach(p => p.material.emissiveIntensity = dark ? 0.02 : 1.3); seatKids(T, [0, 1, 2, 3], dark ? 'scared' : 'shocked'); seatBobo(T, 'smug', { look: -0.6 });
    return { wide: rig(V(C + 4, 5, -6), V(C + 10.7, 3.5, 9), 42), close: rig(V(C + 7.5, 4.2, 1.5), V(C + 10.7, 3.4, 9), 36) }; },
  c05(t, T, d, L) { classEnv({ hemiI: 0.85, sunI: 0.8, bg: '#05060a' }); rimOn(C + 6, 11, -3, 60); classPanels.forEach(p => p.material.emissiveIntensity = 0.05); cDoor.rotation.y = -1.3; cDoorLight.visible = true;
    show(teacher); seatKids(T, [0, 1, 2, 3], 'scared');
    const walking = L.i === 5; const k = walking ? t / d : 1;
    teacher.scale.setScalar(2.1); teacher.position.set(lerp(C + 9, C + 2, k), 0, lerp(9, -6.5, k)); teacher.rotation.y = walking ? Math.atan2(-7, -15.5) : 0;
    animateAvatar(teacher, T, { walk: walking ? 0.6 : 0, expr: 'smug' }); holdRuler();
    seatBobo(T, 'happy'); if (!walking) { bobo.userData.armR.rotation.z = 2.6; bobo.userData.armR.rotation.x = Math.sin(T * 12) * 0.4; }
    const tp = teacher.position; spot.color.set('#fff0e0'); spot.intensity = 45; spot.position.set(tp.x - 1, 10.5, tp.z + 5);
    return walking ? { wide: rig(V(C - 4, 5, 12), V(C + 4, 5, 2), 42), close: rig(V(tp.x - 4, 9.8, tp.z + 9), V(tp.x, 9.8, tp.z), 34) }
      : { wide: rig(front(C + 0.5, 4, 4.4), V(C, 3.6, 4.4), 34), close: rig(front(C + 0.4, 3.8, 4.4, 6), V(C, 3.8, 4.4), 32) }; },
  c06(t, T, d, L) { classEnv({ hemiI: 0.55, sunI: 0.6, bg: '#05060a' }); classPanels.forEach(p => p.material.emissiveIntensity = 0.05); show(reesha);
    reesha.scale.setScalar(0.6); reesha.position.set(C, 1.0, 3.2); reesha.rotation.y = Math.PI; reesha.userData.cap.visible = true;
    animateFox(reesha, T, { expr: L.fx === 'punch' ? 'happy' : 'scared', scare: L.fx === 'punch' ? 0 : 1 });
    if (L.fx === 'punch') { paper.visible = true; const head = new THREE.Vector3(); reesha.userData.neck.getWorldPosition(head); paper.position.set(head.x, head.y + 0.1, head.z - 0.6); paper.rotation.set(0.3, 0, Math.sin(T * 14) * 0.3); reesha.userData.neck.rotation.x = Math.sin(T * 14) * 0.2; }
    seatBobo(T, 'shocked');
    return { wide: rig(V(C + 1.5, 3.4, -3.5), V(C, 2, 3.2), 38), close: rig(V(C + 0.4, 2.2, -1.2), V(C, 1.7, 3.2), 32) }; },
  c07(t, T) { classEnv({ hemiI: 0.9, sunI: 0.9, bg: '#05060a' }); show(teacher); rimOn(C + 4, 10, -4, 50);
    teacher.scale.setScalar(2.1); teacher.position.set(C + 1, 0, -7.6); teacher.rotation.y = Math.PI; animateAvatar(teacher, T, { expr: 'smug' }); holdRuler();
    teacher.userData.armL.rotation.x = -2.2 + Math.sin(T * 8) * 0.25; teacher.userData.armL.rotation.z = Math.sin(T * 5) * 0.3;
    return { wide: rig(V(C + 1, 6, 5), V(C, 6.5, -9.7), 42), close: rig(V(C - 5, 9, -0.5), V(C + 1, 8.5, -8), 36) }; },
  c08(t, T) { classEnv({ hemiI: 0.7, sunI: 0.6, bg: '#020205' }); rimOn(C, 12, -10.5, 70); show(teacher); spot.color.set('#ffe0e0'); spot.intensity = 40; spot.position.set(C, 10.5, -3);
    teacher.scale.setScalar(2.1); teacher.position.set(C, 0, -7.5); animateAvatar(teacher, T, { expr: 'smug' }); holdRuler(); teacher.userData.neck.rotation.x = 0.2;
    return { wide: rig(V(C + 0.5, 8.5, 3), V(C, 9.4, -7.5), 38), close: rig(V(C, 10.2, 1), V(C, 10.2, -7.5), 34) }; },
  c09(t, T) { classEnv({ hemiI: 0.7, sunI: 0.8 });
    return { wide: rig(V(C + 1.5, 6, 2), V(C, 6.5, -9.7), 38), close: rig(V(C, 6.6, -3), V(C, 6.5, -9.7), 34) }; },
  c10(t, T) { classEnv({ hemiI: 0.7, sunI: 0.8 }); seatKids(T, [1, 2, 3], 'scared'); seatBobo(T, 'smug');
    const k = kids[0]; k.visible = true; k.position.set(DESK.k[0][0], 0, DESK.k[0][1]); k.rotation.y = Math.PI; animateAvatar(k, T, { expr: 'happy' }); sit(k); k.userData.armR.rotation.x = -2.9;
    return { wide: rig(V(C - 2, 4.5, -5), V(C - 4, 3, 1.5), 42), close: rig(front(C - 4.6, 3.8, 0.4), V(C - 5, 3.6, 0.4), 32) }; },
  c11(t, T, d) { classEnv({ hemiI: 0.45, sunI: 0.4, bg: '#05030a' }); seatKids(T, [1, 2, 3], 'shocked'); seatBobo(T, 'shocked');
    const vk = ease(t / 0.4); vortex.visible = true; vortex.scale.setScalar(0.05 + vk); vortex.rotation.z = -T * 3; vortexLight.intensity = 40 * vk;
    const k = kids[0], pk = ease((t - 0.35) / (d * 0.6)); k.visible = pk < 0.98; k.position.set(lerp(C - 5, C, pk), lerp(0, 5, pk), lerp(0.4, -9.3, pk)); k.rotation.set(pk * 4, Math.PI + pk * 8, pk * 3); k.scale.setScalar(0.92 * (1 - pk * 0.8));
    animateAvatar(k, T, { expr: 'scared' }); k.userData.armL.rotation.x = -2.8; k.userData.armR.rotation.x = -2.8;
    return { wide: rig(V(C + 3, 5.5, 9), V(C - 1, 5, -5), 44), close: rig(V(C - 1.5, 6, -1.5), V(C - 0.5, 6, -9.4), 38) }; },
  c12(t, T, d) { classEnv({ hemiI: 0.45, sunI: 0.4, bg: '#05030a' }); seatBobo(T, 'shocked');
    vortex.visible = true; const burp = t > d * 0.8 ? 1 + Math.sin((t - d * 0.8) * 30) * 0.15 : 1; vortex.scale.setScalar(burp); vortex.rotation.z = -T * 3; vortexLight.intensity = 40;
    [1, 2].forEach((i, n) => { const k = kids[i], pk = ease((t - n * d * 0.35) / (d * 0.4)); k.visible = pk < 0.98; k.position.set(lerp(DESK.k[i][0], C, pk), lerp(0, 5, pk), lerp(DESK.k[i][1], -9.3, pk)); k.rotation.set(pk * 4, Math.PI + pk * 8, 0); k.scale.setScalar(0.92 * (1 - pk * 0.8)); animateAvatar(k, T, { expr: 'scared' }); if (pk <= 0) sit(k); });
    { const k = kids[3]; k.visible = true; k.position.set(DESK.k[3][0], 0, DESK.k[3][1]); k.rotation.y = Math.PI; animateAvatar(k, T, { expr: 'scared', scare: 1 }); sit(k); }
    return { wide: rig(V(C + 3, 5.5, 10), V(C, 4.5, -3), 44), close: rig(V(C, 6, -1), V(C, 6.2, -9.4), 38) }; },
  c13(t, T) { classEnv({ hemiI: 0.8, sunI: 0.8, bg: '#05030a' }); rimOn(C + 4, 11, -8, 55); spot.color.set('#fff0e0'); spot.intensity = 35; spot.position.set(C + 1, 10, -1); seatBobo(T, 'scared', { scare: 0.4 }); show(teacher);
    teacher.scale.setScalar(2.1); teacher.position.set(C + 0.5, 0, -5.5); animateAvatar(teacher, T, { expr: 'smug' }); holdRuler(); teacher.userData.armR.rotation.x = -1.4;
    vortex.visible = true; vortex.scale.setScalar(1); vortex.rotation.z = -T * 2; vortexLight.intensity = 25;
    return { wide: rig(V(C + 7, 6.5, 9), V(C, 4.5, -1.5), 44), close: rig(front(C + 0.6, 3.9, 4.4), V(C, 3.7, 4.4), 32) }; },
  c14(t, T) { classEnv({ hemiI: 0.75, sunI: 0.7, bg: '#020205' }); rimOn(C, 12, -8, 70); show(teacher); spot.color.set('#ffe0e0'); spot.intensity = 40; spot.position.set(C, 10.5, 0.5);
    teacher.scale.setScalar(2.1); teacher.position.set(C, 0, -4); animateAvatar(teacher, T, { expr: 'angry' }); holdRuler(); teacher.userData.armR.rotation.x = -1.6;
    return { wide: rig(V(C + 1, 7.5, 7), V(C, 8.5, -4), 42), close: rig(V(C + 0.6, 10, 4.5), V(C, 10.2, -4), 36) }; },
  c15(t, T) { classEnv({ hemiI: 0.5, sunI: 0.6, bg: '#05030a' }); seatBobo(T, 'sad'); bobo.userData.neck.rotation.z = 0.2; bobo.userData.armR.rotation.x = -2.0; bobo.userData.armR.rotation.z = 0.8;
    puffs.forEach((p, i) => { p.visible = true; const ph = (T * 0.8 + i / puffs.length) % 1; const s = i % 2 ? 1 : -1; p.position.set(C + s * (0.95 + ph * 0.6), 4.0 + ph * 2.5, 4.4); p.scale.setScalar(0.5 + ph * 1.2); p.material.opacity = 0.85 * (1 - ph); });
    return { wide: rig(front(C + 1, 4.6, 4.4, 10), V(C, 4.4, 4.4), 36), close: rig(front(C + 0.4, 4.2, 4.4, 7), V(C, 4.2, 4.4), 32) }; },
  c16(t, T) { classEnv({ hemiC: '#9fc4ff', hemiI: 0.8, sunC: '#bfd8ff', sunI: 0.8, bg: '#0a1020' }); seatBobo(T, 'shocked'); show(ghost);
    ghost.scale.setScalar(1.2); ghost.position.set(C + 2.4, 0.5 + Math.sin(T * 2) * 0.2, 5); ghost.rotation.y = -1.9; animateAvatar(ghost, T, { expr: 'happy' }); ghost.userData.body.rotation.x = 0.2;
    sparkle(C + 1.5, 4.8, T, 16, 2, 6);
    return { wide: rig(front(C + 1.2, 5, 4.6, 11), V(C + 1, 4.5, 4.6), 38), close: rig(front(C + 0.8, 4.6, 4.6, 8), V(C + 0.8, 4.4, 4.6), 34) }; },
  c17(t, T, d, L) { classEnv({ hemiI: 0.6, sunI: 0.7, bg: '#05030a' }); show(bobo);
    bobo.position.set(C, 2.75, 3.5); bobo.rotation.y = Math.PI; animateAvatar(bobo, T, { expr: L.fx === 'punch' ? 'laugh' : 'smug' });
    const u = bobo.userData; u.armL.rotation.z = -1.2 - Math.sin(T * 6) * 0.2; u.armR.rotation.z = 1.2 + Math.sin(T * 6) * 0.2;
    vortex.visible = true; vortex.scale.setScalar(1); vortex.rotation.z = -T * 2; vortexLight.intensity = 25;
    return { wide: rig(V(C + 2, 6, -6), V(C, 5.5, 3.5), 42), close: rig(V(C + 0.8, 7.2, -3), V(C, 7.4, 3.5), 34) }; },
  c19(t, T) { classEnv({ hemiI: 0.8, sunI: 0.9 }); show(reesha); reesha.userData.cap.visible = true;
    reesha.position.set(C + 0.5, 0.5, 2); reesha.rotation.set(0, Math.PI, Math.PI / 2 + Math.sin(T * 10) * 0.25); animateFox(reesha, T, { expr: 'laugh', walk: 1 });
    return { wide: rig(V(C + 1.5, 3, -4), V(C + 0.5, 0.8, 2), 38), close: rig(V(C + 0.8, 1.6, -1.6), V(C + 0.5, 0.9, 2), 32) }; },
  c20(t, T) { classEnv({ hemiI: 0.6, sunI: 0.6, bg: '#05030a' });
    vortex.visible = true; vortex.scale.setScalar(1); vortex.rotation.z = -T * 2; vortexLight.intensity = 30;
    [0, 1, 2].forEach((i, n) => { const k = kids[i]; k.visible = true; k.scale.setScalar(0.3); const a = T * 1.5 + n * 2.1; k.position.set(C + Math.cos(a) * 1.6, 5.6 + Math.sin(a) * 1.6, -9.3); k.rotation.set(0, 0, a); animateAvatar(k, T + n, { expr: 'laugh' }); });
    return { wide: rig(V(C + 1, 6.5, -1), V(C, 6.5, -9.5), 40), close: rig(V(C, 6.5, -3.5), V(C, 6.5, -9.5), 36) }; },
  c21(t, T, d) { classEnv({ hemiI: 0.95, sunI: 0.9, bg: '#05030a' }); rimOn(C, 10, -8.5, 55); show(teacher); seatBobo(T, 'laugh');
    const k = ease(t / d); teacher.scale.setScalar(lerp(2.1, 0.45, k)); teacher.position.set(C, 0, -5); animateAvatar(teacher, T, { expr: 'scared', scare: 1 }); holdRuler();
    return { wide: rig(V(C + 1.5, 5.5, 8), V(C, 3.5, -4), 42), close: rig(V(C + 0.5, lerp(9, 2.5, k), 1.5), V(C, lerp(9.5, 2, k), -5), 36) }; },
  c22(t, T) { classEnv({ hemiI: 1.0, sunI: 1.1 }); show(teacher, bobo);
    teacher.scale.setScalar(0.22); teacher.position.set(C - 0.3, 2.73, 3.0); animateAvatar(teacher, T, { expr: 'angry', jump: Math.abs(Math.sin(T * 9)) * 0.6 }); holdRuler(); teacher.userData.armR.rotation.x = -2.2 + Math.sin(T * 14) * 0.5;
    bobo.position.set(C + 0.8, 0, 4.8); bobo.rotation.y = Math.PI * 0.95; animateAvatar(bobo, T, { expr: 'laugh' }); bobo.userData.neck.rotation.x = 0.45;
    return { wide: rig(V(C + 2, 4.8, -2.5), V(C, 3.2, 3.5), 38), close: rig(V(C - 0.6, 3.4, 0.6), V(C - 0.3, 3.0, 3.0), 32) }; },
  c23(t, T, d) { classEnv({ hemiI: 1.2, sunI: 1.3 }); show(bobo);
    bobo.position.set(C, 0, 6); bobo.rotation.y = Math.PI; animateAvatar(bobo, T, { expr: 'laugh' }); bobo.userData.armL.rotation.z = -2.6; bobo.userData.armR.rotation.z = 2.6;
    [0, 1, 2].forEach((i, n) => { const k = kids[i]; k.visible = true; const pk = ease((t - n * 0.25) / (d * 0.6)); k.scale.setScalar(lerp(0.3, 0.92, pk)); k.position.set(lerp(C, DESK.k[i][0], pk), lerp(6, 0, pk) + Math.sin(pk * Math.PI) * 2, lerp(-9, DESK.k[i][1], pk)); k.rotation.set(0, Math.PI, 0); animateAvatar(k, T + n, { expr: 'laugh' }); });
    sparkle(C, -2, T, 34, 5, 6);
    return { wide: rig(V(C + 2, 6, 13), V(C, 4, -3), 44), close: rig(V(C - 2, 4.5, -4.5), V(C - 3, 3.4, 1), 36) }; },
  c24(t, T, d, L) { classEnv({ hemiI: 1.1, sunI: 1.2 }); show(reesha, pencilCase, teacher);
    reesha.position.set(C + 1.2, 2.75, 3.4); reesha.rotation.y = -0.6 + Math.PI; reesha.scale.setScalar(0.7); reesha.userData.cap.visible = true; animateFox(reesha, T, { expr: 'happy' });
    pencilCase.position.set(C - 0.5, 2.75, 3.2);
    teacher.scale.setScalar(0.2); teacher.position.set(C - 0.5, 2.55 + (L.fx === 'punch' ? 0.3 : 0), 3.2); animateAvatar(teacher, T, { expr: L.fx === 'punch' ? 'angry' : 'sad' }); holdRuler();
    if (L.fx === 'punch') { teacher.userData.armL.rotation.x = -2.8 + Math.sin(T * 16) * 0.3; teacher.userData.armR.rotation.x = -2.6; }
    crumb.visible = true; const ph = (t * 1.2) % 1; crumb.position.set(C - 0.5, lerp(4.5, 3.1, ph), 3.2);
    return { wide: rig(V(C + 0.5, 4.2, -2.5), V(C, 3.0, 3.3), 36), close: rig(V(C - 0.4, 3.6, 0.7), V(C - 0.5, 3.1, 3.2), 30) }; },
  c25(t, T) { classEnv({ hemiI: 0.9, sunI: 1.0 }); seatBobo(T, 'shocked'); bobo.userData.neck.rotation.x = -0.35; bobo.userData.neck.rotation.y = 0.4;
    speakerGrill.material.emissiveIntensity = Math.sin(T * 30) > 0 ? 2.5 : 0.3;
    return { wide: rig(V(C - 3, 7.5, -3), V(C - 6.5, 9.8, -9.6), 38), close: rig(front(C + 0.6, 4, 4.4), V(C, 3.8, 4.4), 32) }; },
  c26(t, T) { env({ x: SB, z: 14, bg: '#050508', hemiI: 0.35, sunI: 0.4 }); sign.visible = false; show(pSign, ...cracks);
    const pulse = 0.6 + 0.4 * Math.sin(T * 5); cracks.forEach(c => c.material.emissiveIntensity = 3 * pulse); pGlow.intensity = 35 * pulse;
    return { wide: rig(V(SB + 0.3, 4.2, 24 - t * 1.5), V(SB, 4.2, 12), 38), close: rig(V(SB, 5.4, 18), V(SB, 5, 12.3), 34) }; },
  c27(t, T) { env({ x: SB, z: 15, bg: '#050508', hemiI: 0.6, sunI: 0.6 }); sign.visible = false; show(bobo, reesha, pSign, ...cracks);
    cracks.forEach(c => c.material.emissiveIntensity = 3); pGlow.intensity = 30;
    bobo.position.set(SB - 0.8, 0, 15.5); animateAvatar(bobo, T, { expr: 'scared', scare: 1 });
    reesha.position.set(SB + 1.6, 0, 16); reesha.userData.cap.visible = true; animateFox(reesha, T, { expr: 'scared', scare: 1 });
    return { wide: rig(V(SB + 1, 3.6, 27), V(SB, 3.6, 13), 36), close: rig(V(SB + 0.2, 4.8, 23), V(SB - 0.8, 4.6, 15.5), 30) }; },
};
