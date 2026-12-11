// ===== JOHN & TANK: the new cat frames Tank (standalone Short). Living room + kitchen corner.
const RX = 600; const Rv = (x, y, z) => V(RX + x, y, z);
const LR = new THREE.Group(); scene.add(LR);
const wood = canvasTex(256, 256, (g) => { g.fillStyle = '#b07a4f'; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#a26f47' : '#bb8558'; g.fillRect(0, i * 32, 256, 30); } }, [8, 8]);
const fl = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), M('#ffffff', { map: wood, roughness: 0.7 })); fl.rotation.x = -Math.PI / 2; fl.position.set(RX, 0.01, 0); fl.receiveShadow = true; LR.add(fl);
const wallM = M('#f3e3c7', { roughness: 0.9 });
B(40, 14, 0.4, wallM, RX, 7, -10, LR); B(0.4, 14, 40, wallM, RX - 14, 7, 0, LR); B(0.4, 14, 40, wallM, RX + 14, 7, 0, LR);
const rug = new THREE.Mesh(new THREE.CircleGeometry(6, 40), M('#5c6bc0', { roughness: 0.95 })); rug.rotation.x = -Math.PI / 2; rug.position.set(RX + 1, 0.03, 0); LR.add(rug);
// window + curtains, picture frame
B(7, 5, 0.2, M('#9fd3ff', { emissive: '#bfe6ff', emissiveIntensity: 0.5 }), RX - 3, 8, -9.7, LR); B(7.6, 0.4, 0.4, M('#ffffff'), RX - 3, 10.7, -9.6, LR);
for (const cx of [-7.2, 1.2]) B(1.6, 6, 0.3, M('#e57373'), RX + cx, 7.6, -9.5, LR);
B(3.2, 2.4, 0.2, M('#ffd54f'), RX + 7, 8, -9.7, LR);
// sofa (faces +z)
const sofaM = M('#4db6ac', { roughness: 0.8 }), cushM = M('#80cbc4', { roughness: 0.8 });
const sofa = new THREE.Group(); sofa.position.set(RX, 0, -6.5); LR.add(sofa);
R(8, 1.4, 3.4, sofaM, 0, 0.9, 0, sofa, 0.3); R(3.7, 0.7, 3.0, cushM, -1.95, 1.85, 0.1, sofa, 0.3); R(3.7, 0.7, 3.0, cushM, 1.95, 1.85, 0.1, sofa, 0.3);
R(8, 3.0, 1.0, sofaM, 0, 2.6, -1.3, sofa, 0.35); for (const s of [-1, 1]) R(1.0, 2.2, 3.4, sofaM, s * 4.3, 1.8, 0, sofa, 0.35);
// side table + vase
const table = new THREE.Group(); table.position.set(RX + 7, 0, -5); LR.add(table); Cy(1.4, 1.4, 0.3, M('#8d6e63'), 0, 3, 0, table, 24); Cy(0.25, 0.25, 3, M('#6d4c41'), 0, 1.5, 0, table, 10);
const vaseM = M('#1e88e5', { roughness: 0.2 }); const vase = new THREE.Group(); scene.add(vase); Cy(0.55, 0.4, 1.4, vaseM, 0, 0.7, 0, vase, 20); Sp(0.6, vaseM, 0, 1.3, 0, vase, 16); Cy(0.3, 0.4, 0.6, vaseM, 0, 1.9, 0, vase, 16);
// kitchen counter + sandwich
const counter = new THREE.Group(); counter.position.set(RX - 9, 0, -6); LR.add(counter); B(8, 3.4, 3, M('#eceff1'), 0, 1.7, 0, counter); B(8.2, 0.3, 3.2, M('#37474f'), 0, 3.5, 0, counter);
const sandwich = new THREE.Group(); scene.add(sandwich); B(1.6, 0.25, 1.2, M('#f6d18a'), 0, 0, 0, sandwich); B(1.5, 0.15, 1.1, M('#8bc34a'), 0, 0.2, 0, sandwich); B(1.5, 0.15, 1.1, M('#e53935'), 0, 0.33, 0, sandwich); B(1.6, 0.25, 1.2, M('#f6d18a'), 0, 0.5, 0, sandwich);
// trap box + fish, bath tub
const boxM = M('#c8a165', { roughness: 0.9 }); const tbox = new THREE.Group(); scene.add(tbox);
B(3, 2.2, 0.15, boxM, 0, 1.1, 1.5, tbox); B(3, 2.2, 0.15, boxM, 0, 1.1, -1.5, tbox); B(0.15, 2.2, 3, boxM, 1.5, 1.1, 0, tbox); B(0.15, 2.2, 3, boxM, -1.5, 1.1, 0, tbox); B(3, 0.1, 3, M('#8d6e3f'), 0, 0.05, 0, tbox);
const flapA = new THREE.Group(); flapA.position.set(0, 2.2, 1.5); tbox.add(flapA); B(3, 0.1, 1.5, boxM, 0, 0, -0.75, flapA);
const flapB = new THREE.Group(); flapB.position.set(0, 2.2, -1.5); tbox.add(flapB); B(3, 0.1, 1.5, boxM, 0, 0, 0.75, flapB);
const fish = new THREE.Group(); scene.add(fish); { const b = Sp(0.7, M('#ff7043'), 0, 0, 0, fish, 16); b.scale.set(1.6, 0.8, 0.6); const tl = mesh(new THREE.ConeGeometry(0.5, 0.8, 4), M('#ff7043')); tl.rotation.z = Math.PI / 2; tl.position.x = -1.3; fish.add(tl); }
const tub = new THREE.Group(); scene.add(tub); R(7, 2.6, 4, M('#ffffff', { roughness: 0.2 }), 0, 1.3, 0, tub, 0.6); B(6.4, 0.1, 3.4, M('#b3e5fc', { roughness: 0.1 }), 0, 2.45, 0, tub);
for (let i = 0; i < 26; i++) Sp(0.35 + hash(i) * 0.4, M('#ffffff', { roughness: 0.3 }), (hash(i + 3) - 0.5) * 6, 2.6 + hash(i + 7) * 0.6, (hash(i + 9) - 0.5) * 3.2, tub, 10);
// shards / paper bits
const BITS = []; for (let i = 0; i < 60; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), vaseM); m.visible = false; scene.add(m); BITS.push(m); }
function bits(cx, cy, cz, tt, n, spread, size, mat, flat = false) { for (let i = 0; i < n && i < BITS.length; i++) { const m = BITS[i]; if (tt < 0) { m.visible = false; continue; } m.visible = true; m.material = mat;
  const a = hash(i + 1) * 6.283, out = (0.5 + hash(i + 3)) * spread, up = 1.5 + hash(i + 2) * 4;
  m.position.set(cx + Math.cos(a) * out * Math.min(1, tt * 3), Math.max(size * 0.3, cy + up * tt - 9.8 * tt * tt * (flat ? 0.25 : 1)), cz + Math.sin(a) * out * Math.min(1, tt * 3));
  m.rotation.set(tt * 5 + i, tt * 3, i); m.scale.set(size * (flat ? 1.4 : 1), flat ? 0.04 : size, size); } }
const crumbs = new THREE.Group(); scene.add(crumbs); for (let i = 0; i < 7; i++) B(0.22, 0.16, 0.22, M('#e0b062'), (hash(i) - 0.5) * 0.9, hash(i + 4) * 0.5, (hash(i + 8) - 0.5) * 0.5, crumbs);
// the cat (blocky orange tabby)
const catM = M('#ff9f43', { roughness: 0.6 }), catW = M('#fff3e0', { roughness: 0.6 }), blk = M('#111111');
const cat = new THREE.Group(); scene.add(cat); const cbody = new THREE.Group(); cat.add(cbody);
R(1.6, 1.1, 2.6, catM, 0, 1.5, 0, cbody, 0.25); R(1.2, 0.8, 0.2, catW, 0, 1.4, 1.3, cbody, 0.1);
const chead = new THREE.Group(); chead.position.set(0, 2.5, 1.3); cbody.add(chead); R(1.5, 1.3, 1.3, catM, 0, 0, 0, chead, 0.3); R(0.9, 0.5, 0.2, catW, 0, -0.3, 0.66, chead, 0.1);
for (const s of [-1, 1]) { const e = mesh(new THREE.ConeGeometry(0.32, 0.7, 4), catM); e.position.set(s * 0.45, 0.85, 0); chead.add(e);
  Sp(0.2, M('#c6ff00', { emissive: '#76ff03', emissiveIntensity: 0.4 }), s * 0.38, 0.15, 0.62, chead, 12); B(0.08, 0.28, 0.08, blk, s * 0.38, 0.15, 0.8, chead); }
const lids = []; for (const s of [-1, 1]) { const l = B(0.5, 0.22, 0.12, catM, s * 0.38, 0.32, 0.78, chead); lids.push(l); }
B(0.2, 0.14, 0.1, M('#f48fb1'), 0, -0.12, 0.72, chead);
const legs = []; for (const [x, z] of [[-0.55, 0.9], [0.55, 0.9], [-0.55, -0.9], [0.55, -0.9]]) { const g = new THREE.Group(); g.position.set(x, 1.1, z); cbody.add(g); R(0.45, 1.1, 0.45, catM, 0, -0.55, 0, g, 0.12); legs.push(g); }
const tail = new THREE.Group(); tail.position.set(0, 1.9, -1.3); cbody.add(tail); const tsegs = [];
{ let par = tail; for (let i = 0; i < 4; i++) { const g = new THREE.Group(); g.position.set(0, i ? 0.55 : 0, 0); par.add(g); Cy(0.16, 0.18, 0.6, catM, 0, 0.3, 0, g, 8); tsegs.push(g); par = g; } }
cat.scale.setScalar(0.9);
function animCat(T, o = {}) { const { smug = 0, walk = 0, sit = 0, jump = 0, look = 0 } = o; const sw = Math.sin(T * 9) * 0.5 * walk;
  legs[0].rotation.x = sw; legs[3].rotation.x = sw; legs[1].rotation.x = -sw; legs[2].rotation.x = -sw;
  tsegs.forEach((g, i) => { g.rotation.x = -0.5 + (i ? 0.25 : 0); g.rotation.z = Math.sin(T * 2.4 + i * 0.6) * 0.35; });
  lids.forEach(l => { l.position.y = smug ? 0.24 : ((T % 3.1) < 0.12 ? 0.15 : 0.45); l.scale.y = smug ? 1.6 : 1; });
  cbody.rotation.x = sit ? -0.45 : 0; cbody.position.y = jump; chead.rotation.set(sit ? 0.45 : 0, look, Math.sin(T * 1.3) * 0.08); }
// mom
const mom = makeRbx({ skin: '#f0c29a', shirt: '#ec407a', shirtStyle: 'tee', pants: '#5d4037', hair: '#6d4c41', hairStyle: 'bun', sleeves: 'long', face: { lashes: true } }); scene.add(mom);
function resetC() { LR.visible = true; [cat, mom, vase, sandwich, tbox, fish, tub, crumbs].forEach(o => { o.visible = false; o.position.set(0, 0, 0); o.rotation.set(0, 0, 0); });
  cbody.position.set(0, 0, 0); cbody.rotation.set(0, 0, 0); flapA.rotation.x = 0; flapB.rotation.x = 0; fish.scale.setScalar(1); cat.scale.setScalar(0.9); BITS.forEach(m => m.visible = false); }
const show = (o, x, y, z, ry = 0) => { o.visible = true; o.position.set(RX + x, y, z); o.rotation.set(0, ry, 0); };
const lrWide = () => rig(Rv(0, 6, 20), Rv(0, 3.2, -2), 46);
const TK = [4.0, 0.6], MO = [-3.2, 1.2];
const catFace = (x, y, z, d = 6, fov = 34) => rig(Rv(x + 0.4, y + 0.4, z + d), Rv(x, y, z), fov);
const tankFace = (x, z, fov = 32) => rig(Rv(x, 3.8, z + 12.8), Rv(x, 3.1, z), fov);

const SHOTSC = {
  c_hook(t, T) { jon.visible = false; show(cat, 0, 2.3, -6.3, 0); animCat(T, { smug: 1, sit: 1 }); at(tank, RX + TK[0], TK[1], -0.3); animTank(tank, T, { expr: 'shocked' });
    bits(RX + TK[0] - 1.5, 0.3, TK[1] + 2.5, 2, 14, 1.4, 0.35, vaseM);
    return { wide: rig(Rv(2.6, 4.8, 13.5), Rv(1.8, 3.0, -3), 46), close: catFace(0, 4.6, -5.1, 6.5, 34) }; },
  c_vase(t, T, d) { jon.visible = false; const c = t - d * 0.4; show(cat, 7, 3.1, -5.6, -0.6); animCat(T, { smug: c > 0 ? 1 : 0, look: c > 0 ? 0.5 : 0 }); legs[0].rotation.x = c > -0.3 && c < 0.2 ? -1.2 : legs[0].rotation.x;
    vase.visible = c < 0.35; const f = Math.max(0, c); vase.position.set(RX + 7.5 + f * 1.2, 3.15 + Math.max(0, 0) - 9.8 * f * f * 0.9, -4.3); vase.rotation.z = -f * 4;
    bits(RX + 8.4, 0.4, -3.6, c - 0.35, 22, 2.2, 0.35, vaseM); at(tank, RX + TK[0], TK[1], -0.3); animTank(tank, T, { expr: c > 0.35 ? 'shocked' : 'meh' });
    return { wide: rig(Rv(4, 5.4, 12), Rv(6.5, 3.2, -4.5), 42), close: rig(Rv(6.6, 4.6, 3.5), Rv(7.4, 3.6, -4.6), 40) }; },
  c_mom1(t, T) { jon.visible = false; at(mom, RX + MO[0], MO[1], 0.6); animRbx(mom, T, { expr: 'angry', point: 1, talk: 1 }); at(tank, RX + TK[0], TK[1], -0.5); animTank(tank, T, { expr: 'shocked' });
    bits(RX + TK[0] - 1.5, 0.3, TK[1] + 2.5, 2, 14, 1.4, 0.35, vaseM); show(cat, 0, 2.3, -6.3, 0.4); animCat(T, { smug: 1, sit: 1 });
    return { wide: lrWide(), close: rig(Rv(-2.0, 5.7, 8.6), Rv(-3.2, 5.2, 1.2), 36) }; },
  c_sandwich(t, T) { jon.visible = false; show(sandwich, -10, 3.8, -5.6); show(cat, -8.2, 3.6, -5.6, -1.4); animCat(T, { smug: 1 }); chead.rotation.x = 0.3 + Math.sin(T * 10) * 0.1;
    at(tank, RX - 3.0, 1.0, -0.6); animTank(tank, T, { expr: 'meh' }); crumbs.visible = true; crumbs.position.set(RX - 3.0 - 0.56 * 4.2, 2.9, 1.0 + 0.83 * 4.2);
    return { wide: rig(Rv(-1.5, 6.4, 15), Rv(-6.2, 3.6, -2.5), 46), close: rig(Rv(-7.4, 6.6, 3.4), Rv(-8.4, 5.4, -5.4), 40) }; },
  c_homework(t, T) { jon.visible = false; at(mom, RX + MO[0], MO[1], 0.6); animRbx(mom, T, { expr: 'happy' }); show(cat, MO[0] + 1.6, 0, MO[1] + 0.6, -1.2 + Math.sin(T * 2) * 0.3); animCat(T, { smug: 1, walk: 0.5 });
    bits(RX + 1.5, 0.3, 3, (t % 1.6) + 0.3, 30, 2.6, 0.5, M('#ffffff'), true); at(tank, RX + TK[0] + 1, TK[1] - 1, -0.6); animTank(tank, T, { expr: 'angry' });
    return { wide: lrWide(), close: rig(Rv(-1.0, 4.6, 11.5), Rv(-2.2, 3.5, 1.5), 40) }; },
  c_mom2(t, T) { jon.visible = false; at(mom, RX + MO[0], MO[1], 0.7); animRbx(mom, T, { expr: 'angry', point: 1, talk: 1 }); at(tank, RX + TK[0], TK[1], -0.5); animTank(tank, T, { expr: 'sad' });
    return { wide: rig(Rv(-2.0, 5.2, 8.4), Rv(-3.2, 4.8, 1.2), 36), close: rig(Rv(-2.0, 5.2, 8.4), Rv(-3.2, 4.8, 1.2), 36) }; },
  c_roast(t, T, d) { jon.visible = false; at(tank, RX + 1, 1, 0); animTank(tank, T, roastOpts(t, d));
    const k = t / Math.max(0.01, d); const r = k > 0.45 ? rig(Rv(5.5, 5.0, 13.5), Rv(1.2, 4.4, 1), 40) : rig(Rv(1, 5.2, 15.5), Rv(1, 4.4, 1), 40); return { wide: r, close: r }; },
  c_trap(t, T) { jon.visible = false; show(tbox, 2, 0, 2); flapA.rotation.x = 1.9; flapB.rotation.x = -1.9; show(fish, 2, 1.0, 2); fish.rotation.y = T; fish.scale.setScalar(0.95); at(tank, RX + 7.5, -1.5, -0.9); animTank(tank, T, { expr: 'smug' });
    return { wide: rig(Rv(3.2, 11.5, 10), Rv(2.6, 0.8, 1.2), 46), close: rig(Rv(2.2, 6.4, 5.8), Rv(2, 1.0, 2), 40) }; },
  c_jump(t, T, d) { jon.visible = false; show(tbox, 2, 0, 2); const k = clamp01(t / (d * 0.55)); const x = -4 + k * 6, y = Math.sin(k * Math.PI) * 4 + (k > 0.95 ? -1.5 : 0);
    show(cat, x, Math.max(0, y), 2, Math.PI / 2); animCat(T, { smug: 0 }); cat.visible = k < 0.98; const fc = clamp01((t - d * 0.6) / 0.3); flapA.rotation.x = 1.9 * (1 - fc); flapB.rotation.x = -1.9 * (1 - fc);
    at(tank, RX + 7.5, -1.5, -0.9); animTank(tank, T, { expr: fc > 0.5 ? 'laugh' : 'smug', laugh: fc > 0.5 ? 1 : 0 });
    const r = rig(Rv(2.5, 6.2, 17), Rv(2.5, 2.4, 0.5), 46); return { wide: r, close: r }; },
  c_saw(t, T) { jon.visible = false; show(tbox, 2, 0, 2); flapA.rotation.x = 1.9; flapB.rotation.x = -1.9; show(cat, 2, 0.4, 2, 0.2); animCat(T, { smug: 0 }); cbody.position.y = 1.3;
    at(mom, RX - 1.8, -0.5, 0.4); animRbx(mom, T, { expr: 'shocked' });
    return { wide: rig(Rv(1.4, 5.6, 15), Rv(0.6, 3.2, 1), 46), close: rig(Rv(-1.0, 5.4, 7.5), Rv(-1.8, 4.9, -0.5), 36) }; },
  c_purr(t, T) { jon.visible = false; at(mom, RX - 1, 2, 0.2); animRbx(mom, T, { expr: 'happy', talk: 1 }); mom.userData.armL.rotation.set(-1.3, 0, 0.4); mom.userData.armR.rotation.set(-1.3, 0, -0.4);
    show(cat, -1, 1.9, 3.0, 0); animCat(T, { smug: 1 }); cat.scale.setScalar(0.62);
    return { wide: rig(Rv(-0.4, 5.4, 13), Rv(-1, 3.6, 2.5), 42), close: rig(Rv(-0.6, 5.2, 10), Rv(-1, 4.0, 2.6), 38) }; },
  c_bath(t, T) { jon.visible = false; show(tub, 1, 0, 1); at(tank, RX + 1, 1, 0); animTank(tank, T, { expr: 'sad' }); tank.position.y = 0.4;
    const r = rig(Rv(1, 7.5, 19), Rv(1, 2.6, 2), 44); return { wide: r, close: r }; },
  c_end(t, T) { jon.visible = false; show(cat, 0, 2.3, -6.3, 0); animCat(T, { smug: 1, sit: 1 }); cat.scale.setScalar(0.9);
    return { wide: catFace(0, 4.6, -5.1, 8, 36), close: catFace(0, 4.6, -5.1, 6.5, 32) }; },
  c_jon(t, T) { at(jon, RX - 2.6, 2.2, 0.5); animJon(jon, T, { expr: 'angry', talk: 1, point: 1 }); at(mom, RX + MO[0] - 1.5, MO[1] - 1.5, 0.6); animRbx(mom, T, { expr: 'angry' }); at(tank, RX + TK[0], TK[1], -0.5); animTank(tank, T, { expr: 'happy' });
    return { wide: rig(Rv(0.6, 5.4, 15.5), Rv(0.6, 3.8, 1), 46), close: rig(Rv(-1.6, 5.3, 9.6), Rv(-2.6, 4.8, 2.2), 36) }; },
  c_night(t, T) { jon.visible = false; at(tank, RX + 1, 1, 0); animTank(tank, T, { expr: 'happyclosed' }); show(cat, 1, 3.15, 0.5, 0); animCat(T, { sit: 1 }); cat.scale.setScalar(0.6);
    const r = rig(Rv(1.6, 4.6, 14.5), Rv(1, 2.9, 1), 40); return { wide: r, close: r }; },
};
