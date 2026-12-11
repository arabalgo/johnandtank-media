// ===== Candy Pt 2 remake (j02b): re-framed cameras for the viral-style sample.
// Each shot poses the scene with the original Part 2 shot, then returns better camera rigs
// (faces centred, no backs of heads, a striking first frame, low hero angles).
const C2 = SHOTSC;
const SHOTS2B = {
  // first frame = the weird rule in one picture: hamster-size Tank in front of a giant Jon
  c2_hook(t, T, d, L) { C2.c2_hook(t, T, d, L);
    return { wide: rig(V2(1.9, 0.75, 9.8), V2(-0.7, 3.3, 4.0), 52), close: rig(V2(0.2, 1.15, 9.6), V2(0.35, 0.7, 5.4), 24) }; },
  c2_punch(t, T, d, L) { const r = C2.c2_punch(t, T, d, L);
    return { ...r, low: rig(V2(0.8, 1.2, 10.5), V2(-1.0, 4.6, 4.2), 50) }; },
  c2_weak(t, T, d, L) { const r = C2.c2_weak(t, T, d, L);
    return { ...r, close: rig(V2(-0.6, 4.5, 11.8), V2(-1.4, 4.1, 5), 38) }; },
  c2_tiny(t, T, d, L) { const r = C2.c2_tiny(t, T, d, L);
    return { ...r, wide: rig(V2(1.7, 0.8, 9.8), V2(-0.5, 3.0, 4.6), 52) }; },
  c2_remember(t, T, d, L) { const r = C2.c2_remember(t, T, d, L);
    return { ...r, close: r.wide }; },
  c2_whisper(t, T, d, L) { const r = C2.c2_whisper(t, T, d, L); const p = room.position;
    return { ...r, close: r.wide }; },
  c2_shard(t, T, d, L) { C2.c2_shard(t, T, d, L); const s = shard.position;
    return { wide: rig(V2(3.6, 3.8, 10), V2(0, 6.4, -9), 46), close: rig(V2(3.6, 3.8, 10), V2(0, 6.4, -9), 46) }; },
  c2_deal(t, T, d, L) { const r = C2.c2_deal(t, T, d, L);
    return { ...r, wide: rig(V2(3.6, 3.8, 10), V2(0, 6.4, -9), 46) }; },
  c2_lick(t, T, d, L) { C2.c2_lick(t, T, d, L);
    return { wide: rig(V2(-6.6, 5.6, 11.2), V2(-1.4, 4.6, 3), 42), close: rig(V2(-4.6, 5.4, 8.6), V2(-1.7, 5.0, 4.4), 34) }; },
  c2_sink(t, T, d, L) { const r = C2.c2_sink(t, T, d, L);
    return { ...r, low: rig(V2(PX + 4, 1.6, PZ + 7), V2(PX, 3.4, PZ - 1), 50) }; },
};
