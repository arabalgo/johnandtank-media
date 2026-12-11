// ===== "My brother ate the SPICIEST pepper in the world!" (t04). Loaded after sneeze_world.js (reuses
// its helpers: mcu, blast, wind, flyAway, FACE, kitchenLight, mayorBare, highChair, puffs, streaks, SZ ...)
const SSQ = ST.square;
const spProps = [];
const SP = (o) => { scene.add(o); spProps.push(o); return o; };
const chiliM = M('#e01b1b', { roughness: 0.25, emissive: '#3a0000', emissiveIntensity: 0.25 });
function makeChili(s = 1, m = chiliM) { const g = new THREE.Group(); const b = mesh(new THREE.CapsuleGeometry(0.18, 0.75, 6, 10), m); b.rotation.z = 0.35; g.add(b);
  const st = Cy(0.05, 0.06, 0.25, M('#2e7d32'), -0.18, 0.55, 0, g, 6); st.rotation.z = 0.5; g.scale.setScalar(s); return g; }
const handChili = SP(makeChili(0.9));
const ghostM = M('#ff1744', { roughness: 0.15, emissive: '#ff1744', emissiveIntensity: 0.9 });
const ghost = SP(makeChili(1.6, ghostM));
const ghostLight = new THREE.PointLight('#ff3355', 0, 12); scene.add(ghostLight);
const pillow = SP(new THREE.Group()); R(2.2, 0.45, 1.6, M('#6a1b9a', { roughness: 0.6 }), 0, 0, 0, pillow, 0.2);
for (const [x, z] of [[-1.05, -0.75], [1.05, -0.75], [-1.05, 0.75], [1.05, 0.75]]) Sp(0.12, MAT.gold, x, 0.1, z, pillow, 8);
const cone = SP(new THREE.Group()); { const c = mesh(new THREE.ConeGeometry(0.42, 1.3, 14), M('#d8a35d', { roughness: 0.8 })); c.rotation.x = Math.PI; c.position.y = -0.55; cone.add(c);
  Sp(0.5, M('#f8bbd0', { roughness: 0.5 }), 0, 0.25, 0, cone, 14); Sp(0.3, M('#d50000', { roughness: 0.2 }), 0.1, 0.62, 0.15, cone, 10); }
const sauce = SP(new THREE.Group()); { Cy(0.32, 0.32, 1.2, M('#c62828', { roughness: 0.2 }), 0, 0.6, 0, sauce, 16); Cy(0.12, 0.2, 0.45, M('#c62828'), 0, 1.4, 0, sauce, 12); Cy(0.13, 0.13, 0.15, M('#fdd835'), 0, 1.68, 0, sauce, 12);
  const lab = mesh(new THREE.CylinderGeometry(0.335, 0.335, 0.5, 16, 1, true), new THREE.MeshStandardMaterial({ map: canvasTex(128, 64, g => { g.fillStyle = '#fff'; g.fillRect(0, 0, 128, 64); g.fillStyle = '#d50000'; g.font = 'bold 40px DejaVu Sans'; g.fillText('HOT!', 14, 46); }) }));
  lab.position.y = 0.6; sauce.add(lab); }
const brush = SP(new THREE.Group()); B(0.14, 1.5, 0.14, M('#29b6f6'), 0, 0, 0, brush); B(0.3, 0.32, 0.22, M('#ffffff'), 0, 0.8, 0.08, brush);
const extinguisher = SP(new THREE.Group()); { Cy(0.42, 0.42, 1.8, M('#d32f2f', { roughness: 0.3 }), 0, 0.9, 0, extinguisher, 16); Sp(0.42, M('#d32f2f'), 0, 1.8, 0, extinguisher, 12);
  B(0.5, 0.18, 0.18, M('#212121'), 0.2, 2.15, 0, extinguisher); const h = mesh(new THREE.TorusGeometry(0.35, 0.06, 6, 12, Math.PI), M('#212121')); h.position.set(0.5, 1.6, 0.1); h.rotation.z = -Math.PI / 2; extinguisher.add(h); }
const ctable = SP(new THREE.Group()); { R(9, 0.4, 2.6, M('#ffffff', { map: TX.wood }), 0, 3.0, 0, ctable, 0.06); R(9.1, 2.6, 0.12, M('#d32f2f'), 0, 1.85, 1.3, ctable, 0.04);
  for (const x of [-4, 4]) for (const z of [-1, 1]) B(0.25, 3, 0.25, MAT.dark, x, 1.5, z, ctable); }
const bowls = []; for (let i = 0; i < 3; i++) { const b = new THREE.Group(); Cy(0.9, 0.6, 0.5, M('#fafafa', { roughness: 0.3 }), 0, 0.25, 0, b, 18);
  for (let k = 0; k < 6; k++) { const c = makeChili(0.55); c.position.set(Math.cos(k) * 0.4, 0.55, Math.sin(k * 2) * 0.35); c.rotation.set(k, k * 2, 0.5); b.add(c); } SP(b); bowls.push(b); }
const banner = SP(textSprite('PEPPER CONTEST', { w: 9, color: '#ffffff', bg: '#d32f2f' }));
const stems = []; for (let i = 0; i < 50; i++) { const s = Cy(0.05, 0.06, 0.32, M('#2e7d32'), 0, 0, 0, scene, 6); SP(s); stems.push(s); }
const trophy = SP(new THREE.Group()); { Cy(0.9, 1.1, 0.5, MAT.gold, 0, 0.25, 0, trophy, 16); Cy(0.25, 0.25, 1.0, MAT.gold, 0, 1.0, 0, trophy, 12);
  const cup = mesh(new THREE.CylinderGeometry(1.0, 0.45, 1.5, 18, 1, true), MAT.gold); cup.position.y = 2.2; trophy.add(cup); for (const s of [-1, 1]) { const h = mesh(new THREE.TorusGeometry(0.4, 0.09, 6, 14), MAT.gold); h.position.set(s * 1.1, 2.3, 0); trophy.add(h); } }
const goldPuddle = SP(mesh(new THREE.CylinderGeometry(1, 1, 0.08, 24), MAT.gold));
const jar = SP(new THREE.Group()); { const g = mesh(new THREE.CylinderGeometry(0.55, 0.55, 1.3, 16), new THREE.MeshStandardMaterial({ color: '#e3f2fd', transparent: true, opacity: 0.45, roughness: 0.05 })); g.position.y = 0.65; jar.add(g);
  Cy(0.58, 0.58, 0.22, M('#d32f2f'), 0, 1.4, 0, jar, 16); const fill = new THREE.Group(); fill.name = 'fill'; jar.add(fill);
  for (let k = 0; k < 10; k++) { const c = makeChili(0.45); c.position.set((hash(k) - 0.5) * 0.5, 0.25 + k * 0.1, (hash(k + 3) - 0.5) * 0.5); c.rotation.set(k, k * 1.3, k * 0.7); fill.add(c); } }
const smokeM = new THREE.MeshBasicMaterial({ color: '#9e9e9e', transparent: true, opacity: 0.8, depthWrite: false });
const smokes = []; for (let i = 0; i < 18; i++) { const s = new THREE.Mesh(new THREE.IcosahedronGeometry(0.28, 0), smokeM.clone()); SP(s); smokes.push(s); }
const rainCloud = SP(new THREE.Group()); for (let i = 0; i < 7; i++) Sp(1.1 + hash(i) * 0.6, M('#78909c', { roughness: 1 }), (i - 3) * 0.95, hash(i + 2) * 0.5, (hash(i + 5) - 0.5) * 0.8, rainCloud, 10);
const drops = []; for (let i = 0; i < 40; i++) { const d = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.5, 0.04), new THREE.MeshBasicMaterial({ color: '#b3e5fc', transparent: true, opacity: 0.8 })); SP(d); drops.push(d); }
// skin material of Bobo's head (shared with his hands) for the red -> purple face
const boboSkin = bobo.userData.head.material;
const skinBase = boboSkin.color.clone();

function resetN() {
  spProps.forEach(o => { o.visible = false; o.position.set(0, 0, 0); o.rotation.set(0, 0, 0); o.scale.setScalar(1); });
  ghostLight.intensity = 0; fireLight.intensity = 0; boboSkin.color.copy(skinBase); pedestal.visible = false;
  jar.getObjectByName('fill').children.forEach(c => c.visible = true); banner.scale.set(9, 9 * 0.18, 1);
}
// fire = the sneeze blast recoloured hot (yellow core -> orange -> dark red), plus a light
const fireLight = new THREE.PointLight('#ff7a00', 0, 30); scene.add(fireLight);
function fire(x, y, z, t, dir, len = 9, spread = 1) {
  blast(x, y, z, t, dir, len, spread);
  puffs.forEach((p, i) => { if (!p.visible) return; const s = Math.min(1, (t - hash(i) * 0.25) / 0.9);
    p.material.color.setRGB(1, lerp(0.95, 0.25, s), lerp(0.45, 0.02, s)); p.material.opacity = 0.95 * (1 - s * 0.85); });
  fireLight.position.set(x + dir.x * 3, y, z + dir.z * 3); fireLight.intensity = t > 0 && t < 1.3 ? 40 : 0;
}
function smokeEars(av, t, on = 1) { av.updateWorldMatrix(true, true); const h = av.userData.neck;
  smokes.forEach((s, i) => { const side = i % 2 ? 1 : -1; const ph = ((t * 1.3 + hash(i)) % 1); s.visible = on > 0; const p = V(side * (0.75 + ph * 0.5), 0.75 + ph * 1.6, 0); h.localToWorld(p);
    s.position.copy(p); s.scale.setScalar(0.6 + ph * 1.6); s.material.opacity = 0.75 * (1 - ph) * on; }); }
function rainOn(x, y, z, T) { drops.forEach((d, i) => { d.visible = true; const ph = ((T * 2.2 + hash(i)) % 1); d.position.set(x + (hash(i + 1) - 0.5) * 5, y - ph * 6, z + (hash(i + 2) - 0.5) * 3); }); }
function holdIn(av, obj, off = V(0, -1.05, 0.2), arm = 'armR') { av.updateWorldMatrix(true, true); const p = off.clone(); av.userData[arm].localToWorld(p); obj.visible = true; obj.position.copy(p); }
const sqDay = (z = -4) => day(SSQ, z);
function contestSet(t) { put(ctable, SSQ, 0, -3); bowls.forEach((b, i) => { b.visible = true; b.position.set(SSQ - 3 + i * 3, 3.2, -3); });
  banner.visible = true; banner.position.set(SSQ, 9.6, -7); }

const SHOTSP = {
  p_hook(t, T, d) { sqDay(-6); const tF = d * 0.28; put(bobo, SSQ, 0, -6, 0); animRbx(bobo, T, { expr: t < tF ? 'shocked' : 'sleepy', talk: 1 });
    boboSkin.color.copy(skinBase).lerp(new THREE.Color('#ff2a1a'), 0.75);
    if (t > tF) fire(SSQ + 0.2, FACE - 0.6, -5.3, t - tF, V(0.7, 0, 0.7).normalize(), 8, 1.1);
    smokeEars(bobo, T, 1); const m = mcu(SSQ, -6, { dist: 5.0 }); return { wide: m, close: mcu(SSQ, -6, { dist: 4.2 }), shake: m }; },
  p_premise(t, T, d) { kitchenLight(); show(kTable); const x = SK; put(bobo, x, 1.0, -2.3, 0); animRbx(bobo, T, { expr: 'smug', talk: 0 });
    bobo.userData.armR.rotation.set(-2.75, 0, 0.45); holdIn(bobo, handChili); handChili.rotation.set(0, 0, 1.2);
    return { wide: mcu(x, -2.3, { y: FACE + 1.0, dist: 4.8, dy: 0.3, lookDy: -0.8 }), close: mcu(x, -2.3, { y: FACE + 1.0, dist: 4.0, dy: 0.3, lookDy: -0.7 }) }; },
  p_icecream(t, T, d) { kitchenLight(); show(kTable); const x = SK; put(bobo, x, 1.0, -2.3, 0); animRbx(bobo, T, { expr: t < d * 0.55 ? 'happy' : 'laugh' });
    bobo.userData.armR.rotation.set(-2.6, 0, 0.55); holdIn(bobo, cone, V(0, -1.25, 0.35)); bobo.userData.armL.rotation.set(-2.9, 0, -0.75); holdIn(bobo, sauce, V(0, -1.2, 0.3), 'armL'); sauce.rotation.z = -2.4;
    return { wide: mcu(x, -2.3, { y: FACE + 1.0, dist: 5.0, dy: 0.3, lookDy: -0.8 }) }; },
  p_teeth(t, T, d) { kitchenLight(); const x = SK; put(bobo, x, 1.0, -2.3, 0); animRbx(bobo, T, { expr: 'happy' }); show(kTable);
    bobo.userData.armR.rotation.set(-2.85 + Math.sin(T * 22) * 0.12, 0, 0.75); holdIn(bobo, brush, V(0, -1.3, 0.35)); brush.rotation.set(0, 0, 1.45);
    smokes.slice(0, 8).forEach((s, i) => { s.visible = true; s.material.color.set('#e53935'); s.material.opacity = 0.9; s.scale.setScalar(0.45 + hash(i) * 0.3); s.position.set(x + (hash(i + 1) - 0.5) * 0.7, FACE + 0.55 + (hash(i + 2) - 0.5) * 0.3, -1.6); });
    return { wide: mcu(x, -2.3, { y: FACE + 1.0, dist: 4.6, dy: 0.3, lookDy: -0.75 }) }; },
  p_reesha(t, T, d) { kitchenLight(); show(kTable); const x = SK; put(highChair, x, 0, -3.2); put(reesha, x, 2.6, -3.0, 0); animFoxRbx(reesha, T, { expr: 'scared' });
    put(extinguisher, x + 0.75, 3.9, -1.7); extinguisher.rotation.z = -0.25; extinguisher.scale.setScalar(0.9);
    if (t > d * 0.7) { const s = t - d * 0.7; smokes.forEach((m, i) => { m.visible = true; m.material.color.set('#ffffff'); const k = (s * 2 + hash(i)) % 1; m.position.set(x + 1.6 + k * 3, 4.2 + (hash(i + 1) - 0.5), -1.6 + k * 2); m.scale.setScalar(0.6 + k * 2); m.material.opacity = 0.8 * (1 - k); }); }
    return { wide: rig(V(x + 0.4, 5.0, 3.8), V(x + 0.3, 4.4, -3), 40) }; },
  p_dad(t, T, d) { kitchenLight(); show(kTable); const x = SK + 2.4; put(dad, x, 0, -2.3, 0); animRbx(dad, T, { expr: t < d * 0.4 ? 'shocked' : 'cry' });
    dad.userData.armL.rotation.set(-2.4 + Math.sin(T * 16) * 0.3, 0, -0.4);   // fanning his mouth
    if (t < d * 0.4) boboSkin.color.copy(skinBase);
    return { wide: mcu(x, -2.3, { dist: 4.2, dy: 0.15, lookDy: -0.4 }), close: mcu(x, -2.3, { dist: 3.2, dy: 0.15, lookDy: -0.35 }) }; },
  p_contest(t, T, d) { sqDay(-4); contestSet(t); put(mayor, SSQ, 0, -5.4, 0); animRbx(mayor, T, { expr: 'happy', talk: 1, wave: 1 });
    put(carMan, SSQ - 3, 0, -1.4, 0.15); animRbx(carMan, T, { expr: 'smug' }); put(bobo, SSQ, 0, -1.4, 0); animRbx(bobo, T, { expr: 'laugh' }); put(poolMan, SSQ + 3, 0, -1.4, -0.15); animRbx(poolMan, T, { expr: 'happy' });
    return { wide: rig(V(SSQ, 5.8, 14), V(SSQ, 4.6, -3), 46), close: rig(V(SSQ, 5.2, 10), V(SSQ, 4.6, -3), 46) }; },
  p_faint(t, T, d) { sqDay(-4); contestSet(t); const tF = d * 0.62; put(carMan, SSQ - 3, 0, -1.4, 0); animRbx(carMan, T, { expr: t < tF * 0.6 ? 'smug' : t < tF ? 'shocked' : 'sleepy' });
    carMan.userData.armR.rotation.set(-2.3, 0, 0.4); if (t < tF * 0.6) holdIn(carMan, handChili);
    if (t > tF) { const k = ease((t - tF) / 0.35); carMan.rotation.x = -1.5 * k; carMan.position.z = -1.4 - k * 2.2; }
    return { wide: rig(V(SSQ - 3, 4.9, 6.2), V(SSQ - 3, 4.0, -1.4), 42) }; },
  p_pool(t, T, d) { day(PX, 0); const tJ = d * 0.25, tB = d * 0.55; put(poolMan, PX, 0, 10, Math.PI); animRbx(poolMan, T, { expr: t < tB ? 'shocked' : 'cry', run: t < tJ ? 1 : 0 });
    if (t < tJ) poolMan.position.z = 12 - (t / tJ) * 3.5; else { const s = t - tJ; poolMan.position.z = Math.max(4, 8.5 - s * 6); poolMan.position.y = t < tB ? 2.2 - 25 * (s - 0.28) * (s - 0.28) + 2.2 * 0 : -4; poolMan.position.y = Math.max(-4, poolMan.position.y); poolMan.rotation.x = t > tB ? 0 : -0.6; }
    return { wide: rig(V(PX + 9, 6, 12), V(PX, -1.5, 3), 46) }; },
  p_fifty(t, T, d) { sqDay(-4); contestSet(t); put(bobo, SSQ, 0, -1.4, 0); animRbx(bobo, T, { expr: 'laugh' });
    const n = Math.min(50, Math.floor(8 + (t / d) * 60)); stems.forEach((s, i) => { s.visible = i < n; const r = Math.floor(i / 10); s.position.set(SSQ - 1.2 + (i % 10) * 0.26 + (r % 2) * 0.1, 3.3 + r * 0.14, 0.1 + (hash(i) - 0.5) * 0.3); s.rotation.set(Math.PI / 2, 0, i); });
    return { wide: mcu(SSQ, -1.4, { dist: 5.0 }), close: mcu(SSQ, -1.4, { dist: 4.2 }) }; },
  p_ghost(t, T, d) { sqDay(-4); env({ x: SSQ, z: -4, sunI: 0.7, hemiI: 0.6, top: '#3a0f12', mid: '#7a1c22', bot: '#c2453f' }); contestSet(t);
    put(mayor, SSQ, 0, -5.4, 0); animRbx(mayor, T, { expr: 'smug' }); mayor.userData.armR.rotation.set(-1.5, 0, 0.1); mayor.userData.armL.rotation.set(-1.5, 0, -0.1);
    put(pillow, SSQ, 3.75, -3.6); put(ghost, SSQ, 4.35 + Math.sin(T * 3) * 0.06, -3.6); ghost.rotation.set(0, T * 0.8, 0.4); ghostLight.position.set(SSQ, 5, -2.5); ghostLight.intensity = 25 + Math.sin(T * 9) * 6;
    return { wide: rig(V(SSQ, 5.4, 3.2), V(SSQ, 4.6, -4), 42), close: rig(V(SSQ, 4.9, 0.4), V(SSQ, 4.4, -3.6), 40) }; },
  p_bite(t, T, d) { sqDay(-4); contestSet(t); put(bobo, SSQ, 0, -1.4, 0); const tB = d * 0.6; animRbx(bobo, T, { expr: t < tB ? 'smug' : 'happy', talk: t > tB ? 1 : 0 });
    bobo.userData.armR.rotation.set(-2.4, 0, 0.45); if (t < tB) { holdIn(bobo, ghost); ghost.scale.setScalar(0.9); ghost.rotation.set(0, 0, 1.2); ghostLight.position.copy(ghost.position); ghostLight.intensity = 14; }
    return { wide: mcu(SSQ, -1.4, { dist: 4.8 }), close: mcu(SSQ, -1.4, { dist: 4.0 }) }; },
  p_smoke(t, T, d) { sqDay(-4); put(bobo, SSQ, 0, -1.4, 0); animRbx(bobo, T, { expr: t < d * 0.6 ? 'shocked' : 'scared' });
    const k1 = ease(t / (d * 0.3)), k2 = ease((t - d * 0.33) / (d * 0.25));
    boboSkin.color.copy(skinBase).lerp(new THREE.Color('#ff2a1a'), 0.85 * k1).lerp(new THREE.Color('#7b1fa2'), 0.85 * k2);
    smokeEars(bobo, T, t > d * 0.62 ? 1 : 0); bobo.position.x += Math.sin(T * 40) * 0.03 * k1;
    return { wide: mcu(SSQ, -1.4, { dist: 4.6 }), close: mcu(SSQ, -1.4, { dist: 3.8 }) }; },
  p_fire(t, T, d) { sqDay(-4); contestSet(t); put(bobo, SSQ - 4.5, 0, 1.5, Math.PI / 2); animRbx(bobo, T, { expr: 'sleepy', talk: 1 });
    boboSkin.color.copy(skinBase).lerp(new THREE.Color('#ff2a1a'), 0.8); const u = bobo.userData; u.neck.rotation.x = 0.25; u.body.rotation.x = 0.15;
    fire(SSQ - 3.6, FACE - 0.4, 1.5, (t % 1.2), V(1, 0.02, 0), 11, 1.3);
    put(mayor, SSQ + 1.5, 0, -5.4, -0.4); animRbx(mayor, T, { expr: 'scared', scare: 1 }); bowls.forEach((b, i) => { if (t > 0.3 + i * 0.2) { const s = t - 0.3 - i * 0.2; b.position.x += s * 9; b.position.y += s * 4 - s * s * 6; b.rotation.z = -s * 6; } });
    const m = rig(V(SSQ - 3.0, 4.6, 12), V(SSQ - 2.6, 3.9, -1), 54); return { wide: m, shake: m }; },
  p_rain(t, T, d) { sqDay(-4); put(bobo, SSQ, 0, -1.4, 0); animRbx(bobo, T, { expr: 'meh' }); boboSkin.color.copy(skinBase).lerp(new THREE.Color('#ff2a1a'), 0.6 * (1 - t / d));
    put(rainCloud, SSQ, 7.6 + Math.sin(T * 2) * 0.1, -1.4); rainCloud.scale.setScalar(0.9); rainOn(SSQ, 7.2, -1.4, T);
    smokes.forEach((s, i) => { s.visible = true; s.material.color.set('#ffffff'); const ph = (T * 0.9 + hash(i)) % 1; s.position.set(SSQ + (hash(i + 1) - 0.5) * 2, 4 + ph * 3, -1.2); s.scale.setScalar(0.5 + ph); s.material.opacity = 0.6 * (1 - ph); });
    return { wide: mcu(SSQ, -1.4, { dist: 4.6, y: 5.4, lookDy: -0.7 }) }; },
  p_trophy(t, T, d) { sqDay(-4); put(trophy, SSQ, 3.2, -3); put(ctable, SSQ, 0, -3); const k = ease(t / d);
    trophy.scale.set(1 + k * 0.4, Math.max(0.08, 1 - k), 1 + k * 0.4); goldPuddle.visible = true; goldPuddle.position.set(SSQ, 3.25, -3); goldPuddle.scale.set(0.5 + k * 1.6, 1, 0.5 + k * 1.2);
    fire(SSQ - 3.5, 5, -3, (t % 1.2), V(1, -0.1, 0), 5, 0.8);
    return { wide: rig(V(SSQ + 0.5, 5.6, 3.6), V(SSQ, 3.9, -3), 42) }; },
  p_stache(t, T, d) { sqDay(-4); const tP = d * 0.55; const who = t < tP ? mayor : mayorBare; put(who, SSQ, 0, -5.4, 0); animRbx(who, T, { expr: t < tP ? 'shocked' : 'cry' });
    if (t < tP) fire(SSQ - 3, FACE - 0.4, -4.5, t, V(1, 0, 0.2).normalize(), 4, 0.6);
    if (t > tP) { smokes.forEach((s, i) => { s.visible = true; s.material.color.set('#424242'); const ph = ((t - tP) * 1.2 + hash(i) * 0.4) % 1; s.position.set(SSQ + (hash(i + 1) - 0.5) * 1.2, FACE - 0.4 + ph * 2.5, -4.8); s.scale.setScalar(0.4 + ph * 1.4); s.material.opacity = 0.7 * (1 - ph); }); }
    return { wide: mcu(SSQ, -5.4, { dist: 5.2, y: 5.2 }), close: mcu(SSQ, -5.4, { dist: 4.4, y: 5.2 }) }; },
  p_mom(t, T, d) { sqDay(-4); put(ctable, SSQ, 0, -3); const tE = d * 0.4; put(mom, SSQ, 0, -1.2 + Math.max(0, 1 - t / (d * 0.25)) * -3, 0); animRbx(mom, T, { expr: t < d * 0.85 ? 'meh' : 'smug', walk: t < d * 0.25 ? 1 : 0 });
    mom.userData.armL.rotation.set(-2.2, 0, -0.35); holdIn(mom, jar, V(0, -1.25, 0.35), 'armL');
    const fill = jar.getObjectByName('fill').children; const eaten = t < tE ? 0 : Math.floor(((t - tE) / (d * 0.45)) * fill.length); fill.forEach((c, i) => c.visible = i >= eaten);
    if (t > tE && t < tE + d * 0.45) { mom.userData.armR.rotation.set(-2.5 + Math.sin(T * 14) * 0.25, 0, 0.5); }
    return { wide: mcu(SSQ, -1.2, { dist: 5.2 }), close: mcu(SSQ, -1.2, { dist: 4.4 }) }; },
  p_family(t, T, d) { sqDay(-4); put(mom, SSQ - 1.4, 0, -5, 0.15); animRbx(mom, T, { expr: 'smug' }); put(bobo, SSQ + 1.4, 0, -4.6, -0.15); animRbx(bobo, T, { expr: 'smug' });
    for (const a of [mom, bobo]) { a.userData.armL.rotation.set(-1.3, 0, -0.9); a.userData.armR.rotation.set(-1.3, 0, 0.9); }
    put(dad, SSQ, 0, -9.5, 0); animRbx(dad, T, { expr: 'cry' });
    return { wide: rig(V(SSQ, 5.0, 4.6), V(SSQ, 4.2, -6), 44) }; },
  p_cta(t, T, d) { sqDay(-6); put(bobo, SSQ - 1.3, 0, -6, 0.15); animRbx(bobo, T, { expr: 'laugh', talk: 1, wave: t < d * 0.55 ? 1 : 0 });
    put(reesha, SSQ + 1.6, 0, -4.6, -0.25); animFoxRbx(reesha, T, { expr: 'happy' });
    put(like, SSQ - 1.25, 6.7, -6.5); like.scale.setScalar(0.25 * pop(t, 0.1)); put(subBtn, SSQ + 1.05, 6.7, -6.5); subBtn.scale.setScalar(0.25 * pop(t, d * 0.3));
    if (t > d * 0.55) { bobo.userData.armR.rotation.set(-1.6, 0, 0.2); holdIn(bobo, sauce, V(0, -1.2, 0.3)); boboSkin.color.copy(skinBase); }
    return { wide: rig(V(SSQ, 4.4, 3.5), V(SSQ, 4.2, -6), 46), close: rig(V(SSQ - 0.3, 4.5, 1.6), V(SSQ - 0.4, 4.4, -6), 46) }; },
};
