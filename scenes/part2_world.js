// Part 2 additions: basement door, basement, classroom, lunch-box monster, props, and all b01..b25 shots.
// Injected into a copy of episode_s01.html by build_s02.py (reuses its sets, cast and helpers).

const SB = 720, SBI = 780, SC = 840;

// ---------- basement door (in a school corridor)
B(16, 0.2, 24, M('#5d5a55', { roughness: 0.9 }), SB, -0.1, 20);
B(16, 10, 0.5, M('#6f7a6a', { roughness: 0.9 }), SB, 5, 12);
const bDoor = B(3, 6.2, 0.25, M('#4b5157', { metalness: 0.5, roughness: 0.45 }), SB, 3.1, 12.3);
for (let i = 0; i < 6; i++) { const sc = B(0.08, 1.4 + (i % 3) * 0.4, 0.04, M('#1c1c1c'), SB - 1 + i * 0.38, 2.6 + (i % 2) * 0.6, 12.45); sc.rotation.z = 0.35 + (i % 3) * 0.1; }
for (let i = 0; i < 8; i++) { const c = B(0.45, 0.25, 0.1, M('#9a9a9a', { metalness: 0.8, roughness: 0.3 }), SB - 1.6 + i * 0.45, 3.6 + Math.sin(i * 1.3) * 0.12, 12.55); c.rotation.z = i % 2 ? 0.4 : -0.4; }
const signTex = canvasTex(512, 256, (g) => { g.fillStyle = '#f2c230'; g.fillRect(0, 0, 512, 256); g.strokeStyle = '#111'; g.lineWidth = 14; g.strokeRect(10, 10, 492, 236);
  g.fillStyle = '#111'; g.font = 'bold 70px DejaVu Sans, sans-serif'; g.textAlign = 'center'; g.fillText('PLEASE KNOCK', 256, 110); g.fillText('IT BITES', 256, 200); });
const sign = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 1.3), M('#fff', { map: signTex })); sign.position.set(SB, 7.1, 12.42); scene.add(sign);
const bulbDoor = new THREE.PointLight('#ffd9a0', 30, 18); bulbDoor.position.set(SB + 2, 8.5, 16); scene.add(bulbDoor);

// ---------- basement interior
const brick = canvasTex(256, 256, (g) => { g.fillStyle = '#5a3d33'; g.fillRect(0, 0, 256, 256); g.fillStyle = '#6e4a3d';
  for (let r = 0; r < 8; r++) for (let c = 0; c < 4; c++) g.fillRect(c * 64 + (r % 2) * 32 + 3, r * 32 + 3, 58, 26); }, [6, 3]);
B(22, 0.2, 34, M('#3e3a36', { roughness: 0.95 }), SBI, -0.1, 0);
B(0.5, 12, 34, M('#fff', { map: brick, roughness: 0.95 }), SBI - 10, 6, 0);
B(0.5, 12, 34, M('#fff', { map: brick, roughness: 0.95 }), SBI + 10, 6, 0);
B(22, 12, 0.5, M('#fff', { map: brick, roughness: 0.95 }), SBI, 6, -16);
B(22, 0.4, 34, M('#2a2725'), SBI, 12, 0);
for (let i = 0; i < 3; i++) { const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 32, 10), M('#8a6d4a', { metalness: 0.6, roughness: 0.4 }));
  pipe.rotation.x = Math.PI / 2; pipe.position.set(SBI - 9.3, 8 + i * 1.0, 0); scene.add(pipe); }
const boiler = B(4, 6, 3, M('#4a4a4a', { metalness: 0.5, roughness: 0.5 }), SBI + 7, 3, -12);
const boilerGlow = B(1.6, 1.0, 0.1, M('#ff7a1a', { emissive: '#ff5a00', emissiveIntensity: 2.5 }), SBI + 7, 2.4, -10.45);
const steps = []; for (let i = 0; i < 10; i++) steps.push(B(4, 0.35 + i * 0.75, 0.9, M('#6b5642', { roughness: 0.8 }), SBI - 7.8, (0.35 + i * 0.75) / 2, -2 + i * 0.85));
const bulbBase = new THREE.PointLight('#ffd08a', 0, 26); bulbBase.position.set(SBI, 10, 0); scene.add(bulbBase);
const bulbMesh = new THREE.Mesh(new THREE.SphereGeometry(0.35, 12, 8), M('#fff', { emissive: '#ffd08a', emissiveIntensity: 2 })); bulbMesh.position.set(SBI, 10.6, 0); scene.add(bulbMesh);
const cookieTex = canvasTex(64, 64, (g) => { g.fillStyle = '#c98a45'; g.fillRect(0, 0, 64, 64); g.fillStyle = '#3a210f'; for (let i = 0; i < 9; i++) g.fillRect((i * 23) % 56, (i * 37) % 56, 8, 8); });
const cookieMat = M('#fff', { map: cookieTex, roughness: 0.8 });
const cookieGeo = new THREE.CylinderGeometry(0.35, 0.35, 0.1, 10);
const cookies = []; for (let i = 0; i < 160; i++) { const c = new THREE.Mesh(cookieGeo, cookieMat); const a = i * 2.39, r = 1 + (i % 23) * 0.38;
  c.position.set(SBI + Math.cos(a) * r, 0.05 + (i % 4) * 0.02, -2 + Math.sin(a) * r * 0.9); c.rotation.set((i % 5) * 0.2, i, (i % 3) * 0.15); c.receiveShadow = true; scene.add(c); cookies.push(c); }
const bigCookie = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.75, 0.16, 16), cookieMat); bigCookie.rotation.x = Math.PI / 2; scene.add(bigCookie);
const fridge = B(2.2, 4, 2, M('#f1f1f1', { roughness: 0.3 }));

// ---------- classroom
B(22, 0.2, 26, M('#a77b4f', { map: planks, roughness: 0.5 }), SC, -0.1, 0);
B(22, 12, 0.5, M('#3f6b6b'), SC, 6, -10); B(0.5, 12, 26, M('#3f6b6b'), SC - 11, 6, 0); B(0.5, 12, 26, M('#3f6b6b'), SC + 11, 6, 0);
const boardTex = canvasTex(512, 256, (g) => { g.fillStyle = '#1f3d2b'; g.fillRect(0, 0, 512, 256); g.fillStyle = '#f2f2f2'; g.font = 'bold 64px DejaVu Sans, sans-serif';
  g.textAlign = 'center'; g.fillText('POP QUIZ', 256, 100); g.font = '44px DejaVu Sans, sans-serif'; g.fillText('2 + 2 = ???', 256, 180); });
const board = new THREE.Mesh(new THREE.PlaneGeometry(10, 5), M('#fff', { map: boardTex, roughness: 0.9 })); board.position.set(SC, 6.5, -9.7); scene.add(board);
for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) { B(2.6, 0.25, 1.8, M('#c49a6c'), SC - 5 + c * 5, 2.6, -1 + r * 4); B(0.3, 2.5, 0.3, M('#555'), SC - 5 + c * 5, 1.25, -1 + r * 4); }
const classWin = B(4, 3.5, 0.2, M('#8fa8ff', { emissive: '#6f8cff', emissiveIntensity: 1.0 }), SC + 10.7, 7, -2); classWin.rotation.y = Math.PI / 2;
const teacher = makeAvatar({ shirt: '#3b3552', pants: '#24203a', skin: '#a3a3b3', hair: '#141414', scarf: null, eye: '#e01010' });
teacher.scale.setScalar(2.1); scene.add(teacher);
const ruler = B(0.25, 3.2, 0.08, M('#d9b25a'));

// ---------- the lunch box monster
const monster = new THREE.Group(); scene.add(monster);
const mBody = new THREE.Group(); monster.add(mBody);
const mRed = M('#d23232', { roughness: 0.35 }), mBlue = M('#2a5fd1', { roughness: 0.35 }), mGrey = M('#9aa0a6', { metalness: 0.6, roughness: 0.3 });
B(7, 3.4, 4.6, mRed, 0, 3.6, 0, mBody);                       // upper half
B(7.1, 0.5, 4.7, mBlue, 0, 5.4, 0, mBody);                    // lid stripe
for (const x of [-1.6, 1.6]) B(0.4, 1.2, 0.4, mGrey, x, 6.2, 0, mBody);
B(3.6, 0.4, 0.5, mGrey, 0, 6.85, 0, mBody);                   // handle
const mInside = B(6.6, 0.3, 4.2, M('#5a0f0f', { emissive: '#3a0000', emissiveIntensity: 0.6 }), 0, 1.85, 0.05, mBody);
const jaw = new THREE.Group(); jaw.position.set(0, 1.9, -2.3); mBody.add(jaw);   // hinge at the back
B(7, 1.6, 4.6, mRed, 0, -0.8, 2.3, jaw);
const teeth = [];
for (let i = 0; i < 9; i++) { teeth.push(B(0.45, 0.6, 0.35, M('#fbfbf2'), -3 + i * 0.75, 1.65, 2.15, mBody)); teeth.push(B(0.45, 0.55, 0.35, M('#fbfbf2'), -3 + i * 0.75 + 0.35, 0.2, 4.45, jaw)); }
const mEyes = [];
for (let r = 0; r < 4; r++) for (let c = 0; c < 10; c++) {
  const e = B(0.24, 0.2, 0.06, M('#ff2a2a', { emissive: '#ff0000', emissiveIntensity: 2.8 }), -3.1 + c * 0.69 + (r % 2) * 0.3, 2.75 + r * 0.6, 2.33, mBody); e.castShadow = false; mEyes.push(e);
}
for (const s of [-1, 1]) for (let i = 0; i < 6; i++) { const e = B(0.06, 0.28, 0.32, M('#ff2a2a', { emissive: '#ff0000', emissiveIntensity: 2.8 }), s * 3.53, 3 + (i % 3) * 0.7, -1.2 + Math.floor(i / 3) * 1.4, mBody); e.castShadow = false; mEyes.push(e); }
const mArms = [-1, 1].map(s => { const j = new THREE.Group(); j.position.set(s * 3.6, 3.6, 0.5); mBody.add(j); B(0.9, 2.6, 0.9, mRed, s * 0.3, -1.2, 0, j); B(1.3, 0.9, 1.3, mBlue, s * 0.3, -2.7, 0, j); return j; });
const mLegs = []; for (const [x, z] of [[-2.6, 1.6], [2.6, 1.6], [-2.6, -1.6], [2.6, -1.6]]) { const j = new THREE.Group(); j.position.set(x, 1.4, z); mBody.add(j); B(1.1, 1.4, 1.1, mBlue, 0, -0.7, 0, j); mLegs.push(j); }
const mGlow = new THREE.PointLight('#ff2020', 0, 16); mGlow.position.set(0, 3.5, 4); mBody.add(mGlow);
const phone = B(0.35, 0.65, 0.12, M('#111', { metalness: 0.5 }));
const pancakes2 = []; for (let i = 0; i < 12; i++) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.15, 16), M('#e6a54a')); p.castShadow = true; scene.add(p); pancakes2.push(p); }

ALL.push(monster, teacher, ruler, fridge, phone, bigCookie, ...pancakes2);

function monsterAnim(T, { jawOpen = 0, walk = 0, eyesOpen = 1, sad = 0, happy = 0, lean = 0 } = {}) {
  jaw.rotation.x = jawOpen * 0.75;
  mBody.position.y = Math.abs(Math.sin(T * 4)) * 0.25 * walk + Math.sin(T * 1.6) * 0.06;
  mBody.rotation.x = lean; mBody.rotation.z = Math.sin(T * 4) * 0.04 * walk;
  mLegs.forEach((l, i) => l.rotation.x = Math.sin(T * 6 + (i % 2) * Math.PI) * 0.5 * walk);
  mArms.forEach((a, i) => { a.rotation.x = Math.sin(T * 3 + i) * 0.15; a.rotation.z = 0; });
  mEyes.forEach((e, i) => { const bl = ((T * 0.9 + i * 0.37) % 3.2) < 0.1 ? 0.1 : 1; e.scale.y = Math.max(0.05, eyesOpen * bl); e.rotation.z = sad * (i % 2 ? 0.5 : -0.5) * (e.position.x > 0 ? 1 : -1); e.material.emissiveIntensity = 2.8 * (1 - happy * 0.4); });
  mInside.material.emissiveIntensity = 0.3 + jawOpen * 1.2;
}

const SHOTS2 = {
  b01(t, T) { env({ x: SB, z: 15, bg: '#0d0f16', hemiI: 0.8, sunI: 1.0 }); show(bobo, reesha);
    bobo.position.set(SB - 0.8, 0, 15.5); animateAvatar(bobo, T, { expr: 'smug' }); proud(bobo);
    reesha.position.set(SB + 1.7, 0, 16); reesha.rotation.y = -0.3; reesha.userData.cap.visible = true; animateFox(reesha, T, { expr: 'scared', scare: 0.6 });
    return { wide: rig(V(SB + 1, 3.6, 27), V(SB, 3.6, 13), 36), close: rig(V(SB + 0.2, 4.8, 23), V(SB - 0.8, 4.6, 15.5), 30) }; },
  b02(t, T) { env({ x: SB, z: 15, bg: '#0d0f16', hemiI: 0.8, sunI: 1.0 }); show(reesha, bobo);
    bobo.position.set(SB - 0.8, 0, 15.5); animateAvatar(bobo, T, { expr: 'smug' });
    reesha.position.set(SB + 1.7, 0, 16); reesha.rotation.y = -0.2; reesha.userData.cap.visible = true; animateFox(reesha, T, { expr: 'scared', scare: 1 });
    return { wide: rig(V(SB + 2.4, 2.6, 25), V(SB + 1.6, 1.5, 16), 32), close: rig(V(SB + 1.9, 2.0, 23), V(SB + 1.7, 1.5, 16), 30) }; },
  b03(t, T, d) { env({ x: H0, z: -6 }); show(bobo, reesha, ghost, mop);
    const z = -12 + (t / d) * 5;
    bobo.position.set(H0 - 1.3, 0, z); animateAvatar(bobo, T, { walk: 1, expr: 'smug' });
    reesha.position.set(H0 + 1.5, 0, z + 0.4); reesha.userData.cap.visible = true; animateFox(reesha, T, { walk: 1, expr: 'scared' });
    ghost.position.set(H0 + 0.3, 0.4 + Math.sin(T * 2) * 0.25, z - 3.5); animateAvatar(ghost, T, { expr: 'happy' });
    ghost.userData.armR.rotation.x = -0.5; ghost.userData.armR.attach(mop); mop.position.set(0.4, -2.2, 0.5); mop.rotation.set(0.2, 0, 0);
    return { wide: rig(V(H0 + 0.8, 5, z + 15), V(H0, 4, z - 1), 36), close: rig(V(H0 + 0.6, 7.5, z + 6), V(H0 + 0.3, 7.6, z - 3.5), 30) }; },
  b04(t, T) { env({ x: SB, z: 14, bg: '#0d0f16', hemiI: 0.7, sunI: 0.9 });
    return { wide: rig(V(SB + 0.5, 4.2, 23), V(SB, 4.2, 12), 38), close: rig(V(SB + 0.3, 6.6, 18), V(SB, 6.8, 12.3), 32) }; },
  b05(t, T) { env({ x: SB, z: 14, bg: '#0d0f16', hemiI: 0.7, sunI: 0.9 }); show(bobo, reesha);
    bobo.position.set(SB - 0.3, 0, 14.2); bobo.rotation.y = Math.PI; animateAvatar(bobo, T, { expr: t > 0.9 ? 'shocked' : 'smug', look: 0 });
    if (t < 0.8) bobo.userData.armR.rotation.x = -1.7 + Math.sin(T * 22) * 0.25; else bobo.userData.neck.rotation.x = -0.45;
    reesha.position.set(SB + 1.8, 0, 15.2); reesha.rotation.y = Math.PI * 0.8; reesha.userData.cap.visible = true; animateFox(reesha, T, { expr: 'shocked', scare: t > 0.9 ? 1 : 0, jump: t > 0.9 && t < 1.3 ? Math.sin((t - 0.9) / 0.4 * Math.PI) * 1.2 : 0 });
    return { wide: rig(V(SB + 4, 4.5, 23), V(SB, 4.5, 13), 38), close: rig(V(SB - 3, 4.4, 20), V(SB - 0.3, 5, 14), 32) }; },
  b06(t, T, d, L) { env({ x: SBI, z: 6, bg: '#07060a', hemiC: '#ffcf9a', hemiI: 1.0, sunC: '#ffcf9a', sunI: 0.7 }); show(bobo, reesha, ghost);
    bulbBase.intensity = 45;
    const k = L.fx === 'punch' ? 1 : t / d; const st = (1 - k) * 9;
    const sy = (s) => 0.7 + Math.max(0, Math.min(9, s)) * 0.75, sz = (s) => -2 + Math.max(0, Math.min(9, s)) * 0.85;
    bobo.position.set(SBI - 7.8, sy(st), sz(st)); bobo.rotation.y = Math.PI; animateAvatar(bobo, T, { walk: k < 1 ? 0.7 : 0, expr: k < 1 ? 'smug' : 'shocked' });
    if (k >= 1) { bobo.position.set(SBI - 7.8, 0, -3.2); bobo.userData.neck.rotation.x = 0.4; }
    reesha.position.set(SBI - 7.0, sy(st + 1.3), sz(st + 1.3)); reesha.rotation.y = Math.PI; reesha.userData.cap.visible = true; animateFox(reesha, T, { walk: 0.7, expr: 'scared' });
    ghost.position.set(SBI - 7.8, sy(st + 3.2) + 0.5, sz(st + 3.2)); ghost.rotation.y = Math.PI; animateAvatar(ghost, T, { expr: 'scared' });
    return { wide: rig(V(SBI + 2, 5, -12), V(SBI - 7.5, 4, 1), 42), close: rig(V(SBI - 3, bobo.position.y + 4.6, bobo.position.z - 6.5), V(SBI - 7.8, bobo.position.y + 4.4, bobo.position.z), 34) }; },
  b07(t, T) { env({ x: SBI, z: 2, bg: '#07060a', hemiC: '#ffcf9a', hemiI: 1.1, sunC: '#ffcf9a', sunI: 0.8 }); show(bobo); bulbBase.intensity = 45;
    bobo.position.set(SBI, 0, 4); animateAvatar(bobo, T, { expr: 'shocked' }); bobo.userData.neck.rotation.x = 0.5;
    return { wide: rig(V(SBI + 2, 9, 13), V(SBI, 0, 0), 42), close: rig(V(SBI + 0.6, 3.2, 12), V(SBI, 4.2, 4), 32) }; },
  b08(t, T) { env({ x: SBI, z: 2, bg: '#07060a', hemiC: '#ffcf9a', hemiI: 1.1, sunC: '#ffcf9a', sunI: 0.8 }); show(reesha, bigCookie); bulbBase.intensity = 45;
    reesha.position.set(SBI + 1.5, 0, 2); reesha.rotation.y = -0.3; reesha.userData.cap.visible = true; animateFox(reesha, T, { expr: 'happy' });
    reesha.userData.neck.rotation.x = 0.35 + Math.sin(T * 12) * 0.25;
    bigCookie.scale.setScalar(0.6); bigCookie.position.set(SBI + 1.3, 1.1 + Math.sin(T * 12) * 0.1, 3.0);
    return { wide: rig(V(SBI + 3.2, 2.8, 10), V(SBI + 1.5, 1.2, 2), 34), close: rig(V(SBI + 2.3, 2.0, 8), V(SBI + 1.4, 1.4, 2.2), 30) }; },
  b09(t, T) { env({ x: SBI, z: -6, bg: '#000000', hemiI: 0.05, sunI: 0.05 }); show(monster);
    monster.position.set(SBI, 0, -8); monsterAnim(T, { eyesOpen: 1 });
    mEyes.forEach((e, i) => { const k = Math.min(1, Math.max(0, (t - (i % 13) * 0.08) / 0.15)); e.scale.y = Math.max(0.03, k); });
    return { wide: rig(V(SBI, 4, 7), V(SBI, 4, -8), 36), close: rig(V(SBI + 0.5, 4.6, 0), V(SBI, 4.6, -8), 32) }; },
  b10(t, T, d) { env({ x: SBI, z: -2, bg: '#050304', hemiC: '#ff9a7a', hemiI: 0.75, sunI: 0.5 }); show(monster, bobo, reesha);
    const k = ease(t / d); monster.position.set(SBI, 0, lerp(-14, -6.5, k)); monsterAnim(T, { walk: 1, jawOpen: 0.15 }); mGlow.intensity = 25;
    bobo.position.set(SBI - 1.5, 0, 3); bobo.rotation.y = Math.PI * 0.85; animateAvatar(bobo, T, { expr: 'shocked', look: 0.3 });
    reesha.position.set(SBI + 1.2, 0, 3.5); reesha.rotation.y = Math.PI * 1.1; reesha.userData.cap.visible = true; animateFox(reesha, T, { expr: 'scared', scare: 1 });
    return { wide: rig(V(SBI + 7, 4.5, 13), V(SBI, 3.5, -4), 40), close: rig(V(SBI, 4.5, 2), V(SBI, 4, monster.position.z), 36) }; },
  b11(t, T, d, L) { env({ x: SBI, z: -4, bg: '#050304', hemiC: '#ff9a7a', hemiI: 0.8, sunI: 0.6 }); show(monster); mGlow.intensity = 30;
    monster.position.set(SBI, 0, -6.5);
    const roar = L.fx === 'shake' ? 1 : ease(t / 0.6) * 0.5;
    monsterAnim(T, { jawOpen: roar + Math.sin(T * 30) * 0.05 * roar });
    return { wide: rig(V(SBI + 1, 4.5, 6), V(SBI, 3.5, -6.5), 38), close: rig(V(SBI, 3.8, 1.8), V(SBI, 3.3, -6.5), 34) }; },
  b12(t, T) { env({ x: SBI, z: 0, bg: '#07060a', hemiC: '#ffcf9a', hemiI: 1.1, sunI: 0.8 }); show(ghost, mop); bulbBase.intensity = 40;
    ghost.position.set(SBI, 0.4, 3); ghost.rotation.set(-Math.PI / 2, 0, 0.15); animateAvatar(ghost, T, { expr: 'sleepy' });
    mop.position.set(SBI + 2.6, 0.2, 1); mop.rotation.set(Math.PI / 2, 0, 0.8);
    return { wide: rig(V(SBI + 5, 7, 10), V(SBI, 0.5, -1), 40), close: rig(V(SBI + 1.5, 5, 0), V(SBI, 0.8, -4.2), 34) }; },
  b13(t, T, d) { env({ x: SBI, z: 0, bg: '#07060a', hemiC: '#ffcf9a', hemiI: 1.1, sunI: 0.8 }); show(reesha, bobo, ghost, bigCookie); bulbBase.intensity = 40;
    bobo.position.set(SBI - 2.5, 0, 1.5); animateAvatar(bobo, T, { expr: 'shocked' });
    ghost.position.set(SBI + 2.8, 0.3, -1); animateAvatar(ghost, T, { expr: 'scared', scare: 0.6 });
    bigCookie.scale.setScalar(1); bigCookie.position.set(SBI + 0.4, 0.75, 4);
    const ph = t < d / 3 ? 0 : t < 2 * d / 3 ? 1 : 2;
    const P = [[SBI - 2.5, -0.2], [SBI + 2.8, -2.6], [SBI + 0.4, 3.6]][ph];
    reesha.position.set(P[0], 0, P[1]); reesha.userData.cap.visible = true; animateFox(reesha, T, { expr: 'scared', scare: 1 });
    return { wide: rig(V(SBI, 5, 14), V(SBI, 2.6, 1), 40), close: rig(V(P[0] + 1.5, 2.2, P[1] + 7), V(P[0], 1.4, P[1]), 32) }; },
  b14(t, T, d) { env({ x: SBI, z: -2, bg: '#050304', hemiC: '#ffb09a', hemiI: 0.95, sunI: 0.8 }); show(bobo, monster); mGlow.intensity = 18;
    monster.position.set(SBI, 0, -7); monsterAnim(T, { jawOpen: 0.1 });
    const k = ease(t / d); bobo.position.set(SBI - 0.5, 0, lerp(2.5, 0, k)); bobo.rotation.y = Math.PI; animateAvatar(bobo, T, { walk: k < 1 ? 0.6 : 0, expr: 'happy' });
    bobo.userData.armR.rotation.x = -1.2; bobo.userData.armR.rotation.z = 0.3;
    bobo.rotation.y = Math.PI * 0.6;
    return { wide: rig(V(SBI + 10, 4.5, 3), V(SBI, 3.8, -3), 40), close: rig(V(SBI + 3, 4.6, 4), V(SBI - 0.5, 4.5, 0.4), 32) }; },
  b15(t, T) { env({ x: SBI, z: -4, bg: '#050304', hemiC: '#ffb09a', hemiI: 0.95, sunI: 0.8 }); show(monster); mGlow.intensity = 15;
    monster.position.set(SBI, 0, -7); monsterAnim(T, {});
    const bl = (t > 0.5 && t < 0.75) || (t > 1.1 && t < 1.3); mEyes.forEach(e => e.scale.y = bl ? 0.05 : 1);
    return { wide: rig(V(SBI + 1, 4.5, 6), V(SBI, 3.8, -7), 38), close: rig(V(SBI, 4.8, 1), V(SBI, 4.8, -7), 34) }; },
  b16(t, T) { env({ x: SBI, z: -4, bg: '#050304', hemiC: '#9ab0ff', hemiI: 0.6, sunI: 0.7 }); show(monster); mGlow.intensity = 8;
    monster.position.set(SBI, 0, -7); monsterAnim(T, { sad: 1, lean: 0.12 });
    tears.forEach((tr, i) => { tr.visible = true; const ph = (T * 1.2 + i * 0.13) % 1; tr.position.set(SBI + (i % 2 ? 2 : -2) + (i % 3) * 0.3, 3.6 - ph * 3.5, -4.5); });
    return { wide: rig(V(SBI + 1, 4.5, 6), V(SBI, 3.8, -7), 38), close: rig(V(SBI + 0.6, 4.4, 0.5), V(SBI, 3.8, -7), 34) }; },
  b17(t, T, d, L) { env({ x: SBI, z: 2, bg: '#07060a', hemiC: '#ffcf9a', hemiI: 1.2, sunI: 0.9 }); show(bobo, phone); bulbBase.intensity = 45;
    bobo.position.set(SBI, 0, 2); animateAvatar(bobo, T, { expr: L.fx === 'punch' ? 'smug' : 'happy', look: -0.2 });
    const u = bobo.userData; u.armR.rotation.x = -2.5; u.armR.rotation.z = 0.9;
    u.armR.attach(phone); phone.position.set(0, -2.0, 0.55); phone.rotation.set(0, 0, 0);
    return { wide: rig(V(SBI + 1, 4.2, 13), V(SBI, 3.8, 2), 36), close: rig(V(SBI + 0.6, 4.8, 9.5), V(SBI, 4.8, 2), 30) }; },
  b18(t, T) { env({ x: SBI, z: 6, bg: '#07060a', hemiC: '#ffe0b0', hemiI: 1.25, sunI: 1.0 }); show(...pancakes2); bulbBase.intensity = 30;
    pancakes2.forEach((p, i) => { const ph = (t * 0.9 + i * 0.12) % 1.2; const k = Math.min(1, ph);
      p.position.set(lerp(SBI - 7.8, SBI - 1, k) + Math.sin(i * 2.1) * 1.2, lerp(9, 1.5, k) + Math.sin(k * Math.PI) * 2, lerp(7, -3, k)); p.rotation.set(T * 6 + i, T * 3, 0); });
    return { wide: rig(V(SBI + 5, 3, 9), V(SBI - 5, 4.5, 1), 42), close: rig(V(SBI + 1, 3.5, 6), V(SBI - 5, 5, 2), 36) }; },
  b19(t, T, d) { env({ x: SBI, z: -4, bg: '#0a0605', hemiC: '#ffd0a0', hemiI: 1.15, sunI: 1.0 }); show(monster, fridge, ...pancakes2.slice(0, 6)); mGlow.intensity = 10;
    monster.position.set(SBI, 0, -7); monsterAnim(T, { jawOpen: 0.45 + Math.sin(T * 14) * 0.45, happy: 1 });
    pancakes2.slice(0, 6).forEach((p, i) => { const ph = (t * 1.6 + i / 6) % 1; p.position.set(SBI + (i - 2.5) * 0.6, lerp(6, 2.6, ph), lerp(2, -4.5, ph)); p.rotation.set(T * 5 + i, 0, 0); });
    const fk = Math.min(1, Math.max(0, (t - d * 0.4) / (d * 0.5))); fridge.position.set(SBI + 3 - fk * 3, 2 + fk * 0.6, lerp(1, -4.6, fk)); fridge.rotation.z = fk * 1.2; fridge.scale.setScalar(1 - fk * 0.7);
    return { wide: rig(V(SBI + 3, 4.5, 8), V(SBI, 3.5, -5), 40), close: rig(V(SBI + 1, 3.6, 2.5), V(SBI, 3, -6), 36) }; },
  b20(t, T) { env({ x: SBI, z: -2, bg: '#0a0605', hemiC: '#ffd0a0', hemiI: 1.15, sunI: 1.0 }); show(monster, bobo, reesha, ghost); mGlow.intensity = 12;
    bulbBase.intensity = Math.sin(T * 40) > 0 ? 30 : 4;
    monster.position.set(SBI, 0, -7.5); monsterAnim(T, { jawOpen: t > 0.3 ? 1 : 0.2 });
    const blow = t > 0.3 ? 0.35 : 0;
    bobo.position.set(SBI - 2.2, 0, 2); bobo.rotation.y = Math.PI; animateAvatar(bobo, T, { expr: 'shocked' }); bobo.userData.body.rotation.x = -blow; bobo.userData.tails.forEach(g => g.rotation.x = 1.2 * (blow > 0));
    reesha.position.set(SBI + 0.2, 0, 2.6); reesha.rotation.y = Math.PI; reesha.userData.cap.visible = t < 0.5; animateFox(reesha, T, { expr: 'shocked', scare: 1 });
    ghost.position.set(SBI + 2.6, 0.3, 1.2); ghost.rotation.y = Math.PI; animateAvatar(ghost, T, { expr: 'shocked' }); ghost.userData.body.rotation.x = -blow;
    sparkle(SBI, -1, T, 30, 5, 5);
    return { wide: rig(V(SBI + 4, 5, 14), V(SBI, 3.2, -3), 42), close: rig(V(SBI + 0.5, 4.2, 1), V(SBI, 3.5, -7), 36) }; },
  b21(t, T, d, L) { env({ x: SBI, z: -2, bg: '#0a0605', hemiC: '#ffe0b0', hemiI: 1.25, sunI: 1.1 }); show(monster, bobo); mGlow.intensity = 8;
    monster.position.set(SBI - 2, 0, -6.5); monster.rotation.y = 0.5; monsterAnim(T, { happy: 1, jawOpen: 0.25 });
    const hit = L.fx === 'punch' ? 1 : Math.min(1, Math.max(0, (t - d * 0.35) / (d * 0.35)));
    mArms[1].rotation.x = -1.4 - (hit > 0 && hit < 1 ? 0.8 : 0); mArms[1].rotation.z = 0.6;
    bobo.position.set(lerp(SBI + 1.5, SBI + 9.2, hit), Math.sin(hit * Math.PI) * 3 + (hit >= 1 ? 1.2 : 0), lerp(-1, -1.5, hit)); bobo.rotation.y = hit > 0 ? -Math.PI / 2 : -0.6;
    animateAvatar(bobo, T, { expr: hit >= 1 ? 'sad' : 'happy' });
    if (hit < 0.2) bobo.userData.armR.rotation.x = -2.6;
    if (hit >= 1) { const u = bobo.userData; u.armL.rotation.z = -1.3; u.armR.rotation.z = 1.3; u.legL.rotation.z = -0.4; u.legR.rotation.z = 0.4; }
    const bl = bobo.position.clone().add(V(0, 3.5, 0));
    return { wide: rig(V(SBI + 2, 5, 14), V(SBI + 3, 3.5, -2), 42), close: rig(bl.clone().add(V(-3, 0.6, 7)), bl, 36) }; },
  b22(t, T) { env({ x: SET.out, z: -14, hemiC: '#5f6fa8', hemiI: 0.7, sunC: '#aab8ff', sunI: 1.1, bg: '#03040a' }); show(monster);
    eyes.forEach(e => e.visible = false);
    monster.position.set(SET.out, 0, -14); monster.rotation.y = 0; monsterAnim(T, { happy: 1, jawOpen: 0.12 }); mGlow.intensity = 10;
    mArms.forEach((a, i) => a.rotation.z = (i ? 1 : -1) * 0.4);
    return { wide: rig(V(SET.out + 3, 5, 6), V(SET.out, 5, -16), 42), close: rig(V(SET.out + 1, 5, -3), V(SET.out, 4.5, -14), 36) }; },
  b23(t, T) { env({ x: SBI, z: -2, bg: '#050304', hemiC: '#ff9a7a', hemiI: 0.8, sunI: 0.6 }); show(monster, bobo); mGlow.intensity = 22;
    monster.position.set(SBI + 0.5, 0, -5.5); monsterAnim(T, { lean: 0.25, jawOpen: 0.1 + Math.abs(Math.sin(T * 9)) * 0.08 });
    bobo.position.set(SBI - 0.5, 0, 0.5); bobo.rotation.y = -0.4; animateAvatar(bobo, T, { expr: 'shocked', look: 0.4 });
    return { wide: rig(V(SBI + 5, 4.5, 10), V(SBI, 4, -2), 40), close: rig(V(SBI - 1, 4.8, 7), V(SBI - 0.3, 4.6, 0), 32) }; },
  b24(t, T, d) { env({ x: SC, z: -4, bg: '#020208', hemiC: '#7f8fff', hemiI: 0.55 + (((T * 1.3) % 2.3) < 0.08 ? 1.6 : 0), sunC: '#9fb0ff', sunI: 0.8 }); show(teacher, ruler);
    teacher.position.set(SC, 0, -7.5); teacher.rotation.y = lerp(Math.PI, 0, ease(t / (d * 0.6))); animateAvatar(teacher, T, { expr: 'smug' });
    teacher.userData.armR.rotation.x = -0.4; teacher.userData.armR.attach(ruler); ruler.position.set(0.1, -2.6, 0.6); ruler.rotation.set(0.3, 0, 0);
    return { wide: rig(V(SC + 0.5, 5, 12), V(SC, 6, -7), 40), close: rig(V(SC + 0.3, 9, 0.5), V(SC, 9.6, -7.5), 34) }; },
  b25(t, T) { env({ x: SC, z: 2, bg: '#020208', hemiC: '#8f9fff', hemiI: 0.6, sunC: '#aab8ff', sunI: 0.8 }); show(bobo, reesha);
    bobo.position.set(SC, 0, 4.4); bobo.rotation.y = Math.PI; animateAvatar(bobo, T, { expr: 'scared', scare: 1 });
    const u = bobo.userData; u.legL.rotation.x = -1.5; u.legR.rotation.x = -1.5; u.body.position.y = -1.1;
    bobo.rotation.y = 0; bobo.position.z = 1.6;
    reesha.position.set(SC + 1.6, 0, 3.2); reesha.userData.cap.visible = true; animateFox(reesha, T, { expr: 'scared', scare: 1 });
    return { wide: rig(V(SC + 1.2, 4, 12), V(SC, 2.8, 2), 38), close: rig(V(SC + 0.3, 3.8, 8.5), V(SC, 3.6, 1.6), 32) }; },
};
