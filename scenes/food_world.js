// FOOD SERIES world: "My brother is scared of BROCCOLI!" (needs part2-4 worlds for likeBtn/subBtn, medal, etc.)
const SK = SET.kitchen;
// ---------- fridge with doors
const fridgeG = new THREE.Group(); fridgeG.position.set(SK + 7.2, 0, -7.6); scene.add(fridgeG);
B(3.2, 7.4, 2.6, M('#f4f6f8', { roughness: 0.25, metalness: 0.2 }), 0, 3.7, 0, fridgeG);
const fridgeInside = B(2.9, 7.0, 0.1, M('#eaffef', { emissive: '#7dff9a', emissiveIntensity: 0 }), 0, 3.7, 1.31, fridgeG);
const fDoor = new THREE.Group(); fDoor.position.set(-1.6, 0, 1.35); fridgeG.add(fDoor);
B(3.2, 4.6, 0.25, M('#e9edf0', { roughness: 0.25, metalness: 0.2 }), 1.6, 2.4, 0.1, fDoor);
const zDoor = new THREE.Group(); zDoor.position.set(-1.6, 0, 1.35); fridgeG.add(zDoor);   // freezer (top)
B(3.2, 2.6, 0.25, M('#e9edf0', { roughness: 0.25, metalness: 0.2 }), 1.6, 6.1, 0.1, zDoor);
const fridgeLight = new THREE.PointLight('#7dff9a', 0, 18); fridgeLight.position.set(SK + 7.2, 4, -4.5); scene.add(fridgeLight);
const fog = []; for (let i = 0; i < 18; i++) { const f = B(0.9, 0.5, 0.9, M('#e8f6ff', { transparent: true, opacity: 0.5, emissive: '#cfefff', emissiveIntensity: 0.3 })); f.castShadow = false; f.visible = false; fog.push(f); }
const toaster = B(1.4, 1.0, 0.9, M('#c0c4c8', { metalness: 0.8, roughness: 0.25 }), SK - 3.5, 3.75, -8.4);
const cupboard = new THREE.Group(); cupboard.position.set(SK - 9.6, 0, -4); scene.add(cupboard);
const cbDoor = new THREE.Group(); cbDoor.position.set(0.3, 0, -1.5); cupboard.add(cbDoor);
B(0.2, 3.5, 3, M('#9c6a48'), 0, 3.5, 1.5, cbDoor);

// ---------- food characters (blocky, with painted faces)
function foodFace(parent, size, x, y, z, eye = '#111') { const f = faceDecal(size, { fox: true, eye }); f.position.set(x, y, z); parent.add(f); return f; }
function mkFood(build) { const g = new THREE.Group(); const body = new THREE.Group(); g.add(body); const face = build(body); g.userData = { body, face }; scene.add(g); return g; }
const G_ = (c, o = {}) => M(c, { roughness: 0.5, ...o });
function makeBroccoli(s = 1) {
  const g = mkFood((b) => { B(0.7, 1.2, 0.7, G_('#9ccc65'), 0, 0.6, 0, b);
    [[0, 1.55, 0, 1.0], [-0.55, 1.35, 0, 0.75], [0.55, 1.35, 0, 0.75], [0, 1.4, -0.45, 0.8], [0, 2.0, -0.1, 0.7]].forEach(([x, y, z, k]) => { const m = B(k, k * 0.9, k, G_('#2e7d32', { roughness: 0.9 }), x, y, z, b); });
    return foodFace(b, 0.62, 0, 0.75, 0.36); });
  g.scale.setScalar(s); return g; }
function makeCarrot(s = 1, hat = false) {
  const g = mkFood((b) => { [[1.0, 0.9], [0.8, 0.9], [0.55, 0.8], [0.32, 0.6]].reduce((y, [w, h]) => { B(w, h, w, G_('#f57c00'), 0, y + h / 2, 0, b); return y + h; }, 0);
    for (let i = 0; i < 3; i++) { const l = B(0.18, 0.8, 0.18, G_('#43a047'), (i - 1) * 0.2, 3.6, 0, b); l.rotation.z = (i - 1) * 0.35; }
    if (hat) { B(1.1, 0.12, 1.1, G_('#1b5e20'), 0, 3.3, 0, b); B(0.7, 0.45, 0.7, G_('#2e7d32'), 0, 3.55, 0, b); B(0.25, 0.25, 0.05, G_('#ffd600', { emissive: '#ffd600', emissiveIntensity: 0.4 }), 0, 3.55, 0.37, b); }
    return foodFace(b, 0.75, 0, 1.25, 0.51); });
  g.scale.setScalar(s); return g; }
function makeTomato(s = 1) {
  const g = mkFood((b) => { B(1.3, 1.1, 1.3, G_('#e53935', { roughness: 0.3 }), 0, 0.6, 0, b); B(0.9, 0.12, 0.25, G_('#2e7d32'), 0, 1.2, 0, b); B(0.25, 0.12, 0.9, G_('#2e7d32'), 0, 1.2, 0, b);
    return foodFace(b, 0.85, 0, 0.62, 0.66); });
  g.scale.setScalar(s); return g; }
function makePumpkin() {
  const g = mkFood((b) => { B(5.2, 4.2, 4.6, G_('#ef6c00', { roughness: 0.6 }), 0, 2.2, 0, b);
    for (let i = 0; i < 5; i++) B(0.25, 4.1, 0.1, G_('#d35400'), -2 + i, 2.2, 2.31, b);
    B(0.6, 0.9, 0.6, G_('#5d4037'), 0, 4.7, 0, b);
    for (let i = 0; i < 7; i++) { const c = B(0.5, 1.0 + (i % 2) * 0.5, 0.5, G_('#ffd54f', { metalness: 0.5, emissive: '#b8860b', emissiveIntensity: 0.3 }), -1.5 + i * 0.5, 4.8 + (i % 2) * 0.25, 1.2, b); }
    return foodFace(b, 3.0, 0, 2.1, 2.36); });
  return g; }
function makePizza(s = 1) {
  const g = mkFood((b) => { const sl = new THREE.Mesh(new THREE.CylinderGeometry(1.8, 1.8, 0.25, 12, 1, false, -0.42, 0.84), G_('#ffca28')); sl.rotation.x = Math.PI / 2; sl.position.set(0, -0.3, 0); sl.rotation.z = Math.PI; b.add(sl);
    const crust = B(1.6, 0.35, 0.35, G_('#c8892e'), 0, 1.45, 0, b);
    for (const [x, y] of [[-0.3, 0.9], [0.35, 0.6], [0, 0.2]]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.06, 10), G_('#c62828')); p.rotation.x = Math.PI / 2; p.position.set(x, y, 0.15); b.add(p); }
    b.position.y = 0.4; return foodFace(b, 0.7, 0, 0.75, 0.16); });
  g.scale.setScalar(s); return g; }
function makeDonut(s = 1) {
  const g = mkFood((b) => { const d = new THREE.Mesh(new THREE.TorusGeometry(0.7, 0.35, 10, 20), G_('#d7a86e')); d.position.y = 1.05; b.add(d);
    const ic = new THREE.Mesh(new THREE.TorusGeometry(0.7, 0.3, 10, 20, Math.PI * 2), G_('#f48fb1')); ic.position.set(0, 1.05, 0.1); ic.scale.z = 0.6; b.add(ic);
    return foodFace(b, 0.6, 0, 1.05, 0.5); });
  g.scale.setScalar(s); return g; }
function makeCookieChar(s = 1) {
  const g = mkFood((b) => { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.8, 0.25, 16), cookieMat); c.rotation.x = Math.PI / 2; c.position.y = 0.85; b.add(c); return foodFace(b, 0.8, 0, 0.85, 0.14); });
  g.scale.setScalar(s); return g; }
function animFood(f, T, { hop = 0, expr = 'happy', wobble = 1, march = 0, roll = 0 } = {}) {
  const u = f.userData; u.body.position.y = (u.body.userData.baseY ?? (u.body.userData.baseY = u.body.position.y)) + Math.abs(Math.sin(T * 8 + f.id)) * hop + Math.abs(Math.sin(T * 10 + f.id)) * 0.15 * march;
  u.body.rotation.z = Math.sin(T * 3 + f.id) * 0.06 * wobble + Math.sin(T * 10 + f.id) * 0.12 * march; u.body.rotation.x = roll;
  const blink = ((T + f.id * 0.37) % 2.9) < 0.12 ? 1 : 0; u.face.userData.set(expr, blink);
}
const broc = makeBroccoli(1.0);
const brocs = [0, 1, 2, 3, 4].map(() => makeBroccoli(0.75));
const carrots = [0, 1, 2, 3, 4].map(() => makeCarrot(0.7));
const general = makeCarrot(1.0, true);
const tomatoes = [0, 1, 2, 3].map(() => makeTomato(0.9));
const king = makePumpkin();
const pizzas = [0, 1, 2].map(() => makePizza(1));
const donuts = [0, 1].map(() => makeDonut(1));
const cookieChar = makeCookieChar(1);
const FOOD = [broc, ...brocs, ...carrots, general, ...tomatoes, king, ...pizzas, ...donuts, cookieChar];
// props
const plate = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 0.9, 0.12, 24), M('#fafafa')); scene.add(plate);
const spatula = new THREE.Group(); scene.add(spatula); B(0.15, 2.2, 0.15, M('#5d4037'), 0, 1.1, 0, spatula); B(0.8, 0.9, 0.08, M('#b0bec5', { metalness: 0.8 }), 0, 2.6, 0, spatula);
const lid = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.0, 0.12, 20), M('#b0bec5', { metalness: 0.85, roughness: 0.25 })); scene.add(lid);
const chefHat = new THREE.Group(); bobo.userData.neck.add(chefHat); B(1.7, 0.4, 1.7, M('#ffffff'), 0, 1.8, 0, chefHat); B(1.9, 1.3, 1.9, M('#ffffff'), 0, 2.6, 0, chefHat); chefHat.visible = false;
const peas = []; for (let i = 0; i < 24; i++) { const p = new THREE.Mesh(new THREE.SphereGeometry(0.14, 8, 6), M(i % 3 ? '#7cb342' : '#ff8f00')); p.visible = false; scene.add(p); peas.push(p); }
const splats = []; for (let i = 0; i < 26; i++) { const s = B(0.8 + (i % 3) * 0.4, 0.04, 0.6 + (i % 2) * 0.5, M(['#c62828', '#f48fb1', '#7cb342', '#ffca28'][i % 4], { roughness: 0.4 })); s.castShadow = false; s.visible = false; splats.push(s); }
const bigPizza = new THREE.Group(); scene.add(bigPizza);
{ const base = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 2.2, 0.3, 32), M('#ffca28')); bigPizza.add(base); const crust = new THREE.Mesh(new THREE.TorusGeometry(2.2, 0.22, 8, 32), M('#c8892e')); crust.rotation.x = Math.PI / 2; crust.position.y = 0.15; bigPizza.add(crust);
  for (let i = 0; i < 9; i++) { const t = new THREE.Mesh(new THREE.SphereGeometry(0.28, 8, 6), M('#2e7d32', { roughness: 0.9 })); const a = i * 0.7, r = 0.5 + (i % 3) * 0.55; t.position.set(Math.cos(a) * r, 0.3, Math.sin(a) * r); bigPizza.add(t); } }
ALL.push(...FOOD, plate, spatula, lid, bigPizza);

function kitchenDay(o = {}) { env({ x: SK, z: -2, hemiI: 1.5, sunC: '#fff2d6', sunI: 1.8, bg: '#f3e3b5', ...o }); }
function kitchenNight(o = {}) { env({ x: SK, z: -2, hemiC: '#7f9cff', hemiI: 0.55, sunC: '#9fb4ff', sunI: 0.6, bg: '#070912', ...o }); }
function fridgeOpen(k, glow = 1) { fDoor.rotation.y = -1.6 * k; fridgeInside.material.emissiveIntensity = 0.8 * k * glow; fridgeLight.intensity = 45 * k * glow; }
const CT = 3.2; // counter top height
function onCounter(f, x, z = -8.4) { f.visible = true; f.position.set(SK + x, CT, z); }
function seatBoboTable(T, expr, o = {}) { bobo.visible = true; bobo.position.set(SK - 2, 0, 4.7); bobo.rotation.y = Math.PI; animateAvatar(bobo, T, { expr, ...o }); }
const tcam = (x = SK - 2, d = 8.5) => ({ p: V(x + 0.6, 4.4, 4.7 - d), l: V(x, 4.2, 4.7) });

const SHOTSF = {
  f_table(t, T, d, L) { kitchenDay(); show(broccoli); broccoli.position.set(SK - 2, 2.7, 2.7);
    const late = L.i > 15; seatBoboTable(T, late ? 'smug' : (L.fx === 'punch' ? 'scared' : 'smug'), { scare: !late && L.fx === 'punch' ? 1 : 0 }); if (late) proud(bobo);
    return { wide: rig(V(SK - 1, 5.5, -5.5), V(SK - 2, 3.4, 4), 38), close: rig(tcam().p, tcam().l, 32) }; },
  f_mom(t, T) { kitchenDay(); show(broccoli, mom); broccoli.position.set(SK - 2, 2.7, 2.7); seatBoboTable(T, 'sad');
    mom.position.set(SK - 5.5, 0, 2.5); mom.rotation.y = Math.PI / 2; animateAvatar(mom, T, { expr: 'happy' }); mom.userData.armR.rotation.x = -1.2;
    return { wide: rig(V(SK - 2, 5.5, -6), V(SK - 3.5, 3.6, 3), 40), close: rig(V(SK - 1.8, 5.5, 0.5), V(SK - 5.5, 5.4, 2.5), 32) }; },
  f_hide(t, T, d, L) { kitchenDay(); show(broccoli, reesha); broccoli.position.set(SK - 2, 2.7, 2.7); seatBoboTable(T, 'smug');
    bobo.userData.armR.rotation.x = 0.5; bobo.userData.armR.rotation.z = -0.4; reesha.position.set(SK + 1.9, 0, 4.4); reesha.rotation.y = -Math.PI / 2 - 0.4; reesha.userData.cap.visible = true; animateFox(reesha, T, { expr: L.fx === 'punch' ? 'angry' : 'shocked' });
    return { wide: rig(V(SK + 4, 3.6, 0.5), V(SK + 0.5, 2.4, 4.6), 40), close: rig(V(SK + 3.6, 2.3, 1.2), V(SK + 1.9, 1.4, 4.4), 34) }; },
  f_night(t, T, d) { kitchenNight(); show(bobo, reesha, flashlight); const k = t / d;
    bobo.position.set(SK - 6 + k * 3, 0, -1); bobo.rotation.y = Math.PI / 2; animateAvatar(bobo, T, { walk: 0.5, expr: 'smug' });
    reesha.position.set(SK - 8 + k * 3, 0, -0.3); reesha.rotation.y = Math.PI / 2; reesha.userData.cap.visible = true; animateFox(reesha, T, { walk: 0.6, expr: 'scared' });
    const hand = new THREE.Vector3(); bobo.userData.armR.children[1].getWorldPosition(hand); flashlight.position.copy(hand); flashlight.lookAt(SK + 7, 3, -8); flashBeam.position.copy(hand); flashBeam.target.position.set(SK + 6, 3, -8); flashBeam.intensity = 70;
    return { wide: rig(V(SK + 2, 4.5, 7), V(SK - 4, 3, -1), 42), close: rig(V(bobo.position.x + 5, 4.6, 2.5), V(bobo.position.x, 4.4, -1), 34) }; },
  f_fridge_glow(t, T) { kitchenNight(); fridgeOpen(ease((t - 0.2) / 0.8)); show(bobo); bobo.position.set(SK + 2.5, 0, -1.5); bobo.rotation.y = -0.9; animateAvatar(bobo, T, { expr: 'shocked', scare: 0.4 });
    return { wide: rig(V(SK - 1, 4.5, 6), V(SK + 6, 3.8, -7), 42), close: rig(V(SK + 4.5, 4.6, 1.5), V(SK + 7, 4, -6.2), 36) }; },
  f_broc_alive(t, T, d, L) { kitchenNight(); fridgeOpen(1); onCounter(broc, -0.5); const k = L.fx === 'punch' ? 1 : ease(t / d);
    broc.userData.body.rotation.x = -Math.PI / 2 * (1 - k); animFood(broc, T, { expr: k > 0.6 ? 'angry' : 'sleepy' });
    if (L.fx === 'punch') { broc.userData.body.rotation.z = Math.sin(T * 6) * 0.25; }
    return { wide: rig(V(SK + 0.5, 6, -1.5), V(SK - 0.5, 3.8, -8.4), 36), close: rig(V(SK - 0.2, 4.6, -4.5), V(SK - 0.5, 4.2, -8.4), 32) }; },
  f_broc_close(t, T, d, L) { const day = L.i >= 4 && L.i <= 6 && L.fx !== undefined ? false : false; (L.i < 30 && SHOTSF._night(L)) ? kitchenNight() : kitchenDay(); if (SHOTSF._night(L)) fridgeOpen(1);
    onCounter(broc, -0.5); animFood(broc, T, { expr: SHOTSF._night(L) ? 'angry' : 'sad', hop: 0.1 });
    return { wide: rig(V(SK + 0.3, 5, -2.5), V(SK - 0.5, 4.4, -8.4), 34), close: rig(V(SK - 0.3, 4.6, -5.2), V(SK - 0.5, 4.4, -8.4), 30) }; },
  f_standoff(t, T) { kitchenNight(); fridgeOpen(1); onCounter(broc, 0.6); animFood(broc, T, { expr: 'angry', hop: 0.12 }); show(reesha);
    reesha.position.set(SK - 1.2, CT, -8.2); reesha.rotation.y = Math.PI / 2; reesha.userData.cap.visible = true; animateFox(reesha, T, { expr: 'angry' });
    return { wide: rig(V(SK, 5, -2), V(SK - 0.2, 4, -8.3), 36), close: rig(V(SK - 0.2, 4.4, -4.8), V(SK - 0.2, 4.0, -8.3), 32) }; },
  f_army(t, T, d) { kitchenNight(); fridgeOpen(1); const k = t / d;
    [...carrots, ...tomatoes, ...brocs].forEach((f, i) => { onCounter(f, 4.5 - (i % 7) * 1.2 - k * 2, -8.9 + Math.floor(i / 7) * 0.9); f.rotation.y = -Math.PI / 2; animFood(f, T, { march: 1, expr: 'angry' }); });
    return { wide: rig(V(SK - 2, 6, -1), V(SK + 1, 3.8, -8.4), 42), close: rig(V(SK + 2.5, 4.4, -4.5), V(SK + 1.5, 4.0, -8.6), 34) }; },
  f_carrot_general(t, T, d, L) { kitchenNight(); fridgeOpen(1); onCounter(general, 0, -8.3); animFood(general, T, { expr: 'angry', hop: L.fx === 'shake' ? 0.4 : 0.05 });
    carrots.forEach((c, i) => { onCounter(c, -2.5 + i * 1.2, -9.1); animFood(c, T, { expr: 'angry' }); });
    return { wide: rig(V(SK + 0.5, 5.5, -1.5), V(SK, 4.5, -8.5), 36), close: rig(V(SK + 0.2, 5.4, -4.8), V(SK, 5.2, -8.3), 30) }; },
  f_bobo_scared(t, T, d, L) { kitchenNight(); fridgeOpen(1, 0.6); show(bobo); bobo.position.set(SK - 3.2, 0, -6); bobo.rotation.y = 0.4; animateAvatar(bobo, T, { expr: 'scared', scare: 1, jump: L.fx === 'punch' && t < 0.5 ? Math.sin(t / 0.5 * Math.PI) * 0.8 : 0 });
    return { wide: rig(V(SK - 1.5, 4.8, 3), V(SK - 3.2, 4.2, -6), 38), close: rig(V(SK - 2.4, 4.8, 0.5), V(SK - 3.2, 4.6, -6), 32) }; },
  f_tomato_roll(t, T, d, L) { kitchenNight(); fridgeOpen(1); kTable.visible = false; show(bobo); bobo.position.set(SK - 3, 0, 1); bobo.rotation.y = 0.8; animateAvatar(bobo, T, { expr: L.fx === 'punch' ? 'sad' : 'shocked' });
    tomatoes.forEach((tm, i) => { tm.visible = true; const k = (t / d + i * 0.15) % 1; tm.position.set(SK + 6 - k * 7, 0, -2 + i * 1.1); tm.userData.body.rotation.z = k * 12; tm.userData.face.userData.set('angry', 0); });
    if (L.fx === 'punch') { tomatoes[0].visible = false; splats[0].visible = true; splats[0].position.set(SK - 2.4, 0.03, 1.4); }
    return { wide: rig(V(SK + 1, 3, 9), V(SK, 1.2, -0.5), 40), close: rig(V(SK + 1, 1.6, 4.5), V(SK + 1.5, 0.8, -0.5), 34) }; },
  f_surrounded(t, T) { kitchenNight(); fridgeOpen(1); kTable.visible = false; show(bobo, reesha); bobo.position.set(SK, 0, -1); animateAvatar(bobo, T, { expr: 'scared', scare: 0.6 }); reesha.position.set(SK + 1.6, 0, -0.6); reesha.userData.cap.visible = true; animateFox(reesha, T, { expr: 'scared', scare: 1 });
    [...carrots, ...tomatoes, ...brocs].forEach((f, i, a) => { f.visible = true; const ang = i / a.length * Math.PI * 2; f.position.set(SK + 0.6 + Math.cos(ang) * 4.5, 0, -1 + Math.sin(ang) * 3.5); f.rotation.y = -ang - Math.PI / 2; animFood(f, T, { expr: 'angry', hop: 0.1 }); });
    return { wide: rig(V(SK + 0.6, 11, 9), V(SK + 0.6, 1, -1), 42), close: rig(V(SK + 1, 4.8, 6), V(SK + 0.6, 3.8, -1), 36) }; },
  f_reesha_eat(t, T) { kitchenNight({ hemiI: 0.75 }); fridgeOpen(1); kTable.visible = false; show(reesha); reesha.position.set(SK + 0.5, 0, 0); reesha.rotation.y = -0.2; reesha.userData.cap.visible = true; animateFox(reesha, T, { expr: 'laugh' });
    reesha.userData.neck.rotation.x = 0.2 + Math.sin(T * 12) * 0.2; const c = carrots[0]; c.visible = true; c.scale.setScalar(0.35); c.position.set(SK + 0.4, 1.2, 1.05); c.rotation.set(0, 0, Math.PI / 2); c.userData.face.userData.set('shocked', 0);
    return { wide: rig(V(SK + 1.8, 2.8, 8), V(SK + 0.5, 1.4, 0), 34), close: rig(V(SK + 1.2, 2.0, 5.5), V(SK + 0.5, 1.5, 0.2), 30) }; },
  f_bobo_hero(t, T, d, L) { kitchenNight({ hemiI: 0.8 }); fridgeOpen(1); show(bobo, spatula, lid, broccoli);
    broccoli.position.set(SK - 0.6, 2.7, 2.2);
    bobo.position.set(SK - 2, 2.65, 2); bobo.rotation.y = 0.25; animateAvatar(bobo, T, { expr: L.i > 6 && L.fx === 'punch' ? 'laugh' : 'angry' }); const u = bobo.userData; u.armR.rotation.x = -2.4; u.armL.rotation.x = -1.3;
    u.armR.attach(spatula); spatula.position.set(0, -2.1, 0.3); spatula.rotation.set(0, 0, 0);
    u.armL.attach(lid); lid.position.set(-0.3, -1.8, 0.6); lid.rotation.set(Math.PI / 2, 0, 0);
    return { wide: rig(V(SK - 0.5, 5.5, 13), V(SK - 1.5, 5, 2), 40), close: rig(V(SK - 1.2, 7.5, 9), V(SK - 2, 7.2, 2), 34) }; },
  f_freezer(t, T, d) { kitchenNight({ hemiC: '#bfe6ff' }); fridgeOpen(1, 0.4); zDoor.rotation.y = -1.6 * ease((t - 0.1) / 0.8);
    fog.forEach((f, i) => { f.visible = true; const ph = (T * 0.4 + i / fog.length) % 1; f.position.set(SK + 6.4 - ph * 4 + Math.sin(i) * 0.6, 6.2 - ph * 5.5, -5.8 + ph * 3 + Math.cos(i) * 0.5); f.scale.setScalar(0.6 + ph * 1.8); f.material.opacity = 0.55 * (1 - ph); });
    show(bobo); bobo.position.set(SK + 1, 0, 1); bobo.rotation.y = -0.6; animateAvatar(bobo, T, { expr: 'shocked', scare: 0.8 }); boboScarfMat.color.set(t > d * 0.5 ? '#cfefff' : '#d8262c');
    return { wide: rig(V(SK - 1, 5, 8), V(SK + 5, 4.5, -6), 42), close: rig(V(SK + 3.5, 6.5, 0), V(SK + 7, 6, -6.3), 36) }; },
  f_king(t, T, d, L) { const fin = L.i >= 3 && SHOTSF._ep(L) === 4; fin ? kitchenDay() : kitchenNight({ hemiI: 0.75 }); if (!fin) fridgeOpen(1, 0.5);
    king.visible = true; const enter = SHOTSF._ep(L) === 2 ? ease(t / d) : 1; king.position.set(SK + lerp(7, 3, enter), 0, -3.5); king.rotation.y = -0.35;
    animFood(king, T, { expr: fin ? 'cry' : (L.fx === 'shake' ? 'shocked' : 'angry'), hop: 0.05, wobble: 0.5 });
    if (L.fx === 'shake' && SHOTSF._ep(L) === 3) { king.userData.body.rotation.z = Math.sin(T * 8) * 0.3; king.position.x = SK + 3 + (t / d) * 3; }
    return { wide: rig(V(SK - 1.5, 5, 9), V(SK + 3, 3, -3.5), 42), close: rig(V(SK + 1.5, 3.4, 4.5), V(SK + 3, 2.6, -3.5), 36) }; },
  f_snacks(t, T, d) { kitchenNight({ hemiI: 0.8 }); show(bobo); cbDoor.rotation.y = 1.5 * ease(t / 0.6);
    kTable.visible = false; bobo.position.set(SK - 4.6, 0, 3.6); bobo.rotation.y = -Math.PI / 2 - 0.5; animateAvatar(bobo, T, { expr: 'laugh' }); bobo.userData.armR.rotation.x = -2.8;
    [...pizzas, ...donuts, cookieChar].forEach((f, i) => { f.visible = true; const k = ease((t - 0.3 - i * 0.12) / 0.8); f.position.set(SK - 9 + k * (3 + (i % 3)), Math.sin(k * Math.PI) * 2.5, -4.5 + (i - 2.5) * 1.1 + k * 2); f.rotation.y = Math.PI / 2 - 0.5; animFood(f, T, { expr: i === 5 ? 'shocked' : 'laugh', hop: 0.3 }); });
    return { wide: rig(V(SK - 1, 4.2, 4), V(SK - 7.5, 2.5, -3), 42), close: rig(V(SK - 5.2, 2.6, 3), V(SK - 7.5, 1.6, -3), 36) }; },
  f_battle(t, T) { kitchenNight({ hemiI: 0.85 }); fridgeOpen(1); kTable.visible = false; show(bobo, lid);
    [...pizzas, ...donuts].forEach((f, i) => { f.visible = true; f.position.set(SK - 5 + i * 0.9, Math.abs(Math.sin(T * 6 + i)) * 0.8, 1 + (i % 2) * 1.5); f.rotation.y = Math.PI / 2; animFood(f, T, { expr: 'angry', hop: 0.4 }); f.userData.body.rotation.z = Math.sin(T * 9 + i) * 0.4; });
    [general, ...carrots.slice(0, 3), ...tomatoes.slice(0, 2)].forEach((f, i) => { f.visible = true; f.position.set(SK + 3.5 + (i % 3) * 1.1, 0, -1 + Math.floor(i / 3) * 1.6); f.rotation.y = -Math.PI / 2; animFood(f, T, { expr: 'angry', hop: 0.3 }); });
    peas.forEach((p, i) => { p.visible = true; const ph = (T * 0.9 + i / peas.length) % 1; const dir = i % 2 ? 1 : -1; p.position.set(SK + dir * (3.5 - ph * 7), 1 + Math.sin(ph * Math.PI) * 3, -0.5 + (i % 5) * 0.6); });
    bobo.position.set(SK - 0.5, 0, 3.5); animateAvatar(bobo, T, { expr: 'shocked', jump: Math.abs(Math.sin(T * 5)) * 0.4 }); bobo.userData.armL.rotation.x = -1.4; bobo.userData.armL.attach(lid); lid.position.set(-0.3, -1.8, 0.6); lid.rotation.set(Math.PI / 2, 0, 0);
    return { wide: rig(V(SK, 6, 12), V(SK, 2, 0), 44), close: rig(V(SK + 0.5, 4.6, 9.5), V(SK - 0.5, 4, 3.5), 36) }; },
  f_mess(t, T, d, L) { kitchenDay({ bg: '#e8d8a8' }); show(bobo, reesha, cookieChar, broc, general);
    splats.forEach((s, i) => { s.visible = true; s.position.set(SK - 8 + (i * 1.7) % 16, 0.03, -7 + (i * 2.3) % 12); s.rotation.y = i; });
    bobo.position.set(SK - 1.5, 0, 1); animateAvatar(bobo, T, { expr: 'sad' }); bobo.userData.armR.rotation.x = SHOTSF._ep(L) === 4 ? -1.5 : 0;
    reesha.position.set(SK + 0.5, 0, 1.6); reesha.userData.cap.visible = true; animateFox(reesha, T, { expr: SHOTSF._ep(L) === 4 ? 'shocked' : 'sleepy' });
    cookieChar.position.set(SK + 2.2, 0, 1.8); animFood(cookieChar, T, { expr: L.i === 4 ? 'sleepy' : 'shocked' }); if (L.i === 4 && SHOTSF._ep(L) === 4) cookieChar.userData.body.rotation.x = -1.4;
    broc.position.set(SK - 3.5, 0, 0.5); animFood(broc, T, { expr: 'sad' }); general.position.set(SK + 4, 0, 0.5); animFood(general, T, { expr: 'shocked' });
    return { wide: rig(V(SK, 6.5, 12), V(SK, 2, 0), 44), close: rig(V(SK + 0.3, 3.8, 8), V(SK + 0.5, 2.5, 1.2), 34) }; },
  f_mom_door(t, T, d, L) { const on = SHOTSF._ep(L) === 4 || t > 0.25 || L.fx === 'punch'; on ? kitchenDay() : kitchenNight(); show(mom);
    mom.position.set(SK - 7, 0, -8.3); mom.rotation.y = 0.3; animateAvatar(mom, T, { expr: L.fx === 'punch' || SHOTSF._ep(L) === 4 ? 'angry' : 'shocked' }); mom.userData.armR.rotation.x = -1.6;
    return { wide: rig(V(SK - 3, 5, 3), V(SK - 7, 4.5, -8), 40), close: rig(V(SK - 5.5, 5.4, -1), V(SK - 7, 5.3, -8.3), 32) }; },
  f_cook(t, T, d, L) { kitchenDay(); show(bobo, pan, broc); chefHat.visible = true; bobo.position.set(SK + 1, 0, -6.6); bobo.rotation.y = Math.PI * 0.72; animateAvatar(bobo, T, { expr: 'laugh' });
    bobo.userData.armR.rotation.x = -1.3; pan.position.set(SK + 1.2, 3.6 + Math.abs(Math.sin(T * 6)) * 0.2, -8.2); pan.rotation.set(0, 0, 0);
    const jump = L.fx === 'punch' ? ease(t / d) : 0; broc.visible = true; broc.position.set(SK - 1 + jump * 2.2, CT + Math.sin(jump * Math.PI) * 2.5, -8.3); animFood(broc, T, { expr: 'laugh' }); broc.scale.setScalar(0.6);
    show(...pancakes); pancakes.forEach((p, i) => { p.position.set(SK + 1.2, 4.3 + i * 0.7 + Math.sin(T * 4 + i) * 0.3, -8.2); p.rotation.x = T * (2 + i); });
    return { wide: rig(V(SK + 3.5, 5.5, 1.5), V(SK + 0.5, 4, -7.5), 40), close: rig(V(SK + 4.2, 5.3, -2.5), V(SK + 1, 5.1, -6.8), 32) }; },
  f_pizza(t, T, d, L) { kitchenDay({ hemiI: 1.6 }); show(bigPizza, bobo, reesha, mom, king, general, broc, cookieChar, ...pizzas.slice(0, 1));
    bigPizza.position.set(SK - 2, 2.85, 2.2); bigPizza.rotation.y = T * 0.3; chefHat.visible = true;
    bobo.position.set(SK - 2, 0, 4.9); bobo.rotation.y = Math.PI; animateAvatar(bobo, T, { expr: 'laugh' }); proud(bobo);
    reesha.position.set(SK, 0, 4.5); reesha.rotation.y = Math.PI * 1.2; reesha.userData.cap.visible = true; animateFox(reesha, T, { expr: 'happy', jump: Math.abs(Math.sin(T * 7)) * 0.6 });
    mom.position.set(SK - 5.2, 0, 2.5); mom.rotation.y = Math.PI / 2; animateAvatar(mom, T, { expr: 'happy' });
    king.position.set(SK + 3.5, 0, -2.5); king.rotation.y = -0.6; animFood(king, T, { expr: 'laugh', hop: 0.15 });
    general.position.set(SK + 0.6, 2.65, 1.2); animFood(general, T, { expr: 'laugh', hop: 0.3 }); broc.position.set(SK - 3.6, 2.65, 1.4); broc.scale.setScalar(0.7); animFood(broc, T, { expr: 'laugh', hop: 0.3 });
    cookieChar.position.set(SK - 0.8, 2.65, 0.6); cookieChar.scale.setScalar(0.6); animFood(cookieChar, T, { expr: 'laugh', hop: 0.3 }); pizzas[0].position.set(SK - 4.5, 0, 4); animFood(pizzas[0], T, { expr: 'laugh', hop: 0.4 });
    sparkle(SK - 2, 2.2, T, 22, 3, 5);
    return { wide: rig(V(SK - 1.5, 7, -6.5), V(SK - 1, 2.5, 2.5), 44), close: rig(V(SK - 1.6, 5.2, -3), V(SK - 2, 3.3, 3), 34) }; },
  f_taste(t, T, d, L) { kitchenDay(); show(bobo, bigPizza); chefHat.visible = true; bigPizza.position.set(SK - 2, 2.85, 2.2);
    seatBoboTable(T, L.fx === 'punch' ? 'laugh' : 'shocked'); bobo.userData.armR.rotation.x = -2.0; bobo.userData.armR.rotation.z = 0.5;
    if (L.fx === 'punch') sparkle(SK - 2, 4.7, T, 18, 2, 6);
    return { wide: rig(V(SK - 1.2, 5.3, -4), V(SK - 2, 4, 4.7), 38), close: rig(tcam().p, tcam().l, 32) }; },
  f_cta(t, T, d, L) { return SHOTS4.d23(t, T, d, L); },
};
SHOTSF._ep = (L) => FOOD_EP;
SHOTSF._night = (L) => !(FOOD_EP === 4);
