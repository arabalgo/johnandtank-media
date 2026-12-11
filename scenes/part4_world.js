// Part 4 additions (needs part2 + part3 worlds): principal's office, cat principal, medal, broccoli, like/subscribe ending.
const SO = 960;
// office
B(26, 0.2, 24, M('#7a1f2b', { roughness: 0.95 }), SO, -0.1, 0);
const panel = canvasTex(256, 256, (g) => { g.fillStyle = '#5a3a24'; g.fillRect(0, 0, 256, 256); g.fillStyle = '#4a2e1c'; for (let i = 0; i < 4; i++) g.fillRect(i * 64 + 4, 0, 4, 256); }, [6, 2]);
B(26, 12, 0.5, M('#fff', { map: panel }), SO, 6, -10); B(0.5, 12, 24, M('#fff', { map: panel }), SO - 13, 6, 0); B(0.5, 12, 24, M('#fff', { map: panel }), SO + 13, 6, 0);
B(26, 0.4, 24, M('#3a2618'), SO, 12, 0);
const offWin = B(8, 6, 0.2, M('#8fa8ff', { emissive: '#5f7fe0', emissiveIntensity: 1.5 }), SO, 7, -9.7);
for (let i = 0; i < 4; i++) B(3.2, 0.25, 1.2, M('#3a2618'), SO + 9, 1.5 + i * 2.2, -9.2);   // bookshelf
for (let i = 0; i < 16; i++) B(0.3, 1.4, 0.9, M(['#c0392b', '#2980b9', '#27ae60', '#f1c40f'][i % 4]), SO + 7.8 + (i % 8) * 0.32, 2.3 + Math.floor(i / 8) * 2.2, -9.2);
const desk = B(8, 2.6, 3, M('#6b4226', { roughness: 0.5 }), SO, 1.3, -2);
B(8.2, 0.2, 3.2, M('#4a2c18'), SO, 2.7, -2);
const plateTex = canvasTex(512, 128, (g) => { g.fillStyle = '#c9a227'; g.fillRect(0, 0, 512, 128); g.fillStyle = '#2b1d0e'; g.font = 'bold 72px DejaVu Sans, sans-serif'; g.textAlign = 'center'; g.fillText('PRINCIPAL', 256, 92); });
const namePlate = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 0.6), M('#fff', { map: plateTex, metalness: 0.6, roughness: 0.3 })); namePlate.position.set(SO + 2.2, 3.15, -0.38); namePlate.rotation.x = -0.25; scene.add(namePlate);
const mic = new THREE.Group(); mic.position.set(SO - 2.3, 2.8, -1.8); scene.add(mic);
B(0.8, 0.12, 0.8, M('#222', { metalness: 0.6 }), 0, 0.06, 0, mic); B(0.12, 1.4, 0.12, M('#555', { metalness: 0.7 }), 0, 0.7, 0, mic);
{ const h = new THREE.Mesh(new THREE.SphereGeometry(0.32, 16, 12), M('#333', { metalness: 0.5, roughness: 0.4 })); h.position.set(0, 1.55, 0.1); mic.add(h); }
const lamp = new THREE.PointLight('#ffcf8a', 0, 22); lamp.position.set(SO - 3, 5, -1); scene.add(lamp);
// giant chair (cat sits in it)
const chair = new THREE.Group(); chair.position.set(SO, 0, -5.5); scene.add(chair);
const chairM = M('#2b2b2b', { roughness: 0.4 });
B(3.4, 0.6, 3, chairM, 0, 2.2, 0, chair); B(3.4, 6.5, 0.6, chairM, 0, 5.4, -1.3, chair);
B(0.5, 1.4, 3, chairM, -1.7, 3, 0, chair); B(0.5, 1.4, 3, chairM, 1.7, 3, 0, chair); B(0.4, 2, 0.4, M('#666', { metalness: 0.7 }), 0, 1, 0, chair);
const cat = makeFox({ fur: '#8f8f96', white: '#e6e6ea' }); cat.scale.setScalar(0.62); chair.add(cat); cat.position.set(0, 2.5, -0.3);
const glasses = new THREE.Group(); cat.userData.neck.add(glasses);
for (const s of [-1, 1]) { const f = B(0.38, 0.3, 0.06, M('#111'), s * 0.27, 0.45, 0.56, glasses); f.castShadow = false; }
B(0.2, 0.06, 0.06, M('#111'), 0, 0.5, 0.56, glasses);
// medal, broccoli, ending props
const medal = new THREE.Group(); scene.add(medal);
B(0.5, 1.0, 0.06, M('#d63031'), 0, 0.5, 0, medal);
{ const m = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.1, 24), M('#ffcc33', { metalness: 0.9, roughness: 0.2, emissive: '#7a5a00', emissiveIntensity: 0.4 })); m.rotation.x = Math.PI / 2; medal.add(m); }
const kTable = B(6, 2.6, 4, M('#9c6a48'), SET.kitchen - 2, 1.3, 2);
const broccoli = new THREE.Group(); scene.add(broccoli);
{ const plate = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 0.9, 0.12, 24), M('#fafafa')); broccoli.add(plate);
  B(0.3, 0.7, 0.3, M('#7cb342'), 0, 0.4, 0, broccoli);
  for (let i = 0; i < 7; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.32, 8, 6), M('#2e7d32', { roughness: 0.9 })); b.position.set(Math.cos(i) * 0.35 * (i % 3 ? 1 : 0), 0.9 + (i % 2) * 0.2, Math.sin(i) * 0.3); broccoli.add(b); } }
const likeTex = canvasTex(256, 256, (g) => { g.fillStyle = '#1e88e5'; g.fillRect(0, 0, 256, 256); g.fillStyle = '#fff';
  g.fillRect(60, 120, 40, 90); g.beginPath(); g.moveTo(110, 210); g.lineTo(190, 210); g.lineTo(205, 130); g.lineTo(150, 130); g.lineTo(160, 70); g.lineTo(140, 55); g.lineTo(110, 120); g.closePath(); g.fill(); });
const likeBtn = new THREE.Group(); scene.add(likeBtn);
B(2.6, 2.6, 0.8, M('#1e88e5', { roughness: 0.3 }), 0, 0, 0, likeBtn);
{ const f = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 2.4), M('#fff', { map: likeTex, emissive: '#ffffff', emissiveMap: likeTex, emissiveIntensity: 0.3 })); f.position.z = 0.41; likeBtn.add(f); }
const subTex = canvasTex(512, 160, (g) => { g.fillStyle = '#e53935'; g.fillRect(0, 0, 512, 160); g.fillStyle = '#fff'; g.font = 'bold 74px DejaVu Sans, sans-serif'; g.textAlign = 'center'; g.fillText('SUBSCRIBE', 256, 106); });
const subBtn = new THREE.Group(); scene.add(subBtn);
B(5.2, 1.6, 0.8, M('#e53935', { roughness: 0.3 }), 0, 0, 0, subBtn);
{ const f = new THREE.Mesh(new THREE.PlaneGeometry(5, 1.55), M('#fff', { map: subTex, emissive: '#ffffff', emissiveMap: subTex, emissiveIntensity: 0.3 })); f.position.z = 0.41; subBtn.add(f); }

ALL.push(chair, medal, broccoli, likeBtn, subBtn, pSign);

function swingDoor(a) { bDoor.position.set(SB - 1.5 + 1.5 * Math.cos(a), 3.1, 12.3 + 1.5 * Math.sin(a)); bDoor.rotation.y = -a; }
function talk(T, on) { return on ? (Math.sin(T * 22) > 0 ? 'laugh' : 'happy') : 'happy'; }
function officeEnv(o = {}) { env({ x: SO, z: -2, bg: '#120b08', hemiC: '#ffe2c0', hemiI: 0.9, sunI: 1.0, ...o }); lamp.intensity = 40; }
function medalOn(a) { const p = new THREE.Vector3(); a.userData.torso.getWorldPosition(p); medal.visible = true; medal.position.set(p.x, p.y + 0.1, p.z + 0.56); medal.rotation.set(0, a.rotation.y, 0); }

const SHOTS4 = {
  d01(t, T) { classEnv({ hemiI: 0.9, sunI: 1.0 }); seatBobo(T, 'shocked'); bobo.userData.neck.rotation.x = -0.35; bobo.userData.neck.rotation.y = 0.4; show(reesha);
    reesha.position.set(C + 1.8, 0, 4.6); reesha.rotation.y = Math.PI; reesha.userData.cap.visible = true; animateFox(reesha, T, { expr: 'scared', scare: 1 });
    speakerGrill.material.emissiveIntensity = Math.sin(T * 30) > 0 ? 2.5 : 0.3;
    return { wide: rig(V(C - 3, 7.5, -3), V(C - 6.5, 9.8, -9.6), 38), close: rig(front(C + 0.8, 4, 4.4), V(C + 0.4, 3.6, 4.4), 34) }; },
  d02(t, T, d, L) { env({ x: H0, z: -8 });
    if (L.fx === 'punch') { show(reesha); reesha.position.set(H0, 0, -6); reesha.userData.cap.visible = true; animateFox(reesha, T, { expr: talk(T, true) });
      paper.visible = true; paper.position.set(H0, 1.45, -4.95); paper.rotation.set(0.2, 0, Math.sin(T * 14) * 0.3);
      return { wide: rig(V(H0 + 0.8, 2.4, 1), V(H0, 1.4, -6), 32), close: rig(V(H0 + 0.5, 1.9, 0), V(H0, 1.5, -6), 30) }; }
    const pos = [[-2.4, -8], [-0.8, -7.4], [0.9, -7.6], [2.5, -8.2]];
    kids.forEach((k, i) => { k.visible = true; k.position.set(H0 + pos[i][0], 0, pos[i][1]); k.rotation.y = (i - 1.5) * -0.3; animateAvatar(k, T + i, { expr: i % 2 ? 'scared' : 'shocked', look: (1.5 - i) * 0.25 }); k.userData.neck.rotation.x = 0.1; });
    return { wide: rig(V(H0 + 1, 4.6, 6), V(H0, 3.8, -8), 38), close: rig(V(H0 + 0.4, 4.6, -0.5), V(H0, 4.4, -7.8), 32) }; },
  d03(t, T, d, L) { env({ x: H0, z: -6, hemiI: 0.6, sunI: 0.6, bg: '#05060a' }); show(bobo, reesha);
    const z = 4 - (t / d) * 5 - (L.fx === 'punch' ? 4 : 0);
    hallPanels.forEach((p, i) => p.material.emissiveIntensity = (i < Math.floor((t / d) * 9) + (L.fx === 'punch' ? 5 : 0)) ? 0.03 : 1.4);
    bobo.position.set(H0 - 0.9, 0, z); bobo.rotation.y = Math.PI; animateAvatar(bobo, T, { walk: 0.7, expr: 'scared', look: L.fx === 'punch' ? 0.8 : 0 });
    reesha.position.set(H0 + 1.3, 0, z + 0.6); reesha.rotation.y = Math.PI; reesha.userData.cap.visible = true; animateFox(reesha, T, { walk: 0.8, expr: 'scared', scare: L.fx === 'punch' ? 1 : 0 });
    return { wide: rig(V(H0 + 1, 5, z + 12), V(H0, 3.5, z - 6), 38), close: rig(V(H0 - 0.5, 4.8, z - 7), V(H0 - 0.9, 4.6, z), 32) }; },
  d04(t, T) { env({ x: SB, z: 14, bg: '#050508', hemiI: 0.5, sunI: 0.5 }); sign.visible = false; show(pSign);
    swingDoor(-1.4 * ease((t - 0.3) / 1.2)); pGlow.intensity = 30; pGlow.position.set(SB, 3, 10);
    return { wide: rig(V(SB + 0.5, 4.2, 24), V(SB, 4, 12), 38), close: rig(V(SB + 1.5, 4.4, 19), V(SB, 4, 12.3), 34) }; },
  d05(t, T) { officeEnv({ hemiI: 0.5 + ((T % 2.1) < 0.07 ? 1.4 : 0), sunI: 0.6 }); show(chair); chair.rotation.y = Math.PI;
    return { wide: rig(V(SO + 2, 5.5, 10), V(SO, 4.5, -4), 42), close: rig(V(SO + 1, 6, 3), V(SO, 5.5, -5.5), 36) }; },
  d06(t, T) { officeEnv({ hemiI: 0.4 + ((T % 1.3) < 0.07 ? 1.6 : 0), sunI: 0.5 }); show(chair); chair.rotation.y = Math.PI + Math.sin(T * 30) * 0.02;
    return { wide: rig(V(SO + 0.5, 6.5, 5), V(SO, 6, -5.5), 38), close: rig(V(SO + 0.3, 6.5, 2.5), V(SO, 6.3, -5.5), 34) }; },
  d07(t, T) { officeEnv({ hemiI: 0.7 }); show(bobo, reesha, chair); chair.rotation.y = Math.PI;
    const swap = Math.floor(t / 0.55) % 2;
    bobo.position.set(SO - 0.6 + (swap ? 0 : 0.2), 0, swap ? 4.2 : 5.6); bobo.rotation.y = Math.PI; animateAvatar(bobo, T, { expr: 'scared', scare: 1 });
    reesha.position.set(SO - 0.3, 0, swap ? 6.4 : 3.6); reesha.rotation.y = Math.PI; reesha.userData.cap.visible = true; animateFox(reesha, T, { expr: 'scared', scare: 1 });
    return { wide: rig(V(SO + 3, 4.5, -3), V(SO - 0.4, 3, 5), 40), close: rig(V(SO + 1.5, 4.2, -2), V(SO - 0.5, 3.6, 5), 34) }; },
  d08(t, T, d, L) { officeEnv({ hemiI: 0.6 }); show(chair); const k = L.fx === 'shake' ? 0.62 + (t / d) * 0.12 : (t / d) * 0.6; chair.rotation.y = Math.PI * (1 - k);
    animateFox(cat, T, { expr: 'angry' });
    return { wide: rig(V(SO + 1.5, 5.5, 7), V(SO, 4.5, -5.5), 40), close: rig(V(SO + 2.5, 5.2, 2), V(SO, 5, -5.5), 34) }; },
  d10(t, T, d, L) { officeEnv(); show(chair); chair.rotation.y = 0; animateFox(cat, T, { expr: 'angry', look: Math.sin(T) * 0.1 });
    if (L.fx !== 'punch') { show(reesha); reesha.position.set(SO + 2.4, 2.8, -2); reesha.rotation.y = -0.4; reesha.userData.cap.visible = true; animateFox(reesha, T, { expr: 'smug' }); proud; }
    return { wide: rig(V(SO + 1, 5, 6), V(SO + 0.5, 3.8, -4), 38), close: rig(V(SO + 0.3, 4.2, 1.5), V(SO, 3.8, -5.3), 32) }; },
  d11(t, T) { officeEnv(); show(chair); chair.rotation.y = 0; animateFox(cat, T, { expr: talk(T, true) }); cat.userData.neck.rotation.x = 0.15 + Math.sin(T * 10) * 0.08;
    return { wide: rig(V(SO + 2, 4.6, 5), V(SO, 3.8, -3.5), 38), close: rig(V(SO + 0.8, 4.4, 2.5), V(SO - 0.1, 4.1, -2.5), 32) }; },
  d12(t, T) { officeEnv(); show(reesha, chair); chair.rotation.y = 0; reesha.userData.cap.visible = true;
    reesha.position.set(SO - 2 + Math.sin(T * 3) * 0.8, 0.5, 1.2); reesha.rotation.set(0, 0, Math.PI / 2 + Math.sin(T * 10) * 0.25); animateFox(reesha, T, { expr: 'laugh', walk: 1 });
    return { wide: rig(V(SO - 1, 3, 9), V(SO - 2, 0.8, 1.2), 38), close: rig(V(SO - 1.5, 1.8, 5.5), V(SO - 2, 0.9, 1.2), 32) }; },
  d13(t, T) { officeEnv(); show(chair, bobo); chair.rotation.y = 0; animateFox(cat, T, { expr: 'smug' });
    bobo.position.set(SO + 0.5, 0, 3.4); bobo.rotation.y = Math.PI; animateAvatar(bobo, T, { expr: 'shocked' });
    return { wide: rig(V(SO + 5, 5, 8), V(SO, 3.8, -1), 40), close: rig(V(SO + 0.4, 4.4, 1), V(SO, 4.1, -5.3), 32) }; },
  d14(t, T, d) { officeEnv(); show(ghost, monster, teacher, bobo, reesha); const k = ease(t / d);
    ghost.scale.setScalar(1.25); ghost.position.set(SO - 10 + k * 5, 0.3 + Math.sin(T * 2) * 0.2, 3); ghost.rotation.y = Math.PI / 2; animateAvatar(ghost, T, { expr: 'happy' });
    monster.scale.setScalar(0.62); monster.position.set(SO - 12 + k * 4.5, 0, 6.5); monster.rotation.y = Math.PI / 2; monsterAnim(T, { walk: 1, happy: 1, jawOpen: 0.15 });
    teacher.scale.setScalar(0.25); teacher.position.set(SO - 8 + k * 4, 0, 1.2); teacher.rotation.y = Math.PI / 2; animateAvatar(teacher, T, { walk: 1, expr: 'angry' });
    bobo.position.set(SO + 1.5, 0, 3.5); bobo.rotation.y = -1.2; animateAvatar(bobo, T, { expr: 'shocked' });
    reesha.position.set(SO + 3.2, 0, 4.2); reesha.rotation.y = -1.2; reesha.userData.cap.visible = true; animateFox(reesha, T, { expr: 'shocked' });
    return { wide: rig(V(SO + 4, 5.5, 15), V(SO - 3, 3.5, 3), 44), close: rig(V(SO - 2, 4.5, 11), V(SO - 6, 3.5, 3.5), 38) }; },
  d16(t, T) { officeEnv({ hemiI: 1.1 }); show(chair, ghost, monster, teacher, bobo, reesha); chair.rotation.y = 0; animateFox(cat, T, { expr: 'smug' });
    ghost.scale.setScalar(1.25); ghost.position.set(SO - 5, 0.3, 2.5); ghost.rotation.y = 0.6; animateAvatar(ghost, T, { expr: 'happy' });
    monster.scale.setScalar(0.62); monster.position.set(SO + 7, 0, 1.5); monster.rotation.y = -0.6; monsterAnim(T, { happy: 1, jawOpen: 0.15 });
    teacher.scale.setScalar(0.25); teacher.position.set(SO + 1.8, 2.8, -1.4); teacher.rotation.y = -0.3; animateAvatar(teacher, T, { expr: 'smug' });
    bobo.position.set(SO - 1.2, 0, 4.5); bobo.rotation.y = 0.3; animateAvatar(bobo, T, { expr: 'shocked' });
    reesha.position.set(SO + 1.6, 0, 5); reesha.rotation.y = -0.3; reesha.userData.cap.visible = true; animateFox(reesha, T, { expr: 'shocked' });
    return { wide: rig(V(SO, 6, 17), V(SO, 3.5, 1), 44), close: rig(V(SO - 0.5, 5, 11), V(SO - 1, 4, 4.5), 34) }; },
  d17(t, T) { officeEnv({ hemiI: 1.2, sunC: '#ffe9b0', sunI: 1.4 }); show(bobo, chair); chair.rotation.y = 0; animateFox(cat, T, { expr: 'happy' });
    bobo.position.set(SO, 0, 2.2); animateAvatar(bobo, T, { expr: 'laugh' }); proud(bobo); medalOn(bobo);
    sparkle(SO, 2.4, T, 26, 2.4, 6);
    return { wide: rig(V(SO + 1, 4.5, 13), V(SO, 3.8, 1), 38), close: rig(V(SO + 0.5, 4.6, 9.5), V(SO, 4.3, 2.2), 32) }; },
  d18(t, T) { officeEnv({ hemiI: 1.1 }); show(reesha, bigCookie); reesha.userData.cap.visible = true;
    reesha.position.set(SO + 1, 0, 3); reesha.rotation.y = -0.2; animateFox(reesha, T, { expr: 'laugh' });
    bigCookie.scale.setScalar(1.5); bigCookie.position.set(SO + 2.4, 1.5, 3.4); bigCookie.rotation.set(Math.PI / 2, 0.5, 0);
    return { wide: rig(V(SO + 2.5, 3, 10), V(SO + 1, 1.5, 3), 34), close: rig(V(SO + 1.8, 2.2, 7.5), V(SO + 0.8, 1.6, 3.5), 30) }; },
  d19(t, T) { officeEnv({ hemiI: 1.1 }); show(ghost, monster, teacher, medal);
    ghost.scale.setScalar(1.25); ghost.position.set(SO - 3.5, 0.3, 1.5); animateAvatar(ghost, T, { expr: 'cry' });
    monster.scale.setScalar(0.62); monster.position.set(SO + 3.5, 0, 0.5); monsterAnim(T, { sad: 1, happy: 1, jawOpen: 0.3 + Math.sin(T * 8) * 0.1 });
    teacher.scale.setScalar(0.25); teacher.position.set(SO, 2.8, -1.2); animateAvatar(teacher, T, { expr: 'angry', jump: Math.abs(Math.sin(T * 9)) * 0.6 }); teacher.userData.armL.rotation.x = -2.8; teacher.userData.armR.rotation.x = -2.8;
    medal.scale.setScalar(0.3); medal.position.set(SO + 0.05, 3.9, -0.9);
    tears.forEach((tr, i) => { tr.visible = true; const ph = (T * 1.4 + i * 0.13) % 1; tr.position.set((i < 5 ? SO - 3.5 + (i % 2 ? 0.5 : -0.5) * 1.25 : SO + 3.5 + (i % 2 ? 1.2 : -1.2)), (i < 5 ? 6 : 3.4) - ph * 3.5, (i < 5 ? 2.5 : 2.2)); });
    return { wide: rig(V(SO, 5, 13), V(SO, 3.8, 0.5), 42), close: rig(V(SO + 0.3, 4, 5.5), V(SO, 3.6, -1.2), 32) }; },
  d20(t, T) { env({ x: H0, z: -2 }); show(bobo, reesha); medal.scale.setScalar(1);
    bobo.position.set(H0 - 0.6, 0, 0); animateAvatar(bobo, T, { expr: 'smug' }); proud(bobo); medalOn(bobo);
    reesha.position.set(H0 + 1.9, 0, 0.6); reesha.rotation.y = -0.3; reesha.userData.cap.visible = true; animateFox(reesha, T, { expr: 'happy' });
    return { wide: rig(V(H0 + 1.5, 1.8, 12), V(H0, 3.3, 0), 34), close: rig(V(H0 + 0.6, 4.4, 6), V(H0 - 0.5, 4.4, 0), 30) }; },
  d22(t, T) { env({ x: SET.kitchen, z: 0, hemiI: 1.4, sunC: '#fff2d6', sunI: 1.7, bg: '#f3e3b5' }); show(bobo, broccoli);
    broccoli.position.set(SET.kitchen - 2, 2.7, 2.6);
    bobo.position.set(SET.kitchen - 2, 0, 5.4); bobo.rotation.y = Math.PI; animateAvatar(bobo, T, { expr: 'scared', scare: 1 });
    return { wide: rig(V(SET.kitchen - 1, 5.5, -5), V(SET.kitchen - 2, 3.4, 4), 38), close: rig(V(SET.kitchen - 1.6, 4.6, -1.5), V(SET.kitchen - 2, 4.2, 5.2), 32) }; },
  d23(t, T, d, L) { env({ bg: '#8fd0ff', fog: [40, 90], x: SET.sky, z: 0, hemiI: 1.8, sunI: 1.8 }); show(bobo, reesha, likeBtn, subBtn);
    const bTalk = L.voice === 'bobo', rTalk = L.voice === 'reesha';
    bobo.position.set(SET.sky - 1.3, 0, 0); bobo.rotation.y = 0.15; animateAvatar(bobo, T, { expr: talk(T, bTalk), wave: L.fx === 'punch' });
    if (bTalk && L.fx !== 'punch') { bobo.userData.armR.rotation.x = -1.4; bobo.userData.armR.rotation.z = 0.6; }
    reesha.position.set(SET.sky + 1.6, 0, 0.8); reesha.rotation.y = -0.2; reesha.userData.cap.visible = true;
    animateFox(reesha, T, { expr: talk(T, rTalk), jump: rTalk ? Math.abs(Math.sin(T * 6)) * 0.8 : 0 });
    likeBtn.position.set(SET.sky - 1.9, 8.1 + Math.sin(T * 3) * 0.15, -1.5); likeBtn.rotation.set(0, 0.25, Math.sin(T * 2) * 0.05); likeBtn.scale.setScalar(0.85 * (bTalk && L.fx !== 'punch' ? 1 + Math.abs(Math.sin(T * 6)) * 0.12 : 1));
    subBtn.position.set(SET.sky + 0.9, 6.3 + Math.sin(T * 3 + 1) * 0.15, -1.5); subBtn.rotation.set(0, -0.1, 0); subBtn.scale.setScalar(0.8 * (rTalk ? 1 + Math.abs(Math.sin(T * 6)) * 0.12 : 1));
    sparkle(SET.sky, 0, T, 20, 4, 8);
    return { wide: rig(V(SET.sky + 0.2, 4.8, 15), V(SET.sky, 4.8, 0), 40), close: rig(V(SET.sky + 0.2, 4.6, 13), V(SET.sky, 4.6, 0), 38) }; },
};
