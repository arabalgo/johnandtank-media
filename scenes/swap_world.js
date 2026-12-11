// ===== JOHN & TANK: body swap (standalone Short). Uses the school hallway + magic mirror from jt_world.js.
// Name tags float over each body to show who is inside: blue JOHN, red TANK.
const labJ = textSprite('JOHN', { w: 2.6, color: '#1565c0' });
const labT = textSprite('TANK', { w: 2.6, color: '#c62828' });
function resetC() { labJ.visible = false; labT.visible = false; }
function tagOn(lab, o, y) { lab.visible = true; o.updateMatrixWorld(true); lab.position.set(o.position.x, o.position.y + y, o.position.z); }
// who is inside which body: swapped = true -> TANK over Jon's body, JOHN over Tank's body
function tags(swapped, jy = 7.6, ty = 6.4) { if (swapped) { tagOn(labT, jon, jy); tagOn(labJ, tank, ty); } else { tagOn(labJ, jon, jy); tagOn(labT, tank, ty); } }
function mirrorGlow(k) { glassM.emissive.set('#ff4fb8'); glassM.emissiveIntensity = 0.15 + k * 1.4; candyGlow.intensity = 45 * k; mirrorLight.intensity = 6 + k * 10; }
const MZ = ZB + 6;   // where they stand in front of the mirror (facing the camera, mirror behind them)

const JX = -2.4, SWX = 3.0, TZ = MZ + 1.0;
const SHOTSW = {
  sw_flash(t, T, d) { sign.visible = false; const k = clamp01((t - 0.9) / 0.5);
    mirrorGlow(k); at(jon, JX, MZ, 0.35); animJon(jon, T, { expr: t < 1.2 ? 'angry' : 'shocked', talk: t < 1.2 ? 1 : 0, point: t < 1.2 ? 1 : 0, scare: t >= 1.2 ? 1 : 0 });
    at(tank, SWX, TZ, -0.45); animTank(tank, T, { expr: t < 1.2 ? 'angry' : 'shocked' });
    burst(0.3, 4.2, MZ + 0.5, t - 1.0, 6, 60, 1.0);
    return { wide: rig(V(0.3, 5.4, MZ + 17), V(0.3, 4.2, MZ), 46), close: rig(V(-1.2, 5.0, MZ + 9), V(JX, 4.6, MZ), 38) }; },
  sw_swapped(t, T) { sign.visible = false; mirrorGlow(0.3); at(jon, JX, MZ, 0.3); animJon(jon, T, { expr: 'smug', flex: 1 });
    at(tank, SWX, TZ, -0.45); animTank(tank, T, { expr: 'shocked' }); tags(true);
    return { wide: rig(V(0.3, 5.4, MZ + 17), V(0.3, 4.4, MZ), 46), close: rig(V(-1.6, 5.2, MZ + 9), V(JX, 4.8, MZ), 38) }; },
  sw_tall(t, T) { sign.visible = false; mirrorGlow(0.2); at(jon, JX, MZ, 0.3); animJon(jon, T, { expr: 'smug' });
    at(tank, SWX, TZ, 0); animTank(tank, T, { expr: 'shocked', talk: 1 }); tags(true);
    return { wide: rig(V(SWX - 1.0, 1.6, TZ + 9.5), V(SWX - 1.8, 3.9, TZ), 48), close: rig(V(SWX, 3.8, TZ + 12.8), V(SWX, 3.1, TZ), 34) }; },
  sw_walk(t, T) { tank.visible = false; const z = -4 + t * 2.4; at(jon, -0.6, z, 0); animJon(jon, T, { expr: 'smug', walk: 1 }); tagOn(labT, jon, 7.6);
    return { wide: rig(V(0.6, 5.6, z + 14), V(0.2, 4.2, z - 1), 42), close: rig(V(0.2, 5.3, z + 6.5), V(-0.5, 4.8, z), 38) }; },
  sw_dog(t, T) { jon.visible = false; at(tank, 0.6, 2, Math.sin(T * 3) * 0.25); animTank(tank, T, { expr: 'happy', talk: 1 }); tagOn(labJ, tank, 6.2);
    return { wide: rig(V(0.8, 4.8, 15), V(0.6, 3.0, 2), 42), close: rig(V(0.8, 3.8, 11.5), V(0.6, 3.0, 2), 34) }; },
  sw_tail(t, T) { jon.visible = false; at(tank, 0.6, 2, T * 9); animTank(tank, T, { expr: 'laugh', laugh: 1, run: 1 }); tagOn(labJ, tank, 6.2);
    return { wide: rig(V(0.8, 4.8, 15), V(0.6, 3.0, 2), 42), close: rig(V(0.8, 4.2, 12), V(0.6, 2.8, 2), 38) }; },
  sw_fall(t, T) { jon.visible = false; const up = ease(t / 0.5), f = clamp01((t - 1.0) / 0.3); at(tank, 0.6, 2, 0.2); animTank(tank, T, { expr: f > 0 ? 'shocked' : 'smug', stand: up, walk: f > 0 ? 0 : 1 });
    tank.rotation.z = -f * 1.45; tagOn(labJ, tank, 8.6 - f * 4);
    return { wide: rig(V(1.0, 5.2, 17), V(0.6, 4.2, 2), 46), close: rig(V(1.0, 4.6, 13), V(0.6, 3.8, 2), 42) }; },
  sw_snack(t, T) { tank.visible = false; at(jon, VEND0.x + 2.2, VEND0.z + 1.2, 0.35); animJon(jon, T, { expr: t > 0.6 ? 'happyclosed' : 'happy', carry: 1, talk: 1 }); tagOn(labT, jon, 7.6);
    return { wide: rig(V(-1.2, 5.2, 11), V(-3.2, 4.2, 0.8), 44), close: rig(V(-2.2, 5.0, 7.2), V(-3.2, 4.6, 1.2), 38) }; },
  sw_woof(t, T) { jon.visible = false; at(tank, 0.6, 2, 0); animTank(tank, T, { expr: t > 0.8 ? 'shocked' : 'happy', talk: 1 }); tagOn(labJ, tank, 6.2);
    return { wide: rig(V(0.8, 4.8, 15), V(0.6, 3.2, 2), 42), close: rig(V(0.8, 3.8, 12.8), V(0.6, 3.1, 2), 34) }; },
  sw_run(t, T) { const z = MZ + 14 - t * 4; at(jon, -1.8, z, Math.PI); animJon(jon, T, { expr: 'scared', run: 1 }); at(tank, 2.4, z + 2.2, Math.PI); animTank(tank, T, { expr: 'scared', run: 1 }); tags(true);
    return { wide: rig(V(0.3, 4.6, ZB + 2.5), V(0.2, 3.8, z + 2), 46), close: rig(V(-1.0, 4.6, z - 5.5), V(-1.8, 4.6, z), 40) }; },
  sw_sorry(t, T) { sign.visible = false; mirrorGlow(0.4); at(jon, JX, MZ, Math.PI / 2 - 0.7); animJon(jon, T, { expr: 'meh' });
    at(tank, SWX, TZ, -Math.PI / 2 + 0.7); animTank(tank, T, { expr: 'sad', talk: 1 }); tags(true);
    return { wide: rig(V(0.3, 5.0, MZ + 16), V(0.3, 3.8, MZ), 42), close: rig(V(SWX - 8.4, 3.8, TZ + 7.0), V(SWX, 3.1, TZ), 34) }; },
  sw_back(t, T, d) { sign.visible = false; const k = Math.sin(clamp01(t / d) * Math.PI); mirrorGlow(k);
    at(jon, JX, MZ, 0.3); animJon(jon, T, { expr: t > d * 0.5 ? 'happy' : 'shocked' }); at(tank, SWX, TZ, -0.45); animTank(tank, T, { expr: t > d * 0.5 ? 'happy' : 'shocked' });
    burst(0.3, 4.2, MZ + 0.5, t - 0.2, 6, 60, 1.0); tags(t < d * 0.5);
    return { wide: rig(V(0.3, 5.4, MZ + 17), V(0.3, 4.2, MZ), 46), close: rig(V(0.3, 5.0, MZ + 13), V(0.3, 4.2, MZ), 42) }; },
  sw_almost(t, T) { sign.visible = false; at(jon, JX + 0.6, MZ + 2, 0.15); animJon(jon, T, { expr: 'happy' }); at(tank, SWX + 0.4, MZ + 3, -0.45); animTank(tank, T, { expr: 'meh' });
    return { wide: rig(V(0.3, 5.2, MZ + 18), V(0.3, 4.0, MZ + 2), 42), close: rig(V(JX + 0.2, 5.1, MZ + 9.5), V(JX + 0.6, 4.8, MZ + 2), 34) }; },
  sw_sneeze(t, T, d) { sign.visible = false; const s = t > d * 0.62; at(jon, JX + 0.6, MZ + 2, 0.15);
    animJon(jon, T, { expr: s ? 'shocked' : 'happyclosed', talk: s ? 0 : 1 }); jon.userData.body.rotation.x = s && t < d * 0.62 + 0.35 ? 0.4 : 0;
    at(tank, SWX + 0.4, MZ + 3, -0.45); animTank(tank, T, { expr: s ? 'shocked' : 'meh' });
    return { wide: rig(V(JX + 0.4, 5.1, MZ + 11.5), V(JX + 0.6, 4.8, MZ + 2), 38), close: rig(V(JX + 0.3, 5.1, MZ + 9.2), V(JX + 0.6, 4.9, MZ + 2), 32) }; },
  sw_laugh(t, T) { sign.visible = false; at(jon, JX + 0.6, MZ + 2, 0.4); animJon(jon, T, { expr: 'scared' }); at(tank, SWX + 0.4, MZ + 3, -0.45); animTank(tank, T, { expr: 'laugh', laugh: 1 });
    return { wide: rig(V(0.3, 5.0, MZ + 17), V(0.3, 3.8, MZ + 2), 42), close: rig(V(SWX + 0.4 - 4.7, 3.8, MZ + 3 + 9.9), V(SWX + 0.4, 3.1, MZ + 3), 34) }; },
};
