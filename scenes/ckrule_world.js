// ===== JOHN & TANK: "Mom said ONE cookie. John heard FIFTY!" — reuses the sink_world plaza (x = 700), street stays level (skH = 0).
// New-style test Short (viral-spec / new-style-v1): ~1 s shots, numbers on screen, a sign gag, loop ending.
const ckT = canvasTex(64, 64, (g) => { g.fillStyle = '#c98a45'; g.fillRect(0, 0, 64, 64); for (let i = 0; i < 9; i++) { g.fillStyle = '#4a2a14'; g.beginPath(); g.arc(8 + hash(i) * 48, 8 + hash(i + 40) * 48, 4 + hash(i + 7) * 2, 0, 6.3); g.fill(); } });
const ckMat = M('#ffffff', { map: ckT, roughness: 0.8 });
const ckSide = M('#b9763a', { roughness: 0.9 });
function ckCookie(parent) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.14, 20), [ckSide, ckMat, ckMat]); c.castShadow = true; (parent || scene).add(c); c.visible = false; return c; }
const ckC = Array.from({ length: 60 }, () => ckCookie());
// jar (glass) with a few cookies inside, sits on the table
const ckJar = new THREE.Group(); scene.add(ckJar);
{ Cy(1.0, 1.0, 2.0, M('#d9f1ff', { transparent: true, opacity: 0.32, roughness: 0.05, depthWrite: false }), 0, 1.0, 0, ckJar, 20); Cy(1.05, 1.05, 0.25, M('#d32f2f'), 0, 2.15, 0, ckJar, 20);
  for (let i = 0; i < 6; i++) { const c = ckCookie(ckJar); c.visible = true; c.position.set(Math.sin(i * 2.3) * 0.25, 0.2 + i * 0.28, Math.cos(i * 2.3) * 0.25); c.rotation.set(0.3 * Math.sin(i), i, 0.25 * Math.cos(i)); c.scale.setScalar(1.35); } }
// number / sign sprites
const ckSignONE = textSprite('ONE!', { w: 3.2, color: '#c62828', bg: '#fff59d' });
const ckN = {}; for (const n of ['1', '5', '20', '50']) ckN[n] = textSprite(n, { w: n.length > 1 ? 3.6 : 2.6, color: '#ffe14d', bg: null, font: 'bold 190px DejaVu Sans, sans-serif', stroke: '#c62828' });
const ckPileSign = textSprite('1 PILE', { w: 3.6, color: '#1b5e20', bg: '#fff59d' });
const ckMouthCookie = ckCookie(); ckMouthCookie.scale.setScalar(1.5);
const CKPROPS = [ckJar, ckSignONE, ckPileSign, ...Object.values(ckN), ...ckC, ckMouthCookie];
function resetR() { CKPROPS.forEach(o => { o.visible = false; }); if (ckMouthCookie.parent !== scene) scene.add(ckMouthCookie); }
const ckPut = (o, x, y, z) => { o.visible = true; o.position.set(SKX + x, y, SKZ + z); return o; };
const MMp = [-4.0, 0.6], JKc = [0.8, 1.6], TKc = [5.2, 1.0], TBL = [1.2, -2.8];
function ckStage(T, mo, jo, to, o = {}) {
  skTable.position.set(SKX + TBL[0], 0, SKZ + TBL[1]); skTable.visible = true;
  ckPut(ckJar, -1.4, 0, -1.2); ckJar.scale.setScalar(2.1); skTable.visible = false;
  mom.visible = true; mom.position.set(SKX + MMp[0], 0, SKZ + MMp[1]); mom.rotation.set(0, 0.35, 0); animRbx(mom, T, mo);
  skPut(jon, JKc[0], JKc[1], o.jry || 0); animJon(jon, T, jo);
  skPut(tank, TKc[0], TKc[1], -0.3); animTank(tank, T, to);
}
const ckWide = (z = 25) => rig(SKP(0.8, 6.2, z), SKP(0.6, 3.2, 0), 46);
const ckMomFace = (fov = 34) => rig(SKP(MMp[0] + 0.7, 5.0, MMp[1] + 9.4), SKP(MMp[0], 4.7, MMp[1]), fov);
const ckJonFace = (fov = 36) => rig(SKP(JKc[0] + 0.5, 5.0, JKc[1] + 9.2), SKP(JKc[0], 4.5, JKc[1]), fov);
const ckTankFace = (fov = 32) => rig(SKP(TKc[0], 3.9, TKc[1] + 12.6), SKP(TKc[0], 3.1, TKc[1]), fov);

function ckPile(n, cx, cz, s = 1) { let k = 0; for (let layer = 0; layer < 6 && k < n; layer++) { const cnt = Math.max(1, 9 - layer * 2 - (layer > 3 ? 1 : 0)); const r = (0.95 - layer * 0.16) * s * 1.7;
  for (let i = 0; i < cnt && k < n; i++, k++) { const c = ckC[k]; c.visible = true; const a = i / cnt * 6.283 + layer; c.position.set(SKX + cx + Math.cos(a) * r, 0.1 + layer * 0.17 * s + 0.12, SKZ + cz + Math.sin(a) * r); c.scale.setScalar(s * 1.25); c.rotation.set(0.25 * Math.sin(k * 3), k, 0.25 * Math.cos(k * 2)); } } }
function ckHand(n, side = 1) { for (let i = 0; i < n; i++) { const c = ckC[i]; c.visible = true; c.scale.setScalar(1.3); c.position.set(SKX + JKc[0] + 1.4 * side, 3.0 + i * 0.22, SKZ + JKc[1] + 1.2); c.rotation.set(0.1 * i, i * 0.5, 0.15); } }
const ckSign = (n, x, y, z, t, t0 = 0, s = 1) => { const sp = ckN[n]; const k = pop(t, t0); sp.visible = t >= t0; sp.scale.set((n.length > 1 ? 3.6 : 2.6) * s * k * 1.7, (n.length > 1 ? 1.8 : 1.3) * s * k * 1.7, 1); sp.position.set(SKX + x, y, SKZ + z); };

const SHOTSCK = {
  ck_hook(t, T) { ckStage(T, { expr: 'angry', talk: 1, point: 1 }, { expr: 'happy' }, { expr: 'meh' });
    ckSignONE.visible = true; ckSignONE.position.set(SKX + MMp[0] + 1.2, 7.6, SKZ + MMp[1] + 1.0);
    return { wide: ckWide(), close: ckMomFace(34) }; },
  ck_hear(t, T) { ckStage(T, { expr: 'happy' }, { expr: 'shocked', talk: 0 }, { expr: 'meh' }); ckSign('50', JKc[0] + 0.2, 8.2, JKc[1] + 0.5, t, 0.1);
    return { wide: ckWide(), close: ckJonFace(34) }; },
  ck_mom(t, T) { ckStage(T, { expr: 'happy', talk: 1 }, { expr: 'happy' }, { expr: 'meh' });
    return { wide: ckWide(), close: ckMomFace(32) }; },
  ck_one(t, T) { ckStage(T, { expr: 'happy' }, { expr: 'smug', talk: 1 }, { expr: 'meh' }); ckHand(1); ckSign('1', JKc[0] + 0.2, 8.0, JKc[1] + 0.5, t, 0.05);
    return { wide: ckWide(), close: ckJonFace(34) }; },
  ck_five(t, T) { ckStage(T, { expr: 'happy' }, { expr: 'happy', carry: 0.9 }, { expr: 'shocked' }); ckHand(5); ckSign('5', JKc[0] + 0.2, 8.0, JKc[1] + 0.5, t, 0.05);
    return { wide: ckWide(), close: ckJonFace(36) }; },
  ck_turn(t, T) { ckStage(T, { expr: 'shocked', talk: 1 }, { expr: 'scared', scare: 0.6 }, { expr: 'meh' }); mom.rotation.set(0, 0.7, 0);
    return { wide: ckWide(), close: ckMomFace(30) }; },
  ck_hide(t, T) { ckStage(T, { expr: 'angry' }, { expr: 'smug', talk: 1 }, { expr: 'smug' }, { jry: Math.PI * 0.85 }); ckPile(8, JKc[0] - 0.3, JKc[1] - 1.6, 0.9);
    return { wide: ckWide(22), close: rig(SKP(JKc[0] + 2.2, 3.4, 11), SKP(JKc[0] - 0.3, 3.4, JKc[1]), 40) }; },
  ck_twenty(t, T) { ckStage(T, { expr: 'happy' }, { expr: 'happy' }, { expr: 'shocked' }, { jry: 0.4 }); ckPile(20, JKc[0] + 2.4, JKc[1] + 1.8, 0.9); ckSign('20', JKc[0] + 2.4, 7.4, JKc[1] + 1.8, t, 0.05);
    return { wide: ckWide(24), close: rig(SKP(JKc[0] + 1.8, 4.2, 12), SKP(JKc[0] + 2.2, 2.2, JKc[1] + 1.8), 40) }; },
  ck_ask(t, T) { ckStage(T, { expr: 'angry', talk: 1, point: 1 }, { expr: 'scared', scare: 0.6 }, { expr: 'meh' }); mom.rotation.set(0, 0.55, 0);
    return { wide: ckWide(), close: ckMomFace(30) }; },
  ck_nothing(t, T) { ckStage(T, { expr: 'angry' }, { expr: 'scared', talk: 1, scare: 1 }, { expr: 'smug' }); burst(SKX + JKc[0], 5.6, SKZ + JKc[1] + 1, t - 0.25, 2, 12, 0.6);
    return { wide: ckWide(), close: ckJonFace(30) }; },
  ck_pile(t, T, d) { const k = clamp01(t / (d * 0.4)); ckStage(T, { expr: 'shocked' }, { expr: 'scared', scare: 1 }, { expr: 'smug' }); ckPile(Math.round(8 + 42 * k), JKc[0] + 1.6, JKc[1] + 1.2, 1.25); ckSign('50', JKc[0] + 1.6, 9.0, JKc[1] + 1.2, t, 0.1, 1.2);
    return { wide: rig(SKP(1.2, 7.6, 27), SKP(0.8, 3.4, 0.4), 48), close: rig(SKP(0.0, 5.2, 14), SKP(JKc[0] + 1.2, 3.2, JKc[1]), 44) }; },
  ck_tank(t, T) { ckStage(T, { expr: 'shocked' }, { expr: 'scared' }, { expr: 'smug', talk: 0 }); { const h = tank.userData.head; if (ckMouthCookie.parent !== h) h.add(ckMouthCookie); ckMouthCookie.visible = true; ckMouthCookie.position.set(0.3, -0.55, 1.15); ckMouthCookie.rotation.set(1.2, 0.2, 0.3 * Math.sin(T * 14)); }
    ckPile(30, JKc[0] + 1.6, JKc[1] + 1.2, 1.1);
    return { wide: ckTankFace(36), close: ckTankFace(30) }; },
  ck_mom2(t, T) { ckStage(T, { expr: 'angry', talk: 1, point: 1 }, { expr: 'scared' }, { expr: 'smug' }); mom.rotation.set(0, 0.9, 0); ckPile(30, JKc[0] + 1.6, JKc[1] + 1.2, 1.1);
    return { wide: ckWide(), close: ckMomFace(30) }; },
  ck_end(t, T, d) { ckStage(T, { expr: 'angry' }, { expr: 'sad' }, { expr: 'meh', talk: 1 }); ckPile(24, JKc[0] + 1.6, JKc[1] + 1.2, 1.1); ckPileSign.visible = true; ckPileSign.position.set(SKX + JKc[0] + 1.8, 6.4, SKZ + JKc[1] + 1.4);
    burst(SKX + TKc[0], 3.2, SKZ + TKc[1] + 1, t - 0.1, 2, 10, 0.8);
    return { wide: ckWide(), close: ckTankFace(32) }; },
};
Object.assign(SHOTSSK, SHOTSCK);
