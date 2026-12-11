// ===== JOHN & TANK: Cookie World ("everything John touches crumbles"), standalone Short. Ends in the school hallway (jt_world.js).
const KX = 200; const K = (x, y, z) => V(KX + x, y, z);
const KW = new THREE.Group(); scene.add(KW);
const cookieTex = (base = '#d9a066', rep = [1, 1], n = 40) => canvasTex(256, 256, (g) => { g.fillStyle = base; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 400; i++) { g.fillStyle = `rgba(120,70,20,${0.08 + hash(i) * 0.1})`; g.fillRect(hash(i + 1) * 256, hash(i + 2) * 256, 3, 3); }
  for (let i = 0; i < n; i++) { g.fillStyle = '#4e2a12'; g.beginPath(); g.ellipse(hash(i + 7) * 256, hash(i + 11) * 256, 7 + hash(i) * 6, 5 + hash(i + 3) * 5, hash(i + 5) * 3, 0, 7); g.fill(); } }, rep);
const KM = (o = {}) => M('#ffffff', { map: cookieTex(o.base, o.rep, o.n), roughness: 0.85 });
const chipM = M('#4e2a12', { roughness: 0.5 }), icingM = M('#fff8f0', { roughness: 0.4 }), milkM = M('#f7fbff', { roughness: 0.15, metalness: 0.05 });
// ground + milk river
const kg = new THREE.Mesh(new THREE.PlaneGeometry(320, 320), KM({ base: '#e0ac70', rep: [30, 30], n: 14 })); kg.rotation.x = -Math.PI / 2; kg.position.set(KX, 0, 0); kg.receiveShadow = true; KW.add(kg);
const RIVX = 18; const milk = new THREE.Mesh(new THREE.PlaneGeometry(10, 300), milkM); milk.rotation.x = -Math.PI / 2; milk.position.set(KX + RIVX, 0.05, 0); KW.add(milk);
const cookieDisc = (r, h, parent, x, y, z, rot = [0, 0, 0]) => { const m = mesh(new THREE.CylinderGeometry(r, r, h, 40), [KM({ base: '#c98a4b', n: 0 }), KM(), KM()]); m.position.set(x, y, z); m.rotation.set(...rot); m.castShadow = true; parent.add(m); return m; };
// cookie trees (trunk = wafer stick, crown = stacked cookies)
function ktree(x, z, s = 1) { const g = new THREE.Group(); g.position.set(KX + x, 0, z); g.scale.setScalar(s); KW.add(g);
  Cy(0.45, 0.6, 5, M('#b8763a'), 0, 2.5, 0, g, 10); cookieDisc(2.6, 0.7, g, 0, 5.4, 0); cookieDisc(2.1, 0.7, g, 0, 6.2, 0.1, [0.1, 0, 0]); cookieDisc(1.5, 0.7, g, 0, 7.0, -0.1, [-0.1, 0, 0.1]); return g; }
for (let i = 0; i < 22; i++) { const x = -40 + hash(i + 3) * 52, z = -50 + hash(i + 8) * 60; if (x > -16 && x < 26 && z > -16) continue; ktree(x, z, 0.8 + hash(i) * 0.6); }
const touchTree = ktree(-3.6, -2, 1.0);
// cookie houses (cookie walls, icing roof, chip windows)
function khouse(x, z, ry = 0) { const g = new THREE.Group(); g.position.set(KX + x, 0, z); g.rotation.y = ry; KW.add(g); B(8, 6, 7, KM({ rep: [2, 1] }), 0, 3, 0, g);
  const roof = mesh(new THREE.ConeGeometry(6.4, 4.5, 4), icingM); roof.position.y = 8.2; roof.rotation.y = Math.PI / 4; g.add(roof); R(1.8, 3, 0.3, chipM, 0, 1.5, 3.55, g, 0.2);
  for (const wx of [-2.6, 2.6]) R(1.4, 1.4, 0.3, M('#ffe9a8', { emissive: '#ffcc66', emissiveIntensity: 0.4 }), wx, 4, 3.55, g, 0.2); return g; }
[[-16, -20, 0.3], [-4, -24, 0], [10, -22, -0.2], [-26, -12, 0.6], [-30, -30, 0.2]].forEach(([x, z, r]) => khouse(x, z, r));
// bench, bridge, mountain
const bench = new THREE.Group(); bench.position.set(KX + 6, 0, 4); KW.add(bench); B(4.2, 0.5, 1.6, KM({ rep: [2, 1] }), 0, 1.6, 0, bench); for (const bx of [-1.7, 1.7]) B(0.5, 1.4, 1.4, KM(), bx, 0.7, 0, bench);
const bridge = new THREE.Group(); bridge.position.set(KX + RIVX, 0, 0); KW.add(bridge); B(13, 0.7, 4.2, KM({ rep: [4, 1] }), 0, 0.6, 0, bridge);
for (const sz of [-2, 2]) { B(13, 0.4, 0.4, KM({ rep: [4, 1] }), 0, 2.4, sz, bridge); for (let i = -2; i <= 2; i++) B(0.4, 1.8, 0.4, KM(), i * 3, 1.5, sz, bridge); }
const mountain = mesh(new THREE.ConeGeometry(30, 42, 40), KM({ base: '#c98a4b', rep: [6, 4], n: 60 })); mountain.position.set(KX - 14, 21, -80); KW.add(mountain);
const cap = mesh(new THREE.ConeGeometry(9, 9, 40), icingM); cap.position.set(KX - 14, 37.6, -80); KW.add(cap);
// gingerbread mayor
const mayor = makeRbx({ skin: '#b5651d', shirt: '#b5651d', shirtStyle: 'tee', pants: '#b5651d', shoes: '#8d4a1d', hair: '#b5651d', hairStyle: 'cap', hatColor: '#212121', face: { mustache: true } }); scene.add(mayor);
const mArm = new THREE.Group(); scene.add(mArm); { const a = rbox(0.98, 2.0, 0.98, M('#b5651d'), 0.02); a.position.y = -1.0; mArm.add(a); }
const teach = makeRbx({ shirt: '#f5f5f5', shirtStyle: 'suit', pants: '#455a64', hair: '#bdbdbd', hairStyle: 'curly', sleeves: 'long', face: { glasses: true, mustache: true } }); scene.add(teach);
const paper = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 1.8), M('#ffffff', { side: THREE.DoubleSide })); scene.add(paper);
const hwCookie = cookieDisc(0.9, 0.25, scene, 0, 0, 0, [Math.PI / 2, 0, 0]);
// crumbs: a pool of little cookie cubes that burst out and fall
const CRUMBS = []; const crumbG = new THREE.BoxGeometry(1, 1, 1); const crumbMs = [M('#d9a066'), M('#c98a4b'), M('#4e2a12'), M('#e0ac70')];
for (let i = 0; i < 140; i++) { const m = new THREE.Mesh(crumbG, crumbMs[i % 4]); m.castShadow = true; m.visible = false; scene.add(m); CRUMBS.push(m); }
let crumbUsed = 0;
function crumbs(cx, cy, cz, tt, n = 40, spread = 2.2, size = 0.35, mat = null) {   // tt = seconds since the crumble
  for (let i = 0; i < n && crumbUsed < CRUMBS.length; i++) { const m = CRUMBS[crumbUsed++]; if (tt < 0) continue; m.visible = true;
    const a = hash(i + 1) * 6.283, up = 2 + hash(i + 2) * 5, out = (0.6 + hash(i + 3)) * spread;
    const yy = Math.max(size * 0.5, cy + (hash(i + 4) - 0.3) * spread * 0.8 + up * tt - 9.8 * tt * tt);
    m.position.set(cx + Math.cos(a) * out * Math.min(1, tt * 3), yy, cz + Math.sin(a) * out * Math.min(1, tt * 3));
    m.rotation.set(tt * (3 + hash(i) * 6), tt * 4, 0); m.scale.setScalar(size * (0.6 + hash(i + 5) * 0.8)); if (mat) m.material = mat; else m.material = crumbMs[i % 4]; } }
function resetC() { KW.visible = true; [touchTree, bench, bridge].forEach(o => { o.visible = true; o.scale.setScalar(1); }); touchTree.scale.setScalar(1);
  mountain.visible = true; mountain.scale.set(1, 1, 1); mountain.position.y = 21; cap.visible = true; cap.position.y = 37.6;
  [mayor, teach].forEach(c => { c.visible = false; c.position.set(0, 0, 0); c.rotation.set(0, 0, 0); }); mayor.userData.armR.visible = true; mArm.visible = false; paper.visible = false; hwCookie.visible = false;
  CRUMBS.forEach(m => { m.visible = false; }); crumbUsed = 0; }
const kWide = (x, z, d = 13, h = 5.2, ly = 3.8, fov = 44) => rig(K(x + 0.5, h, z + d), K(x, ly, z), fov);

const SHOTSK = {
  // 1 HOOK: rule in one picture
  k_hook(t, T, d) { const c = t - d * 0.62; at(jon, KX - 1.2, -0.2, -0.6); animJon(jon, T, { expr: c > 0 ? 'shocked' : 'happy', point: 1 }); at(tank, KX + 3.4, 3, -0.4); animTank(tank, T, { expr: 'meh' });
    touchTree.visible = c < 0; crumbs(KX - 3.6, 5.5, -2, c, 70, 3.2, 0.45);
    return { wide: kWide(-1, 0, 17, 6, 4.4, 48), close: rig(K(0.6, 5.2, 9), K(-1.8, 4.8, -0.8), 40) }; },
  k_poke(t, T) { at(jon, KX - 1.2, -0.2, -0.4); animJon(jon, T, { expr: 'shocked' }); touchTree.visible = false; crumbs(KX - 3.6, 5.5, -2, 1.5 + t, 70, 3.2, 0.45);
    return { wide: rig(K(-0.4, 5.2, 8.5), K(-1.6, 4.6, -0.2), 38), close: rig(K(-0.6, 5.0, 6.8), K(-1.4, 4.8, -0.2), 34) }; },
  // 3 ESCALATION
  k_bench(t, T, d) { const c = t - d * 0.6; bench.visible = c < 0; at(jon, KX + 6, 4.2, 0.3); animJon(jon, T, { expr: c > 0 ? 'shocked' : 'smug', sit: 1 }); jon.position.y = c > 0 ? Math.max(-1.4, 0 - c * 8) : 0;
    crumbs(KX + 6, 1.4, 4, c, 50, 2.4, 0.4); at(tank, KX + 1.5, 7.5, 0.4); animTank(tank, T, { expr: c > 0 ? 'laugh' : 'meh', laugh: c > 0 ? 1 : 0 });
    return { wide: kWide(5, 5, 14, 5, 3.2, 44), close: rig(K(6.6, 4.4, 11.5), K(6, 3.0, 4.2), 38) }; },
  k_mayor(t, T) { at(mayor, KX + 1.6, -5, -0.8); animRbx(mayor, T, { expr: 'happy', talk: 1 }); mayor.userData.armR.rotation.set(-1.2, 0, 0);
    at(jon, KX - 1.4, -4, 0.9); animJon(jon, T, { expr: 'happy', point: 1 }); at(tank, KX + 6, -2, -0.7); animTank(tank, T, { expr: 'meh' });
    return { wide: kWide(0, -4.5, 13, 5.2, 4.2, 44), close: rig(K(1.6, 5.2, 4.2), K(0.6, 4.6, -4.6), 40) }; },
  k_arm(t, T) { at(mayor, KX + 1.6, -5, -0.8); animRbx(mayor, T, { expr: 'shocked' }); mayor.userData.armR.visible = false;
    mArm.visible = true; const f = Math.min(1, t / 0.45); mArm.position.set(KX + 0.6, 3.9 - f * 3.4, -4.2); mArm.rotation.set(0, 0, f * 1.57); crumbs(KX + 0.6, 3.8, -4.4, t, 30, 1.2, 0.25);
    at(jon, KX - 1.4, -4, 0.9); animJon(jon, T, { expr: 'shocked' });
    return { wide: rig(K(2.2, 5.0, 6.5), K(0.8, 3.6, -4.6), 44), close: rig(K(2.0, 5.2, 5.0), K(1.2, 4.6, -5), 38) }; },
  k_armyell(t, T) { at(mayor, KX + 1.6, -5, -0.8); animRbx(mayor, T, { expr: 'angry', talk: 1 }); mayor.userData.armR.visible = false; mArm.visible = true; mArm.position.set(KX + 0.6, 0.5, -4.2); mArm.rotation.set(0, 0, 1.57);
    return { wide: rig(K(3.2, 5.4, 4.8), K(1.6, 4.9, -5), 36), close: rig(K(3.2, 5.4, 4.8), K(1.6, 4.9, -5), 36) }; },
  k_bridge(t, T) { const x = RIVX - 8 + t * 4.5; at(jon, KX + x, -0.6, Math.PI / 2); animJon(jon, T, { expr: 'scared', run: 1 }); at(tank, KX + x - 4, -3.6, Math.PI / 2); animTank(tank, T, { expr: 'scared', run: 1 });
    return { wide: rig(K(RIVX - 2, 6, 16), K(RIVX - 2, 3, 0), 48), close: rig(K(x + 5, 5, 6), K(x, 4.4, -0.6), 40) }; },
  k_rail(t, T, d) { const c = t - d * 0.45; at(jon, KX + RIVX, -1.2, 0.2); animJon(jon, T, { expr: c > 0 ? 'shocked' : 'happy', point: 1 }); jon.position.y = c > 0 ? Math.max(-4, -c * 10) + 0.95 : 0.95;
    bridge.visible = c < 0; crumbs(KX + RIVX, 1.2, 0, c, 90, 5, 0.5); at(tank, KX + RIVX - 8.5, 0.6, 0.6); animTank(tank, T, { expr: 'shocked' });
    return { wide: rig(K(RIVX - 1, 5.5, 16), K(RIVX - 1, 2.6, 0), 48), close: rig(K(RIVX - 1, 5, 12), K(RIVX - 0.6, 3.2, -0.6), 42) }; },
  k_splash(t, T) { bridge.visible = false; at(jon, KX + RIVX, 0, 0.3); jon.position.y = -3.4; animJon(jon, T, { expr: 'sad', talk: 1 }); crumbs(KX + RIVX, 0.2, 0.4, t * 0.6, 26, 1.6, 0.35, milkM);
    at(tank, KX + RIVX - 8.5, 0.6, 0.6); animTank(tank, T, { expr: 'meh' });
    return { wide: rig(K(RIVX - 3, 4, 13), K(RIVX - 1.5, 1.6, 0), 46), close: rig(K(RIVX + 0.6, 2.8, 7.5), K(RIVX, 2.2, 0.2), 36) }; },
  // 4 ROAST
  k_roast(t, T, d) { jon.visible = false; at(tank, KX + 2, 2, 0); animTank(tank, T, roastOpts(t, d)); const k = t / Math.max(0.01, d);
    const r = k > 0.45 ? rig(K(6.5, 5.0, 15.5), K(2.2, 4.4, 2), 40) : rig(K(2, 5.2, 16.5), K(2, 4.4, 2), 40); return { wide: r, close: r }; },
  // 5 SET-PIECE
  k_sneeze(t, T, d) { const s = t > d * 0.55; at(jon, KX - 4, 6, Math.PI - 0.2); animJon(jon, T, { expr: s ? 'shocked' : 'happyclosed', talk: s ? 0 : 1 }); jon.userData.body.rotation.x = s && t < d * 0.55 + 0.35 ? 0.45 : 0;
    at(tank, KX + 1, 7, Math.PI - 0.3); animTank(tank, T, { expr: s ? 'shocked' : 'meh' });
    return { wide: rig(K(-1, 4.5, 20), K(-10, 14, -60), 52), close: rig(K(-6.5, 5.4, 1.4), K(-4, 4.9, 6), 40) }; },
  k_avalanche(t, T, d) { const k = clamp01(t / d); mountain.scale.set(1, 1 - k * 0.8, 1); mountain.position.y = 21 * (1 - k * 0.8); cap.position.y = 37.6 * (1 - k * 0.8) - k * 4; cap.visible = k < 0.7;
    crumbs(KX - 14, 26 - k * 16, -80 + k * 46, t * 0.9, 120, 26, 2.6);
    at(jon, KX - 2, 14 - k * 4 + 6, 0); animJon(jon, T, { expr: 'scared', run: 1 }); at(tank, KX + 3, 15 - k * 4 + 6, 0); animTank(tank, T, { expr: 'scared', run: 1 });
    return { wide: rig(K(4, 3, 40), K(-4, 10, -30), 54), close: rig(K(1, 4.6, 30), K(0, 5, 16), 46) }; },
  // 6 TWIST
  k_eat(t, T) { jon.visible = false; at(tank, KX + 2, 2, 0); animTank(tank, T, { expr: 'happy', talk: 1 }); crumbs(KX + 2, 3.2, 4.4, (t % 0.7), 18, 1.4, 0.28);
    return { wide: rig(K(2, 3.8, 14.8), K(2, 3.1, 2), 34), close: rig(K(2, 3.8, 13.6), K(2, 3.0, 2), 30) }; },
  k_home(t, T) { KW.visible = false; at(jon, -1.4, 2, 0.3); animJon(jon, T, { expr: 'meh' }); at(tank, 3.2, 1.6, -0.4); animTank(tank, T, { expr: 'smug' });
    const r = rig(V(0.8, 5.0, 16), V(0.8, 3.8, 1), 44); return { wide: r, close: r }; },
  k_hw(t, T) { KW.visible = false; tank.visible = false; at(jon, -1.6, 0, 0.5); animJon(jon, T, { expr: 'smug', point: 1, talk: 0 }); at(teach, 1.7, -0.6, -0.6); animRbx(teach, T, { expr: 'meh' });
    paper.visible = true; paper.position.set(0.1, 4.9, -0.2); paper.rotation.set(-0.2, -0.3, 0);
    return { wide: rig(V(0.2, 5.0, 13), V(0.2, 4.0, -0.5), 44), close: rig(V(0.3, 5.6, 8), V(0.1, 4.7, -0.3), 40) }; },
  k_hwcookie(t, T, d) { KW.visible = false; tank.visible = false; const c = t - d * 0.35; at(jon, -1.6, 0, 0.5); animJon(jon, T, { expr: c > 0 ? 'shocked' : 'smug', point: 1 }); at(teach, 1.7, -0.6, -0.6); animRbx(teach, T, { expr: c > 0 ? 'shocked' : 'meh' });
    paper.visible = c < 0; paper.position.set(0.1, 4.9, -0.2); paper.rotation.set(-0.2, -0.3, 0); hwCookie.visible = c >= 0; hwCookie.position.set(0.1, 4.9, -0.2); crumbs(0.1, 4.9, -0.2, c, 24, 1.0, 0.18);
    return { wide: rig(V(0.3, 5.6, 8), V(0.1, 4.7, -0.3), 40), close: rig(V(0.3, 5.8, 6), V(0.1, 4.9, -0.2), 38) }; },
  k_excuse(t, T, d) { KW.visible = false; at(jon, -1.6, 0, 0.5); animJon(jon, T, { expr: 'happy', talk: 1 }); at(teach, 1.7, -0.6, -0.6); animRbx(teach, T, { expr: 'meh' });
    const e = t > d * 0.6; hwCookie.visible = !e; hwCookie.position.set(0.1, 4.9, -0.2); at(tank, 0.2, 4.6, 0.2); animTank(tank, T, { expr: e ? 'happy' : 'smug', talk: e ? 1 : 0 }); if (e) crumbs(0.2, 3.0, 7.4, t - d * 0.6, 16, 1.0, 0.22);
    return { wide: rig(V(0.4, 5.4, 18), V(0.2, 3.8, 1.2), 44), close: rig(V(0.4, 5.4, 18), V(0.2, 3.8, 1.2), 44) }; },
  k_true(t, T) { KW.visible = false; jon.visible = false; at(tank, 0.4, 2, 0); animTank(tank, T, { expr: 'smug', talk: 1 });
    return { wide: rig(V(0.4, 3.8, 14.8), V(0.4, 3.1, 2), 34), close: rig(V(0.4, 3.8, 13.6), V(0.4, 3.1, 2), 30) }; },
};
