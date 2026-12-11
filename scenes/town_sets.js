// ===== TOWN SETS + CAST + STORY PROPS
const ST = { street: 0, pool: -300, kitchen: -150, park: 150, square: 300 };
const ALL = [];   // story objects hidden by reset()
const hideAll = (...o) => { ALL.push(...o); };

// ---------------------------------------------------------------- MAIN STREET (x = 0, road runs along z)
B(160, 0.2, 340, MAT.grass, 0, -0.1, -70);
B(16, 0.06, 340, MAT.road, 0, 0.02, -70);
for (let i = 0; i < 34; i++) B(0.35, 0.03, 4, M('#f2c230', { roughness: 0.6 }), 0, 0.07, 95 - i * 10);
for (const s of [-1, 1]) { B(5, 0.4, 340, MAT.walk, s * 10.5, 0.2, -70); B(0.4, 0.45, 340, MAT.curb, s * 8.1, 0.22, -70); }
const houses = [];
const HC = [['#e8e1d3', 'siding', '#5b4b49'], ['#cfe0ea', 'siding', '#3e4a5a'], [null, 'stone', '#4a4a4f'], ['#f3dcb8', 'siding', '#7a3f2f'], [null, 'brick', '#3f3f44'], ['#e6efe0', 'siding', '#55634d']];
for (let i = 0; i < 7; i++) for (const s of [-1, 1]) { const c = HC[(i * 2 + (s > 0 ? 1 : 0)) % HC.length];
  houses.push(makeHouse({ x: s * 34, z: 34 - i * 30, rot: -s * Math.PI / 2, wall: c[0] || '#ffffff', tex: c[1], roof: c[2], garage: (i + s) % 2 === 0, two: i % 3 !== 2 }));
  B(6, 0.08, 10, MAT.walk, s * 19, 0.05, 34 - i * 30 + (s > 0 ? 6 : -6));  // driveway
  makeTree(s * 16, 22 - i * 30, i % 2 ? 'pine' : 'round', 1.25); if (i % 2 === 0) makeLamp(s * 12, 10 - i * 30);
  for (let f = 0; f < 6; f++) B(0.25, 1.6, 0.25, MAT.white, s * 14, 0.8, 34 - i * 30 - 4 + f * 1.2);
  Sp(1.1, MAT.leaf, s * 23, 0.8, 30 - i * 30); Sp(0.9, MAT.leaf, s * 23, 0.7, 27.5 - i * 30); }
for (let i = 0; i < 12; i++) makeTree((i % 2 ? 1 : -1) * (60 + hash(i) * 30), 40 - i * 26, 'pine', 1.6 + hash(i + 4));
const parked = [['#c62828', -6, 20], ['#1565c0', 6, -58], ['#f9a825', -6, -40], ['#2e7d32', 6, -70], ['#6a1b9a', -6, -95], ['#eeeeee', 6, -120]].map(([c, x, z]) => { const car = makeCar(c); car.scale.setScalar(1.45); car.position.set(x, 0, z); return car; });
const hydrant = new THREE.Group(); scene.add(hydrant); hydrant.position.set(9, 0.4, 0); Cy(0.35, 0.4, 1.4, M('#d32f2f'), 0, 0.7, 0, hydrant); Sp(0.38, M('#d32f2f'), 0, 1.45, 0, hydrant);
// mayor's shiny car (for the squash gag)
const mayorCar = makeCar('#111111'); mayorCar.scale.setScalar(1.5); mayorCar.position.set(-5.5, 0, -150);
{ const bow = new THREE.Group(); mayorCar.add(bow); bow.position.set(0, 2.85, -0.3); B(3, 0.25, 0.25, M('#e53935'), 0, 0, 0, bow); B(0.25, 0.25, 3.5, M('#e53935'), 0, 0, 0, bow); Sp(0.45, M('#e53935'), 0, 0.3, 0, bow); }

// ---------------------------------------------------------------- BACKYARD POOL (x = -300)
const PX = ST.pool;
B(18, 0.2, 60, MAT.grass, PX - 16, -0.1, 0); B(18, 0.2, 60, MAT.grass, PX + 16, -0.1, 0); B(14, 0.2, 22, MAT.grass, PX, -0.1, 19); B(14, 0.2, 22, MAT.grass, PX, -0.1, -19);
const poolM = M('#ffffff', { map: TX.poolTile, roughness: 0.3 });
B(14, 0.2, 16, poolM, PX, -4.1, 0); B(0.3, 4, 16, poolM, PX - 7, -2, 0); B(0.3, 4, 16, poolM, PX + 7, -2, 0); B(14, 4, 0.3, poolM, PX, -2, -8); B(14, 4, 0.3, poolM, PX, -2, 8);
for (const [x, z, w, d] of [[PX, 8.6, 15.4, 1.2], [PX, -8.6, 15.4, 1.2], [PX - 7.6, 0, 1.2, 18.4], [PX + 7.6, 0, 1.2, 18.4]]) B(w, 0.25, d, M('#ece7dc'), x, 0.05, z);
for (const s of [-0.5, 0.5]) { const r = mesh(new THREE.TorusGeometry(0.6, 0.07, 6, 12, Math.PI), MAT.metal); r.position.set(PX + 5 + s, 0.1, 8.1); r.rotation.y = Math.PI / 2; scene.add(r); Cy(0.07, 0.07, 4, MAT.metal, PX + 5 + s, -1.9, 7.6); }
makeHouse({ x: PX, z: -30, rot: 0, wall: '#f3dcb8', roof: '#7a3f2f', garage: false });
for (let i = 0; i < 30; i++) B(0.3, 3.2, 1.6, M('#c49a6c'), PX - 24, 1.6, 22 - i * 1.7); for (let i = 0; i < 30; i++) B(0.3, 3.2, 1.6, M('#c49a6c'), PX + 24, 1.6, 22 - i * 1.7);
makeTree(PX - 18, -14, 'round', 1.4); makeTree(PX + 19, 10, 'round', 1.3); makeTree(PX + 18, -16, 'pine', 1.4);
const chair1 = new THREE.Group(); scene.add(chair1); chair1.position.set(PX + 11, 0, 3); R(2, 0.3, 5, M('#ffffff'), 0, 1, 0, chair1); R(2, 2, 0.3, M('#ffffff'), 0, 2, -2.4, chair1).rotation.x = -0.5;
const umbrella = new THREE.Group(); scene.add(umbrella); umbrella.position.set(PX + 12, 0, -3); Cy(0.1, 0.1, 6, MAT.white, 0, 3, 0, umbrella); { const c = mesh(new THREE.ConeGeometry(4, 1.6, 10), M('#ff7043')); c.position.y = 6.3; umbrella.add(c); }
const stars = []; for (let i = 0; i < 5; i++) { const s = mesh(new THREE.OctahedronGeometry(0.35), M('#ffe066', { emissive: '#ffd000', emissiveIntensity: 1 })); s.visible = false; scene.add(s); stars.push(s); } hideAll(...stars);

// ---------------------------------------------------------------- KITCHEN (x = -150)
const KX = ST.kitchen;
const kFloor = canvasTex(256, 256, (g) => { for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { g.fillStyle = (x + y) % 2 ? '#f1ece2' : '#d9cfbd'; g.fillRect(x * 64, y * 64, 64, 64); } }, [6, 6]);
B(34, 0.2, 30, M('#ffffff', { map: kFloor, roughness: 0.35 }), KX, -0.1, 0);
B(34, 16, 0.4, M('#f6e7c8'), KX, 8, -12); B(0.4, 16, 30, M('#f6e7c8'), KX - 17, 8, 0); B(0.4, 16, 30, M('#f6e7c8'), KX + 17, 8, 0);
for (let i = 0; i < 6; i++) { R(4.4, 3.8, 3, M('#f4f4f2'), KX - 12 + i * 4.6, 1.9, -10.2, scene, 0.05); B(0.8, 0.2, 0.2, MAT.metal, KX - 12 + i * 4.6, 3.2, -8.6); R(4.4, 3.6, 2, M('#f4f4f2'), KX - 12 + i * 4.6, 11, -11, scene, 0.05); }
B(28, 0.35, 3.3, M('#5a4a42', { roughness: 0.3 }), KX - 0.5, 3.95, -10.1);
const kWin = B(8, 5, 0.2, M('#bfe3ff', { emissive: '#bfe3ff', emissiveIntensity: 0.9 }), KX + 2, 7.4, -11.7); B(8.6, 0.4, 0.6, MAT.white, KX + 2, 4.8, -11.5);
const kTable = new THREE.Group(); scene.add(kTable); kTable.position.set(KX, 0, 1); R(10, 0.5, 6, M('#ffffff', { map: TX.wood }), 0, 3.6, 0, kTable, 0.1); for (const [x, z] of [[-4.4, -2.4], [4.4, -2.4], [-4.4, 2.4], [4.4, 2.4]]) B(0.5, 3.4, 0.5, M('#8b5e34'), x, 1.7, z, kTable);
const plates = [[-2.4, 0.8], [2.4, 0.8]].map(([x, z]) => Cy(1.3, 1.1, 0.12, M('#ffffff', { roughness: 0.2 }), KX + x, 3.92, 1 + z, scene, 28));
const pancake = new THREE.Group(); scene.add(pancake); { for (let i = 0; i < 4; i++) Cy(1.0, 1.0, 0.28, M('#e2a75a', { roughness: 0.6 }), 0, 0.14 + i * 0.3, 0, pancake, 24); B(0.45, 0.3, 0.45, M('#fff3a0'), 0, 1.35, 0, pancake); Cy(0.95, 0.9, 0.05, M('#8b4513', { roughness: 0.15, transparent: true, opacity: 0.85 }), 0, 1.22, 0, pancake, 24); }
const badcake = new THREE.Group(); scene.add(badcake); { const m = M('#8f9a6a', { roughness: 0.9, flatShading: true }); for (let i = 0; i < 3; i++) { const b = mesh(new THREE.IcosahedronGeometry(0.75 - i * 0.12, 0), m); b.position.set((hash(i) - 0.5) * 0.6, 0.3 + i * 0.35, (hash(i + 4) - 0.5) * 0.4); b.scale.y = 0.55; badcake.add(b); }
  const eyeM = M('#ffffff'); for (const [x, s] of [[-0.3, 0.26], [0.35, 0.16]]) { const e = Sp(s, eyeM, x, 1.15, 0.45, badcake); Sp(s * 0.5, MAT.dark, x, 1.15, 0.45 + s * 0.75, badcake); } }
hideAll(pancake, badcake);

// ---------------------------------------------------------------- PARK (x = 150)
const PK = ST.park;
B(150, 0.2, 150, MAT.grass, PK, -0.08, -20);
B(6, 0.08, 120, M('#d8c7a0', { roughness: 0.95 }), PK, 0.03, -20);
for (let i = 0; i < 16; i++) makeTree(PK + (i % 2 ? 1 : -1) * (14 + hash(i) * 30), 30 - i * 8, i % 3 ? 'round' : 'pine', 1.3 + hash(i + 2) * 0.5);
const slide = new THREE.Group(); scene.add(slide); slide.position.set(PK + 14, 0, -18); { const sm = M('#ff7043'); for (const [x, z] of [[-1.5, -1.5], [1.5, -1.5], [-1.5, 1.5], [1.5, 1.5]]) Cy(0.15, 0.15, 6, M('#1e88e5'), x, 3, z, slide); R(3.6, 0.3, 3.6, M('#fdd835'), 0, 6, 0, slide); const s = R(2.6, 0.25, 9, sm, 0, 3.1, 5.9, slide); s.rotation.x = 0.62; }
const bench = new THREE.Group(); scene.add(bench); bench.position.set(PK - 7, 0, -6); bench.rotation.y = 0.4; R(5, 0.3, 1.6, M('#ffffff', { map: TX.wood }), 0, 1.6, 0, bench); R(5, 1.3, 0.25, M('#ffffff', { map: TX.wood }), 0, 2.6, -0.8, bench); for (const x of [-2.2, 2.2]) B(0.25, 1.6, 1.4, MAT.dark, x, 0.8, 0, bench);
// kids' perfect drawings
const rocket = new THREE.Group(); scene.add(rocket); { const wm = M('#f5f5f5', { metalness: 0.3, roughness: 0.3 }); Cy(1.0, 1.0, 5, wm, 0, 3.5, 0, rocket, 24); const n = mesh(new THREE.ConeGeometry(1.0, 2.2, 24), M('#e53935')); n.position.y = 7.1; rocket.add(n);
  const win = mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.2, 20), MAT.glass); win.rotation.x = Math.PI / 2; win.position.set(0, 4.8, 1.0); rocket.add(win);
  for (let i = 0; i < 3; i++) { const f = R(0.2, 2, 1.6, M('#e53935'), Math.sin(i * 2.09) * 1.0, 1.6, Math.cos(i * 2.09) * 1.0, rocket, 0.05); f.rotation.y = i * 2.09; }
  const flame = mesh(new THREE.ConeGeometry(0.7, 2.2, 12), M('#ffb300', { emissive: '#ff6d00', emissiveIntensity: 2 })); flame.rotation.x = Math.PI; flame.position.y = -0.1; rocket.add(flame); rocket.userData.flame = flame; }
const castle = new THREE.Group(); scene.add(castle); { const cm = M('#ffffff', { map: TX.stone }); B(7, 4, 4, cm, 0, 2, 0, castle); for (const x of [-3.5, 3.5]) { Cy(1.3, 1.3, 7, cm, x, 3.5, 0, castle, 16); const r = mesh(new THREE.ConeGeometry(1.6, 2.6, 16), M('#5e35b1')); r.position.set(x, 8.3, 0); castle.add(r); }
  for (let i = 0; i < 5; i++) B(0.8, 0.8, 4, cm, -2.4 + i * 1.2, 4.4, 0, castle); B(1.8, 2.6, 0.2, M('#6d4c41'), 0, 1.3, 2.05, castle); }
const noDoor = new THREE.Group(); scene.add(noDoor); { const wm = M('#ffe082', { roughness: 0.8, flatShading: true }); const b = R(7, 5.5, 6, wm, 0, 2.75, 0, noDoor, 0.2); b.rotation.z = 0.06;
  const rf = mesh(new THREE.ConeGeometry(5.2, 3.4, 4), M('#e53935', { flatShading: true })); rf.position.set(0.3, 7.2, 0); rf.rotation.y = Math.PI / 4 + 0.15; noDoor.add(rf);
  for (const [x, y] of [[-1.8, 3.4], [1.9, 3.0]]) B(1.5, 1.3, 0.2, MAT.glass, x, y, 3.05, noDoor); B(0.6, 2.2, 0.6, M('#8d6e63'), 2.2, 8.4, 0.5, noDoor); }
hideAll(rocket, castle, noDoor);

// ---------------------------------------------------------------- TOWN SQUARE (x = 300)
const SQ = ST.square;
B(140, 0.2, 140, MAT.plaza, SQ, -0.08, -20);
const hall = new THREE.Group(); scene.add(hall); hall.position.set(SQ, 0, -42); { const hm = M('#ffffff', { map: TX.brick }); B(44, 18, 14, hm, 0, 9, 0, hall); B(46, 1.2, 16, MAT.white, 0, 18.6, 0, hall);
  for (let i = 0; i < 6; i++) Cy(0.8, 0.9, 12, MAT.white, -12.5 + i * 5, 6, 8.5, hall, 16); B(30, 1.4, 4, MAT.white, 0, 12.6, 8.5, hall);
  const ped = new THREE.Shape(); ped.moveTo(-16, 0); ped.lineTo(16, 0); ped.lineTo(0, 6); const pg = mesh(new THREE.ExtrudeGeometry(ped, { depth: 3, bevelEnabled: false }), MAT.white); pg.position.set(0, 13.3, 7); hall.add(pg);
  Cy(3.2, 3.2, 0.5, MAT.white, 0, 22.5, 7.3, hall, 32).rotation.x = Math.PI / 2; const clock = Cy(2.7, 2.7, 0.6, M('#fff8e1'), 0, 22.5, 7.4, hall, 32); clock.rotation.x = Math.PI / 2;
  B(0.25, 2, 0.2, MAT.dark, 0, 23.2, 7.8, hall); B(1.4, 0.25, 0.2, MAT.dark, 0.6, 22.5, 7.8, hall);
  B(5, 7, 0.3, M('#5d4037'), 0, 3.5, 7.1, hall); for (let i = 0; i < 4; i++) { B(3, 4, 0.3, MAT.glass, -18 + i * 12 + (i > 1 ? 0 : 0), 6, 7.1, hall); } }
const fountain = new THREE.Group(); scene.add(fountain); fountain.position.set(SQ - 22, 0, -8); { const fm = M('#ffffff', { map: TX.stone }); Cy(6, 6.3, 1.4, fm, 0, 0.7, 0, fountain, 32); Cy(5.4, 5.4, 0.2, M('#6fc8f0', { roughness: 0.05, metalness: 0.2, transparent: true, opacity: 0.85 }), 0, 1.3, 0, fountain, 32);
  Cy(0.8, 1, 4, fm, 0, 2.6, 0, fountain); Cy(2.4, 1.6, 0.6, fm, 0, 4.7, 0, fountain); }
for (let i = 0; i < 8; i++) makeTree(SQ + (i % 2 ? 1 : -1) * (40 + (i % 3) * 8), 20 - i * 10, 'round', 1.4);
for (let i = 0; i < 6; i++) makeLamp(SQ + (i % 2 ? 1 : -1) * 16, 20 - Math.floor(i / 2) * 18);
for (const s of [-1, 1]) makeHouse({ x: SQ + s * 50, z: -40, rot: 0, wall: s > 0 ? '#cfe0ea' : '#f3dcb8', roof: '#4a4a4f', garage: false });
// golden chalk pedestal + sign
const pedestal = new THREE.Group(); scene.add(pedestal); pedestal.position.set(SQ, 0, -12); { const pm = M('#ffffff', { map: TX.stone }); R(3.2, 4, 3.2, pm, 0, 2, 0, pedestal, 0.1); R(4, 0.5, 4, pm, 0, 4.1, 0, pedestal, 0.1); R(2.2, 0.4, 1.4, M('#b71c1c', { roughness: 0.9 }), 0, 4.55, 0, pedestal, 0.15);
  for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + Math.PI / 4; Cy(0.15, 0.15, 2.2, MAT.gold, Math.cos(a) * 3.2, 1.1, Math.sin(a) * 3.2, pedestal, 8); }
  const rope = mesh(new THREE.TorusGeometry(3.2, 0.09, 6, 40), M('#c62828')); rope.rotation.x = Math.PI / 2; rope.position.y = 1.9; pedestal.add(rope); }
const goldChalk = mesh(new THREE.CylinderGeometry(0.16, 0.16, 1.2, 10), MAT.gold); goldChalk.rotation.z = Math.PI / 2; goldChalk.position.set(SQ, 4.95, -12); scene.add(goldChalk);
const signPost = new THREE.Group(); scene.add(signPost); signPost.position.set(SQ + 6, 0, -9); { Cy(0.15, 0.15, 6, MAT.trunk, 0, 3, 0, signPost, 8);
  const st = canvasTex(512, 256, (g) => { g.fillStyle = '#c62828'; g.fillRect(0, 0, 512, 256); g.strokeStyle = '#fff'; g.lineWidth = 16; g.strokeRect(14, 14, 484, 228); g.fillStyle = '#fff'; g.font = 'bold 96px DejaVu Sans, sans-serif'; g.textAlign = 'center'; g.fillText('DO NOT', 256, 112); g.fillText('DRAW!', 256, 214); });
  B(5, 2.5, 0.2, M('#ffffff', { map: st }), 0, 5.6, 0, signPost); signPost.rotation.y = -0.35; }
const booth = new THREE.Group(); scene.add(booth); booth.position.set(SQ + 13, 0, -16); { R(5, 7, 5, M('#ffffff', { map: TX.siding('#e3e3e3') }), 0, 3.5, 0, booth, 0.1); R(5.6, 0.6, 5.6, M('#c62828'), 0, 7.3, 0, booth, 0.1); B(3.6, 2.6, 0.2, MAT.glass, 0, 4.6, 2.55, booth); }
// giant sunflower (proof of the golden chalk)
const sunflower = new THREE.Group(); scene.add(sunflower); sunflower.position.set(SQ - 34, 0, -60); { Cy(1.1, 1.6, 60, M('#4c8c2b'), 0, 30, 0, sunflower, 12);
  for (let i = 0; i < 5; i++) { const l = mesh(new THREE.SphereGeometry(4, 10, 6), M('#5ba33b', { flatShading: true })); l.scale.set(1.4, 0.25, 0.7); l.position.set((i % 2 ? 4 : -4), 12 + i * 9, 0); l.rotation.z = i % 2 ? 0.4 : -0.4; sunflower.add(l); }
  const head = new THREE.Group(); head.position.set(0, 62, 2); head.rotation.x = 0.35; sunflower.add(head); Cy(7, 7, 2, M('#6d3f1b', { roughness: 0.95 }), 0, 0, 0, head, 32).rotation.x = Math.PI / 2;
  for (let i = 0; i < 18; i++) { const p = mesh(new THREE.SphereGeometry(3, 10, 6), M('#ffcf1f')); p.scale.set(0.55, 1.4, 0.25); const a = i / 18 * 6.283; p.position.set(Math.cos(a) * 9, Math.sin(a) * 9, -0.4); p.rotation.z = a - Math.PI / 2; head.add(p); } }

// ---------------------------------------------------------------- CAST
const bobo = makeRbx({ shirt: '#2f7fd6', shirtStyle: 'cube', pants: '#26324f', hair: '#151515', hairStyle: 'spiky', scarf: '#d8262c' }); scene.add(bobo);
const reesha = makeFoxRbx({}); reesha.scale.setScalar(0.85); scene.add(reesha);
const girl = makeRbx({ skin: '#8d5a3b', shirt: '#e91e63', shirtStyle: 'star', pants: '#5e35b1', pantsStyle: 'plain', hair: '#2b1a10', hairStyle: 'curly', face: { lashes: true } }); girl.scale.setScalar(0.85); scene.add(girl);
const kidRocket = makeRbx({ shirt: '#43a047', shirtStyle: 'stripes', pants: '#37474f', hairStyle: 'cap', hatColor: '#ff7043', face: { freckles: true } }); kidRocket.scale.setScalar(0.85); scene.add(kidRocket);
const kidCastle = makeRbx({ skin: '#f7d7c4', shirt: '#7e57c2', shirtStyle: 'hoodie', sleeves: 'long', pants: '#263238', hair: '#d9a441', hairStyle: 'pony', face: { lashes: true } }); kidCastle.scale.setScalar(0.85); scene.add(kidCastle);
const kidBoy = makeRbx({ skin: '#c68a5e', shirt: '#fdd835', shirtStyle: 'tee', pants: '#1565c0', hair: '#1b1b1b', hairStyle: 'curly' }); kidBoy.scale.setScalar(0.85); scene.add(kidBoy);
const carMan = makeRbx({ skin: '#e8b48f', shirt: '#546e7a', shirtStyle: 'tee', pants: '#3e2723', hair: '#5d4037', hairStyle: 'spiky', face: { mustache: true } }); scene.add(carMan);
const poolMan = makeRbx({ skin: '#f0c7a0', shirt: '#f0c7a0', shirtStyle: 'plain', pants: '#ff6f00', pantsStyle: 'plain', hair: '#8d6e63', hairStyle: 'curly', shoes: '#f0c7a0' }); scene.add(poolMan);
const mom = makeRbx({ skin: '#f2c49b', shirt: '#ef5350', shirtStyle: 'apron', pants: '#455a64', hair: '#6d4c41', hairStyle: 'bun', face: { lashes: true } }); scene.add(mom);
const dad = makeRbx({ skin: '#d9a07a', shirt: '#26a69a', shirtStyle: 'tee', pants: '#37474f', hair: '#3e2723', hairStyle: 'spiky', face: { glasses: true } }); scene.add(dad);
const mayor = makeRbx({ shirt: '#333a4d', shirtStyle: 'suit', sleeves: 'long', pants: '#222831', pantsStyle: 'plain', hairStyle: 'tophat', hatColor: '#222222', face: { mustache: true } }); scene.add(mayor);
const guard = makeRbx({ shirt: '#1f3c88', shirtStyle: 'uniform', sleeves: 'long', pants: '#1a2550', pantsStyle: 'plain', hairStyle: 'police', hatColor: '#1f3c88' }); scene.add(guard);
const CAST = [bobo, reesha, girl, kidRocket, kidCastle, kidBoy, carMan, poolMan, mom, dad, mayor, guard];
const KIDS = [girl, kidRocket, kidCastle, kidBoy];
const CROWD = [girl, kidRocket, kidCastle, kidBoy, carMan, mom, dad, poolMan];
hideAll(...CAST);

// ---------------------------------------------------------------- STORY PROPS
const bike = makeBike('#00acc1'); bike.scale.setScalar(1.25);
const tinyCar = makeCar('#e53935'); tinyCar.scale.setScalar(0.32);
const gift = new THREE.Group(); scene.add(gift); R(1.6, 1.1, 1.1, M('#7b1fa2'), 0, 0, 0, gift, 0.08); B(1.65, 0.25, 1.15, M('#ffd54f'), 0, 0.1, 0, gift); for (let i = 0; i < 5; i++) Cy(0.08, 0.08, 0.6, M(['#ff5252', '#40c4ff', '#ffeb3b', '#69f0ae', '#ffffff'][i]), -0.5 + i * 0.25, 0.7, 0, gift, 6);
const suitcase = new THREE.Group(); scene.add(suitcase); R(1.6, 2, 0.7, M('#8d6e63'), 0, 1.2, 0, suitcase, 0.12); B(0.7, 0.15, 0.15, MAT.dark, 0, 2.3, 0, suitcase); for (const x of [-0.6, 0.6]) Cy(0.15, 0.15, 0.2, MAT.dark, x, 0.15, 0, suitcase, 8).rotation.z = Math.PI / 2;
const wallArt = canvasTex(512, 512, (g) => { g.fillStyle = 'rgba(0,0,0,0)'; g.clearRect(0, 0, 512, 512); g.lineWidth = 10; g.lineCap = 'round'; g.strokeStyle = '#ffeb3b'; g.beginPath(); for (let i = 0; i <= 40; i++) { const a = i / 40 * 6.283, r = 70 + (hash(i) - 0.5) * 40; g.lineTo(256 + Math.cos(a) * r, 200 + Math.sin(a) * r); } g.stroke();
  for (let i = 0; i < 9; i++) { const a = i * 0.7; g.beginPath(); g.moveTo(256 + Math.cos(a) * 100, 200 + Math.sin(a) * 100); g.lineTo(256 + Math.cos(a + 0.3) * 160, 200 + Math.sin(a - 0.2) * 150); g.stroke(); }
  g.strokeStyle = '#ffffff'; g.beginPath(); g.moveTo(230, 270); g.lineTo(200, 420); g.moveTo(280, 270); g.lineTo(330, 410); g.moveTo(256, 280); g.lineTo(250, 430); g.stroke(); g.fillStyle = '#ffffff'; g.font = 'bold 60px DejaVu Sans'; g.fillText(':)', 225, 215); });
const wallArtPlane = new THREE.Mesh(new THREE.PlaneGeometry(9, 9), new THREE.MeshBasicMaterial({ map: wallArt, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 })); scene.add(wallArtPlane);
// the bad puppy
const puppy = new THREE.Group(); scene.add(puppy); { const pm = M('#d7b98a', { roughness: 0.85, flatShading: true }), sm = M('#5d4037', { flatShading: true });
  const bd = mesh(new THREE.IcosahedronGeometry(1.6, 0), pm); bd.scale.set(1.3, 0.8, 1.0); bd.position.y = 2.4; bd.rotation.z = 0.2; puppy.add(bd);
  const hd = mesh(new THREE.DodecahedronGeometry(1.15, 0), pm); hd.position.set(1.9, 3.6, 0.2); puppy.add(hd); puppy.userData.head = hd;
  [[-1.3, 0.8, 1.6], [-0.4, -0.7, 1.9], [0.6, 0.7, 1.2], [1.4, -0.6, 2.0], [0.1, 0.1, 1.5]].forEach(([x, z, l], i) => { const lg = R(0.4, l, 0.4, pm, x, 2.0 - l / 2, z, puppy, 0.1); lg.rotation.z = (hash(i) - 0.5) * 0.4; });
  const ear = mesh(new THREE.ConeGeometry(0.4, 1.1, 4), sm); ear.position.set(1.7, 4.8, -0.1); ear.rotation.z = -0.4; puppy.add(ear);
  const tail = R(0.25, 1.6, 0.25, sm, -2.1, 3.2, 0, puppy, 0.1); tail.rotation.z = 0.9; puppy.userData.tail = tail;
  const eyeM = M('#ffffff'); Sp(0.42, eyeM, 2.55, 3.95, 0.75, puppy); Sp(0.2, MAT.dark, 2.8, 3.95, 0.95, puppy); Sp(0.24, eyeM, 2.6, 3.6, -0.55, puppy); Sp(0.12, MAT.dark, 2.8, 3.6, -0.6, puppy);
  const tongue = R(0.4, 0.1, 0.6, M('#ff6f91'), 2.9, 3.0, 0.3, puppy, 0.05); tongue.rotation.z = -0.8; for (let i = 0; i < 3; i++) Sp(0.35, sm, -0.6 + i * 0.8, 3.15, 0.4 - i * 0.5, puppy); }
// cupcake
const cupcake = new THREE.Group(); scene.add(cupcake); const cupIn = new THREE.Group(); cupcake.add(cupIn); {
  const wt = canvasTex(256, 64, (g) => { for (let i = 0; i < 16; i++) { g.fillStyle = i % 2 ? '#ff80ab' : '#ffffff'; g.fillRect(i * 16, 0, 16, 64); } });
  Cy(1.05, 0.8, 1.2, M('#ffffff', { map: wt, roughness: 0.6 }), 0, 0.6, 0, cupIn, 24);
  const fm = M('#ffb3d9', { roughness: 0.35 }); [[1.15, 1.45], [0.9, 1.95], [0.6, 2.4], [0.3, 2.75]].forEach(([r, y]) => { const t = mesh(new THREE.TorusGeometry(r, 0.38, 12, 28), fm); t.rotation.x = Math.PI / 2; t.position.y = y; cupIn.add(t); });
  Sp(0.95, fm, 0, 1.6, 0, cupIn); const ch = Sp(0.36, M('#d50000', { roughness: 0.2 }), 0, 3.2, 0, cupIn); Cy(0.03, 0.03, 0.5, M('#33691e'), 0.1, 3.6, 0, cupIn, 5).rotation.z = -0.3;
  for (let i = 0; i < 26; i++) { const a = hash(i) * 6.283, y = 1.5 + hash(i + 3) * 1.3, r = 1.45 - (y - 1.5) * 0.7; const s = B(0.08, 0.08, 0.28, M(['#ffeb3b', '#40c4ff', '#69f0ae', '#ffffff', '#7c4dff'][i % 5]), Math.cos(a) * r, y, Math.sin(a) * r, cupIn); s.rotation.set(hash(i + 1) * 3, a, hash(i + 2) * 3); } }
// giant mouth (cartoon lips: two thick curved lips, dark opening between them)
const mouth = new THREE.Group(); scene.add(mouth); const jawU = new THREE.Group(), jawL = new THREE.Group(); mouth.add(jawU, jawL);
const mouthHole = mesh(new THREE.CircleGeometry(4.6, 32), M('#3d0a14', { roughness: 0.9 })); mouthHole.position.z = -0.4; mouth.add(mouthHole); {
  const lm = M('#e8334f', { roughness: 0.3 });
  const lipU = mesh(new THREE.TorusGeometry(10, 1.25, 12, 30, 1.0), lm); lipU.rotation.z = Math.PI / 2 - 0.5; lipU.position.y = -10; lipU.scale.set(1, 1, 0.9); jawU.add(lipU);
  for (const sx of [-1, 1]) { const bump = mesh(new THREE.SphereGeometry(1.35, 14, 10), lm); bump.position.set(sx * 1.4, -0.05, 0); bump.scale.set(1.4, 1, 0.9); jawU.add(bump); }
  const lipL = mesh(new THREE.TorusGeometry(10, 1.5, 12, 30, 1.0), lm); lipL.rotation.z = -Math.PI / 2 - 0.5; lipL.position.y = 10; lipL.scale.set(1, 1, 0.95); jawL.add(lipL);
  for (const sx of [-1, 1]) { const c = mesh(new THREE.SphereGeometry(1.25, 12, 10), lm); c.position.set(sx * 4.8, sx > 0 ? -0.4 : -0.6, 0); jawL.add(c); }
  const tm = M('#fffde7', { roughness: 0.3 }), ty = M('#e6d36b', { roughness: 0.5 });
  [-3.0, -1.8, -0.6, 0.7, 2.0, 3.1].forEach((x, i) => { if (i === 2) return; const t = R(1.0 + hash(i) * 0.4, 1.3 + hash(i + 3) * 0.7, 0.7, i % 3 === 1 ? ty : tm, x, -1.5 - Math.abs(x) * 0.0, 0.3, jawU, 0.15); t.rotation.z = (hash(i + 7) - 0.5) * 0.5; });
  [-2.5, -1.1, 0.4, 1.8].forEach((x, i) => { const t = R(1.0 + hash(i + 11) * 0.3, 1.1 + hash(i + 5) * 0.5, 0.7, i === 2 ? ty : tm, x, 1.6, 0.3, jawL, 0.15); t.rotation.z = (hash(i + 2) - 0.5) * 0.5; });
  const tongue = mesh(new THREE.SphereGeometry(2.4, 16, 10), M('#ff7b9c', { roughness: 0.4 })); tongue.scale.set(1.1, 0.4, 0.6); tongue.position.set(0.3, 1.5, -0.2); jawL.add(tongue); jawL.userData.tongue = tongue;
  mouth.traverse(o => { o.castShadow = true; }); }
function mouthOpen(k) { k = Math.max(0, k); jawU.position.y = 0.9 + k * 2.6; jawL.position.y = -1.0 - k * 2.0; const gap = 1.2 + k * 4.6; mouthHole.scale.set(1, Math.max(0.05, gap / 9.2), 1); mouthHole.position.y = (jawU.position.y + jawL.position.y) / 2; }
const like = new THREE.Group(), subBtn = new THREE.Group(); scene.add(like, subBtn); {
  const lt = canvasTex(256, 256, (g) => { g.fillStyle = '#1e88e5'; g.fillRect(0, 0, 256, 256); g.fillStyle = '#fff'; g.beginPath(); g.roundRect(70, 120, 36, 90, 8); g.fill(); g.beginPath(); g.moveTo(116, 120); g.lineTo(150, 50); g.quadraticCurveTo(176, 50, 168, 100); g.lineTo(200, 100); g.quadraticCurveTo(220, 104, 210, 130); g.lineTo(196, 196); g.quadraticCurveTo(190, 210, 170, 210); g.lineTo(116, 210); g.fill(); });
  R(3, 3, 0.8, M('#ffffff', { map: lt }), 0, 0, 0, like, 0.4);
  const stx = canvasTex(512, 160, (g) => { g.fillStyle = '#e53935'; g.fillRect(0, 0, 512, 160); g.fillStyle = '#fff'; g.font = 'bold 84px DejaVu Sans, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('SUBSCRIBE', 256, 84); });
  R(6, 1.9, 0.8, M('#ffffff', { map: stx }), 0, 0, 0, subBtn, 0.3); }
const confetti = []; for (let i = 0; i < 90; i++) { const c = new THREE.Mesh(new THREE.PlaneGeometry(0.35, 0.22), new THREE.MeshBasicMaterial({ color: ['#ff5252', '#ffeb3b', '#40c4ff', '#69f0ae', '#e040fb'][i % 5], side: THREE.DoubleSide })); c.visible = false; scene.add(c); confetti.push(c); }
function confettiAt(x, z, T, h = 16, spread = 16) { confetti.forEach((c, i) => { c.visible = true; const ph = (T * 0.35 + hash(i)) % 1; c.position.set(x + (hash(i + 1) - 0.5) * spread, h - ph * h, z + (hash(i + 2) - 0.5) * spread * 0.6); c.rotation.set(T * 3 + i, T * 2 + i, 0); }); }
const zzz = textSprite('Zzz', { bg: null, color: '#ffffff', stroke: '#1a237e', w: 3 });
const bubble = textSprite('WOOF!', { w: 4.5 }), bubble2 = textSprite('MEOW?', { w: 4.5 }), bubble3 = textSprite('HELLO.', { w: 4.5 }), bubbleHungry = textSprite('STILL HUNGRY!', { w: 6, font: 'bold 72px DejaVu Sans, sans-serif' }), burpTxt = textSprite('BUURRP!', { bg: null, color: '#b2ff59', stroke: '#1b5e20', w: 12, font: 'bold 120px DejaVu Sans, sans-serif' }), chompTxt = textSprite('CHOMP!', { bg: null, color: '#ffeb3b', stroke: '#b71c1c', w: 14, font: 'bold 120px DejaVu Sans, sans-serif' });
const stool = new THREE.Group(); scene.add(stool); Cy(1, 1, 0.3, M('#8d6e63'), 0, 2.1, 0, stool, 16); for (let i = 0; i < 3; i++) Cy(0.1, 0.1, 2, M('#5d4037'), Math.cos(i * 2.1) * 0.7, 1, Math.sin(i * 2.1) * 0.7, stool, 6);
hideAll(stool, bike, tinyCar, gift, suitcase, wallArtPlane, puppy, cupcake, mouth, like, subBtn, zzz, bubble, bubble2, bubble3, bubbleHungry, burpTxt, chompTxt);

// ---------------------------------------------------------------- chalk art library (normalized canvas coords, y down = toward camera)
const wheel = (cx, cy, r) => P.circle(cx, cy, r, 32);
const ART = {
  bike: chalkArt([wheel(0.27, 0.62, 0.15), wheel(0.73, 0.62, 0.15), [[0.27, 0.62], [0.45, 0.38], [0.66, 0.38], [0.73, 0.62]], [[0.45, 0.38], [0.5, 0.62], [0.27, 0.62]], [[0.5, 0.62], [0.66, 0.38], [0.64, 0.28], [0.72, 0.26]], [[0.42, 0.3], [0.5, 0.3]], [[0.45, 0.3], [0.45, 0.38]]], { size: 7, color: '#ffffff' }),
  car: chalkArt([[[0.15, 0.62], [0.15, 0.48], [0.3, 0.46], [0.4, 0.3], [0.65, 0.3], [0.75, 0.46], [0.88, 0.5], [0.88, 0.62], [0.15, 0.62]], wheel(0.3, 0.64, 0.07), wheel(0.72, 0.64, 0.07), [[0.43, 0.34], [0.52, 0.34], [0.52, 0.45], [0.36, 0.45], [0.43, 0.34]]], { size: 2.4, color: '#ffeb3b' }),
  pool: chalkArt([[[0.1, 0.2], [0.9, 0.2], [0.9, 0.8], [0.1, 0.8], [0.1, 0.2]], [[0.75, 0.75], [0.75, 0.6]], [[0.82, 0.75], [0.82, 0.6]]], { size: 18, color: '#80deea' }),
  pancake: chalkArt([P.circle(0.5, 0.5, 0.32, 36), P.circle(0.5, 0.5, 0.18, 24)], { size: 2.4, color: '#ffcc80', lw: 14 }),
  badcake: chalkArt([P.circle(0.5, 0.5, 0.3, 14, 0.7, 4), [[0.38, 0.42], [0.4, 0.46]], [[0.6, 0.4], [0.64, 0.5]]], { size: 2.4, color: '#c5e1a5', lw: 14 }),
  puppy: chalkArt([P.wob([[0.2, 0.55], [0.3, 0.38], [0.6, 0.36], [0.72, 0.5], [0.66, 0.6], [0.22, 0.62], [0.2, 0.55]], 0.06, 2), P.circle(0.78, 0.36, 0.1, 14, 0.6, 9), [[0.26, 0.62], [0.24, 0.8]], [[0.36, 0.62], [0.4, 0.84]], [[0.5, 0.62], [0.47, 0.78]], [[0.6, 0.61], [0.66, 0.82]], [[0.43, 0.62], [0.43, 0.75]], [[0.2, 0.5], [0.08, 0.36]]], { size: 7, color: '#ffffff' }),
  rocket: chalkArt([[[0.5, 0.1], [0.62, 0.3], [0.62, 0.78], [0.38, 0.78], [0.38, 0.3], [0.5, 0.1]], [[0.38, 0.62], [0.26, 0.82], [0.38, 0.78]], [[0.62, 0.62], [0.74, 0.82], [0.62, 0.78]], P.circle(0.5, 0.42, 0.06, 20)], { size: 7, color: '#ffffff', lw: 14 }),
  castle: chalkArt([[[0.15, 0.8], [0.15, 0.3], [0.28, 0.3], [0.28, 0.45], [0.72, 0.45], [0.72, 0.3], [0.85, 0.3], [0.85, 0.8], [0.15, 0.8]], [[0.45, 0.8], [0.45, 0.62], [0.55, 0.62], [0.55, 0.8]], [[0.15, 0.3], [0.215, 0.16], [0.28, 0.3]], [[0.72, 0.3], [0.785, 0.16], [0.85, 0.3]]], { size: 8, color: '#ce93d8', lw: 14 }),
  house: chalkArt([P.wob([[0.2, 0.8], [0.22, 0.4], [0.5, 0.15], [0.8, 0.42], [0.78, 0.8], [0.2, 0.8]], 0.05, 5), P.wob([[0.3, 0.5], [0.4, 0.5], [0.4, 0.6], [0.3, 0.6], [0.3, 0.5]], 0.03, 8), P.wob([[0.58, 0.48], [0.68, 0.5], [0.67, 0.6], [0.57, 0.59], [0.58, 0.48]], 0.03, 1)], { size: 8, color: '#ffffff' }),
  cupcake: chalkArt([[[0.3, 0.5], [0.36, 0.82], [0.64, 0.82], [0.7, 0.5]], P.wob([[0.28, 0.5], [0.3, 0.38], [0.4, 0.3], [0.5, 0.24], [0.6, 0.3], [0.7, 0.38], [0.72, 0.5], [0.28, 0.5]], 0.02, 3), P.circle(0.5, 0.18, 0.05, 16)], { size: 4.5, color: '#ffd54f', lw: 11, glow: '#ffb300' }),
  mouth: chalkArt([P.wob([[0.08, 0.5], [0.25, 0.3], [0.5, 0.35], [0.75, 0.28], [0.92, 0.5], [0.75, 0.75], [0.5, 0.8], [0.25, 0.72], [0.08, 0.5]], 0.05, 6), [[0.12, 0.5], [0.88, 0.5]], [[0.3, 0.5], [0.3, 0.58]], [[0.45, 0.5], [0.46, 0.6]], [[0.6, 0.5], [0.6, 0.57]], [[0.72, 0.5], [0.74, 0.6]], [[0.38, 0.5], [0.37, 0.42]], [[0.55, 0.5], [0.55, 0.41]]], { size: 16, color: '#ffd54f', lw: 12, glow: '#ffb300' }),
};
hideAll(...Object.values(ART));
