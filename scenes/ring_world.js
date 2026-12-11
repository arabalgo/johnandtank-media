// ===== PART 2 WORLD: the magic ring, the portal gate, gross soup, and SILENT TOWN
const SL = 450;   // Silent Town x
// ---------------------------------------------------------------- props in Draw Town
const mayorHat = mayor.userData.neck.children.slice(2, 5);
const flyHat = new THREE.Group(); scene.add(flyHat); { const hm = M('#222222'); Cy(1.0, 1.0, 0.08, hm, 0, 0, 0, flyHat, 24); Cy(0.62, 0.62, 1.1, hm, 0, 0.55, 0, flyHat, 24); Cy(0.635, 0.635, 0.18, M('#b71c1c'), 0, 0.15, 0, flyHat, 24); }
const eatCar = makeCar('#ff8f00'); eatCar.scale.setScalar(1.45);
const roofCar = makeCar('#ff8f00'); roofCar.scale.setScalar(1.45);
const pockets = [-1, 1].map(s => { const p = R(0.16, 0.6, 0.45, M('#f5f5f5'), s * 1.06, 2.15, 0.15, bobo.userData.body, 0.04); p.visible = false; return p; });
const ringG = new THREE.Group(); scene.add(ringG); { const band = mesh(new THREE.TorusGeometry(0.34, 0.09, 12, 40), M('#ffcc33', { metalness: 0.9, roughness: 0.2, emissive: '#b37400', emissiveIntensity: 0.4 })); ringG.add(band);
  const gem = mesh(new THREE.OctahedronGeometry(0.17), M('#b04dff', { emissive: '#9c27ff', emissiveIntensity: 2.2, roughness: 0.1 })); gem.position.y = 0.42; ringG.add(gem); ringG.userData.gem = gem;
  for (const s of [-1, 1]) { const p = mesh(new THREE.ConeGeometry(0.06, 0.16, 6), M('#ffcc33', { metalness: 0.9, roughness: 0.2 })); p.position.set(s * 0.12, 0.38, 0); p.rotation.z = -s * 0.6; ringG.add(p); } }
const ringLight = new THREE.PointLight('#b04dff', 0, 14); scene.add(ringLight);
const engrave = textSprite('DO NOT TWIST', { bg: null, color: '#ffe9a6', stroke: '#4e2a00', w: 5, font: 'bold 70px DejaVu Sans, sans-serif' });
const dessertTxt = textSprite('DESSERT?', { w: 4.5 });
const hicTxt = textSprite('HIC!', { bg: null, color: '#ffffff', stroke: '#111111', w: 4.5, font: 'bold 120px DejaVu Sans, sans-serif' });
// gross soup
const soup = new THREE.Group(); scene.add(soup); {
  const prof = [[0, 0], [1.4, 0], [1.9, 0.25], [2.25, 0.9], [2.4, 1.55], [2.25, 1.55], [2.05, 0.95], [1.5, 0.35], [0, 0.32]].map(([x, y]) => new THREE.Vector2(x, y));
  const bowl = mesh(new THREE.LatheGeometry(prof, 32), M('#f4f1ea', { roughness: 0.25, side: THREE.DoubleSide })); soup.add(bowl);
  const liquid = mesh(new THREE.CircleGeometry(2.12, 32), M('#7cb342', { roughness: 0.15 })); liquid.rotation.x = -Math.PI / 2; liquid.position.y = 1.3; soup.add(liquid); soup.userData.liquid = liquid;
  for (let i = 0; i < 6; i++) { const b = mesh(new THREE.IcosahedronGeometry(0.28, 0), M('#2e7d32', { flatShading: true })); b.position.set(Math.cos(i * 1.3) * 1.2, 1.35, Math.sin(i * 1.3) * 1.2); liquid.add(b); b.position.set(Math.cos(i * 1.3) * 1.2, Math.sin(i * 1.3) * 1.2, 0.1); }
  const sockTex = canvasTex(64, 128, (g) => { for (let y = 0; y < 128; y += 16) { g.fillStyle = (y / 16) % 2 ? '#ffffff' : '#e53935'; g.fillRect(0, y, 64, 16); } });
  for (const [x, z, r] of [[-0.8, 0.3, 0.5], [0.9, -0.4, -0.6]]) { const sk = new THREE.Group(); sk.position.set(x, 1.3, z); sk.rotation.set(0.3, r, r * 0.6); soup.add(sk);
    R(0.45, 1.6, 0.45, M('#ffffff', { map: sockTex }), 0, 0.6, 0, sk, 0.12); R(0.45, 0.45, 0.9, M('#ffffff', { map: sockTex }), 0, 1.3, 0.25, sk, 0.15); }
  const stinks = []; for (let i = 0; i < 3; i++) { const pts = []; for (let k = 0; k <= 12; k++) pts.push(V(Math.sin(k * 0.9) * 0.35, k * 0.28, 0));
    const st = mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, 0.08, 6), M('#9ccc65', { emissive: '#7cb342', emissiveIntensity: 0.6, transparent: true, opacity: 0.85 })); st.position.set(-1 + i, 1.6, 0); soup.add(st); stinks.push(st); }
  soup.userData.stinks = stinks; }
const goo = []; for (let i = 0; i < 40; i++) { const g = Sp(0.28 + hash(i) * 0.25, M('#8bc34a', { roughness: 0.2, emissive: '#558b2f', emissiveIntensity: 0.3 }), 0, 0, 0, scene, 10); g.visible = false; goo.push(g); }
ART.soup = chalkArt([P.circle(0.5, 0.55, 0.3, 36), P.wob([[0.3, 0.5], [0.4, 0.45], [0.5, 0.52], [0.6, 0.46], [0.7, 0.5]], 0.02, 4), [[0.38, 0.4], [0.36, 0.22], [0.42, 0.18]], [[0.6, 0.42], [0.66, 0.24], [0.72, 0.26]], P.wob([[0.45, 0.2], [0.48, 0.12], [0.45, 0.04]], 0.02, 2)], { size: 7, color: '#ffffff', lw: 12 });
hideAll(flyHat, eatCar, roofCar, ringG, engrave, dessertTxt, hicTxt, soup, ART.soup);

// ---------------------------------------------------------------- portal gate (swirl, or a live view into Silent Town)
const portalRT = new THREE.WebGLRenderTarget(512, 512);
const peekCam = new THREE.PerspectiveCamera(55, 1, 0.1, 400);
const portal = new THREE.Group(); scene.add(portal);
const portalMat = new THREE.ShaderMaterial({ transparent: true, depthWrite: true, side: THREE.DoubleSide,
  uniforms: { time: { value: 0 }, peek: { value: 0 }, view: { value: portalRT.texture } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
  fragmentShader: `uniform float time; uniform float peek; uniform sampler2D view; varying vec2 vUv;
    void main(){ vec2 p = vUv - 0.5; float r = length(p) * 2.0; float a = atan(p.y, p.x);
      float s = sin(a * 3.0 + r * 9.0 - time * 5.0) * 0.5 + 0.5; float s2 = sin(a * 5.0 - r * 14.0 + time * 3.0) * 0.5 + 0.5;
      vec3 c = mix(vec3(0.35, 0.05, 0.6), vec3(0.95, 0.4, 1.0), s); c = mix(c, vec3(0.3, 0.75, 1.0), s2 * 0.45); c += vec3(1.0) * pow(1.0 - r, 3.0) * 0.8;
      vec2 q = vUv + vec2(sin(a * 4.0 + time * 2.0), cos(a * 4.0 + time * 2.0)) * 0.02 * r;
      vec3 v = pow(texture2D(view, q).rgb, vec3(0.6)) * 1.15; float edge = smoothstep(0.55, 0.98, r);
      vec3 col = mix(c, mix(v, c, edge), peek);
      gl_FragColor = vec4(col, 1.0 - smoothstep(0.985, 1.0, r)); }` });
{ const disc = new THREE.Mesh(new THREE.CircleGeometry(6.2, 64), portalMat); portal.add(disc); portal.userData.disc = disc;
  const arch = mesh(new THREE.TorusGeometry(6.6, 0.85, 16, 64), M('#ffffff', { map: TX.stone, roughness: 0.8 })); portal.add(arch);
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; const r = mesh(new THREE.OctahedronGeometry(0.42), M('#d68cff', { emissive: '#b04dff', emissiveIntensity: 1.8 })); r.position.set(Math.cos(a) * 6.6, Math.sin(a) * 6.6, 0.75); portal.add(r); } }
const portalLight = new THREE.PointLight('#c070ff', 0, 60); scene.add(portalLight);
let portalPeek = 0;
function preRender(T) { portalMat.uniforms.time.value = T; portalMat.uniforms.peek.value = portalPeek;
  if (portalPeek > 0 && portal.visible) { portal.visible = false; renderer.setRenderTarget(portalRT); renderer.render(scene, peekCam); renderer.setRenderTarget(null); portal.visible = true; } }
hideAll(portal);

// ---------------------------------------------------------------- SILENT TOWN (x = 450): grey, quiet, stone people
const greyEnv = (z = -15, o = {}) => env({ x: SL, z, sunC: '#dfe3ea', sunI: 1.5, hemiI: 1.35, top: '#7d828c', mid: '#aeb2b9', bot: '#cfd1d5', fog: '#b4b7bd', fogN: 40, fogF: 230, exp: 1.0, sunOff: [-25, 30, 18], ...o });
const greyGrass = M('#ffffff', { map: noiseTex('#8d918a', ['#9a9e97', '#80847e', '#a3a7a0'], 4000, 256, [30, 30], 3), roughness: 1 });
B(120, 0.2, 240, greyGrass, SL, -0.1, -50);
B(14, 0.06, 240, M('#ffffff', { map: TX.asphalt, color: '#a0a0a0', roughness: 0.9 }), SL, 0.02, -50);
for (const s of [-1, 1]) { B(5, 0.4, 240, M('#ffffff', { map: TX.side, color: '#b0b0b0' }), SL + s * 9.5, 0.2, -50); }
const greyWalls = ['#a9a9a9', '#9a9a9a', '#b5b5b5', '#8e8e8e'];
for (let i = 0; i < 6; i++) for (const s of [-1, 1]) makeHouse({ x: SL + s * 30, z: 20 - i * 28, rot: -s * Math.PI / 2, wall: greyWalls[(i + (s > 0 ? 1 : 0)) % 4], tex: (i + s) % 3 === 0 ? 'stone' : 'siding', roof: '#555555', trim: '#c8c8c8', door: '#5a5a5a', garage: (i + s) % 2 === 0, two: i % 3 !== 1 });
function deadTree(x, z, s = 1) { const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s); scene.add(g); const tm = M('#6f6a66', { roughness: 1 });
  Cy(0.3, 0.45, 6, tm, 0, 3, 0, g, 8); for (let i = 0; i < 4; i++) { const b = Cy(0.08, 0.18, 2.6, tm, 0, 0, 0, g, 6); b.position.set(Math.cos(i * 1.7) * 0.6, 4.5 + i * 0.5, Math.sin(i * 1.7) * 0.6); b.rotation.set(Math.sin(i * 1.7) * 0.8, 0, -Math.cos(i * 1.7) * 0.8); } }
for (let i = 0; i < 10; i++) deadTree(SL + (i % 2 ? 1 : -1) * 14.5, 14 - i * 16, 1.2);
for (let i = 0; i < 6; i++) makeLamp(SL + (i % 2 ? 1 : -1) * 11.5, 6 - i * 22);
const tower = B(10, 22, 10, M('#ffffff', { map: TX.stone, color: '#9e9e9e' }), SL, 11, -112);
// the warning sign
const silentSign = new THREE.Group(); scene.add(silentSign); silentSign.position.set(SL + 6, 0, -18); silentSign.rotation.y = -0.35; {
  const tm = M('#6d6058'); B(0.35, 7, 0.35, tm, -3.6, 3.5, 0, silentSign); B(0.35, 7, 0.35, tm, 3.6, 3.5, 0, silentSign);
  const st = canvasTex(1024, 640, (g) => { g.fillStyle = '#e8e2d0'; g.fillRect(0, 0, 1024, 640); g.strokeStyle = '#3a3a3a'; g.lineWidth = 22; g.strokeRect(14, 14, 996, 612);
    g.fillStyle = '#b71c1c'; g.font = 'bold 190px DejaVu Sans, sans-serif'; g.textAlign = 'center'; g.fillText('SHHH!', 512, 215);
    g.fillStyle = '#222'; g.font = 'bold 66px DejaVu Sans, sans-serif'; g.fillText('MAKE A SOUND', 512, 350); g.fillText('AND YOU TURN', 512, 440); g.fillText('TO STONE.', 512, 530); });
  B(8, 5, 0.25, M('#ffffff', { map: st, roughness: 0.9 }), 0, 5.4, 0, silentSign); }
// stone statues
const stoneMat = M('#ffffff', { map: noiseTex('#a7a5a1', ['#b5b3ae', '#96948f', '#8a8884'], 3000, 128, [1, 1], 2), roughness: 0.95 });
const eyeGlowMat = new THREE.MeshBasicMaterial({ color: '#7ff5ff' });
function makeStatue(opts) { const st = makeRbx(opts); st.traverse(o => { if (o.isMesh) { if (o === st.userData.face) { o.material.color.set('#7a7874'); } else o.material = stoneMat; } });
  st.userData.eyes = [-1, 1].map(s => { const e = new THREE.Mesh(new THREE.SphereGeometry(0.17, 10, 8), eyeGlowMat); e.position.set(s * 0.24, 0.68, 0.66); e.visible = false; st.userData.neck.add(e); return e; });
  scene.add(st); return st; }
const STATUES = [
  { s: makeStatue({ hairStyle: 'curly' }), pose: 'scream', p: [-4.5, -22], r: 0.5 },
  { s: makeStatue({ hairStyle: 'spiky', face: { mustache: true } }), pose: 'sneeze', p: [0, -26], r: 0.1 },
  { s: makeStatue({ hairStyle: 'cap' }), pose: 'shoe', p: [4.5, -22], r: -0.5 },
  { s: makeStatue({ hairStyle: 'bun' }), pose: 'wave', p: [-6.5, -34], r: 0.3 },
  { s: makeStatue({ hairStyle: 'tophat' }), pose: 'point', p: [6, -36], r: -0.3 },
  { s: makeStatue({ hairStyle: 'pony' }), pose: 'run', p: [-2, -44], r: 0.2 },
  { s: makeStatue({ hairStyle: 'police' }), pose: 'scream', p: [3, -50], r: -0.2 },
];
function statuePose(o, look = 0, eyes = false) { const st = o.s, u = st.userData; st.visible = true; st.position.set(SL + o.p[0], 0, o.p[1]); st.rotation.set(0, o.r, 0);
  const expr = { scream: 'shocked', sneeze: 'sleepy', shoe: 'happy', wave: 'happy', point: 'smug', run: 'scared' }[o.pose];
  animRbx(st, 1.0, { expr, wave: o.pose === 'wave' ? 1 : 0, point: o.pose === 'point' ? 1 : 0, run: o.pose === 'run' ? 1 : 0, crouch: o.pose === 'shoe' ? 1 : 0 });
  if (o.pose === 'scream') { u.armL.rotation.set(-2.6, 0, 0.5); u.armR.rotation.set(-2.6, 0, -0.5); }
  if (o.pose === 'sneeze') { u.body.rotation.x = -0.35; u.armR.rotation.set(-2.0, 0, -0.6); }
  if (o.pose === 'shoe') { u.armR.rotation.set(-0.4, 0, 0); u.armL.rotation.set(-0.5, 0, 0); }
  u.neck.rotation.y = look; u.eyes.forEach(e => e.visible = eyes); }
// hooded stranger
const hooded = makeRbx({ skin: '#2b2b33', shirt: '#24243a', shirtStyle: 'hoodie', sleeves: 'long', pants: '#17171f', pantsStyle: 'plain', shoes: '#111', hairStyle: 'none' });
{ const hood = mesh(new THREE.SphereGeometry(0.92, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.7), M('#1d1d30', { side: THREE.DoubleSide })); hood.position.set(0, 0.78, -0.12); hood.rotation.x = -0.45; hooded.userData.neck.add(hood);
  const cape = R(2.2, 3.4, 0.2, M('#1d1d30'), 0, 2.6, -0.62, hooded.userData.body, 0.06); hooded.userData.face.visible = false;
  for (const s of [-1, 1]) { const e = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 6), new THREE.MeshBasicMaterial({ color: '#d59bff' })); e.position.set(s * 0.22, 0.72, 0.62); hooded.userData.neck.add(e); }
  const hr = mesh(new THREE.TorusGeometry(0.22, 0.07, 8, 20), M('#d59bff', { emissive: '#b04dff', emissiveIntensity: 2.5 })); hr.position.set(0, -1.85, 0.3); hooded.userData.armR.add(hr); }
scene.add(hooded); hooded.userData.s0 = 1;
hideAll(hooded, ...STATUES.map(o => o.s), ...goo);

function resetR() { silentSign.visible = true; mayorHat.forEach(m => m.visible = true); pockets.forEach(p => p.visible = false); ringLight.intensity = 0; portalLight.intensity = 0; portalPeek = 0;
  portal.rotation.set(0, 0, 0); portal.scale.setScalar(1); soup.userData.liquid.position.y = 1.3; ringG.scale.setScalar(1); ringG.rotation.set(0, 0, 0);
  STATUES.forEach(o => o.s.userData.eyes.forEach(e => e.visible = false)); hooded.position.set(0, 0, 0); hooded.rotation.set(0, 0, 0); eatCar.scale.setScalar(1.45); }
function holdRing(av, up = true) { av.updateMatrixWorld(true); const p = av.userData.armR.localToWorld(V(0, -2.05, 0.35)); ringG.visible = true; ringG.position.copy(p); ringLight.position.copy(p); ringLight.intensity = 6; }
function stinkAnim(T) { soup.userData.stinks.forEach((s, i) => { s.position.y = 1.6 + ((T * 0.8 + i * 0.33) % 1) * 1.2; s.material.opacity = 0.9 * (1 - ((T * 0.8 + i * 0.33) % 1)); s.rotation.y = Math.sin(T * 2 + i) * 0.5; }); }
const sunny = (x, z, o = {}) => day(x, z, { sunOff: [-40, 22, 14], ...o });
const purple = (x, z, o = {}) => env({ x, z, sunC: '#d9a6ff', sunI: 2.2, hemiI: 1.0, top: '#2a0b4a', mid: '#7a3fc2', bot: '#e39cff', fog: '#9b6bc9', fogN: 70, fogF: 320, exp: 1.05, sunOff: [-30, 24, 10], ...o });

const SHOTSR = {
  r_hook(t, T, d) { sunny(0, -20); const zb = -30 + t * 4;
    put(bobo, -1.2, 0, zb, 0); animRbx(bobo, T, { expr: 'scared', run: 1 }); put(reesha, 1.8, 0, zb + 0.8, 0); animFoxRbx(reesha, T, { expr: 'scared', run: 1 });
    put(mouth, 0, 6.5, zb - 13, 0); mouth.scale.setScalar(1.5); mouthOpen(0.4 + Math.abs(Math.sin(T * 6)) * 0.8);
    return { wide: rig(V(2, 5.5, zb + 15), V(0, 5.5, zb - 6), 50), close: rig(V(1.5, 5, zb + 10), V(0, 5, zb - 3), 48) }; },
  r_hat(t, T, d) { sunny(3, -20); const k = clamp01(t / (d * 0.5)); put(mayor, 3, 0, -20, 0); animRbx(mayor, T, { expr: t > d * 0.5 ? 'shocked' : 'happy' }); mayorHat.forEach(m => m.visible = t < d * 0.5);
    put(mouth, 3, lerp(10, 8.2, k), lerp(-26, -21.5, k), 0); mouth.scale.setScalar(1.0); mouthOpen(t < d * 0.45 ? 1.1 : Math.max(0.1, 1.1 - (t - d * 0.45) * 12));
    return { wide: rig(V(8, 7, -6), V(3, 6.8, -21), 50), close: rig(V(6.5, 7, -9.5), V(3, 6.8, -21), 48) }; },
  r_car(t, T, d) { sunny(-3, -26); const k = clamp01(t / (d * 0.55));
    put(eatCar, -4, lerp(0, 6.5, ease(k)), lerp(-26, -29, k), Math.PI / 2); eatCar.scale.setScalar(1.45 * (1 - ease(clamp01((k - 0.5) * 2)) * 0.999)); eatCar.rotation.z = k * 0.8;
    put(mouth, -4, 8.5, -30, 0); mouth.scale.setScalar(1.5); mouthOpen(k < 0.85 ? 1.2 : Math.abs(Math.sin(T * 9)) * 0.4);
    if (t > d * 0.62) { dessertTxt.visible = true; dessertTxt.position.set(-1.2, 15, -29); dessertTxt.scale.set(4.2, 2.1, 1); }
    put(carMan, 3, 0, -18, -0.6); animRbx(carMan, T, { expr: 'shocked' });
    return { wide: rig(V(6, 6.5, -6), V(-2.5, 7, -27), 52), close: rig(V(4, 7, -13), V(-3, 8, -29), 50) }; },
  r_tail(t, T, d) { sunny(0, -12); const z = -16 + t * 6; put(reesha, 0, 0, z, 0); animFoxRbx(reesha, T, { expr: 'scared', run: 1, jump: Math.abs(Math.sin(T * 10)) * 0.6 });
    put(mouth, 0, 3, z - 5.2, 0); mouth.scale.setScalar(0.75); mouthOpen(0.3 + Math.abs(Math.sin(T * 12)) * 1.0);
    const rr = rig(V(9, 3.6, z + 1.5), V(0, 2.8, z - 2), 54); return { shake: rr, wide: rr, close: rr }; },
  r_glare(t, T, d) { sunny(0, -14); put(bobo, 0, 0, -10, Math.PI); animRbx(bobo, T, { expr: 'sad' });
    CROWD.forEach((c, i) => { const a = -0.9 + i * 0.26; put(c, Math.sin(a) * 8, 0, -19 + Math.abs(Math.sin(a)) * 3, -a * 0.8); animRbx(c, T + i, { expr: 'angry' }); }); put(mayor, 0, 0, -17, 0); animRbx(mayor, T, { expr: 'angry' }); mayorHat.forEach(m => m.visible = false);
    return { wide: rig(V(1.2, 5.5, -1.5), V(0, 4, -17), 50), close: rig(V(1, 5, -4.5), V(0, 4.5, -17), 46) }; },
  r_mayor(t, T, d) { sunny(0, -14); put(mayor, 0.5, 0, -17, 0); animRbx(mayor, T, { expr: 'angry', talk: 1, point: 1 }); mayorHat.forEach(m => m.visible = false);
    put(bobo, -1.2, 0, -11, Math.PI - 0.3); animRbx(bobo, T, { expr: 'sad' });
    return { close: rig(V(1.8, 6, -8), V(0.5, 5.6, -17), 44), wide: rig(V(2.5, 6.5, -3), V(0.3, 5, -16), 48) }; },
  r_pocket(t, T, d) { sunny(0, -12); put(bobo, 0, 0, -12, 0); const e = t > d * 0.45; animRbx(bobo, T, { expr: e ? 'shocked' : 'happy' }); pockets.forEach(p => p.visible = e);
    bobo.userData.armL.rotation.set(0.15, 0, 0.35 + Math.sin(T * 14) * 0.1); bobo.userData.armR.rotation.set(0.15, 0, -0.35 - Math.sin(T * 14) * 0.1);
    put(reesha, 2.6, 0, -10.5, -0.4); animFoxRbx(reesha, T, { expr: e ? 'shocked' : 'happy' });
    return { close: rig(V(0.6, 4.6, -3.5), V(0, 3.6, -12), 48), wide: rig(V(2, 5.5, 0), V(0.5, 3.6, -12), 50) }; },
  r_ate_chalk(t, T, d) { sunny(0, -24); put(mouth, 0, 7, -24, 0); mouth.scale.setScalar(1.5); mouthOpen(0.9 + Math.sin(T * 8) * 0.1); mouth.rotation.z = Math.sin(T * 5) * 0.08;
    put(goldStick, 0.3, 7.1, -24.4); goldStick.rotation.set(0, 0, 1.3); glowL.position.set(0, 7.5, -22); glowL.intensity = 40;
    const r = rig(V(2, 7, -12), V(0, 7, -24), 50); return { shake: r, wide: r, close: rig(V(1.5, 7, -15), V(0, 7, -24), 46) }; },
  r_reesha_idea(t, T, d) { sunny(2.5, -12); put(reesha, 2.5, 0, -12, -0.3); animFoxRbx(reesha, T, { expr: 'happy', jump: t > d * 0.3 ? Math.abs(Math.sin(T * 8)) * 0.4 : 0 }); burst(2.5, 4.4, -12, (t * 1.1) % 0.8, 1.8, 20);
    return { close: rig(V(3.6, 3, -5.5), V(2.5, 2.4, -12), 46), wide: rig(V(4.5, 4, -3.5), V(2.5, 2.4, -12), 48) }; },
  r_reesha_idea2(t, T, d) { sunny(1, -12); put(reesha, 2.6, 0, -12, -0.9); animFoxRbx(reesha, T, { expr: 'happy', talk: 1 }); put(bobo, -0.8, 0, -12.6, 0.9); animRbx(bobo, T, { expr: 'happy' });
    put(mouth, -2, 7.5, -28, 0.2); mouth.scale.setScalar(1.2); mouthOpen(0.2 + Math.abs(Math.sin(T * 3)) * 0.2);
    return { wide: rig(V(1, 4.6, -3), V(1, 3.2, -13), 48), close: rig(V(2.2, 3.6, -6.5), V(2.2, 2.6, -12), 46) }; },
  r_draw_soup(t, T, d) { sunny(0, -20); art(ART.soup, 0, -22, clamp01(t / (d * 0.95)));
    put(bobo, 0, 0, -18.4, Math.PI); animRbx(bobo, T, { expr: 'smug', draw: 1 }); holdStick(chalkStick, bobo); put(reesha, 3.2, 0, -19, -2.3); animFoxRbx(reesha, T, { expr: 'happy' });
    return { close: rig(V(1, 5.5, -31), V(0, 2, -20), 48), wide: rig(V(2.5, 10, -34), V(0, 0.8, -21), 48) }; },
  r_soup(t, T, d) { sunny(0, -20); const t0 = d * 0.12; art(ART.soup, 0, -22, 1, Math.max(0, 1 - t * 4));
    put(soup, 0, 0, -22); popIn(soup, 1.6, t, t0, V(0, 2, -22)); stinkAnim(T);
    put(bobo, -2.8, 0, -17.5, 0.5); animRbx(bobo, T, { expr: 'smug' }); bobo.userData.armL.rotation.set(0.2, 0, 0.7); bobo.userData.armR.rotation.set(0.2, 0, -0.7); put(reesha, 3.2, 0, -18.5, -0.6); animFoxRbx(reesha, T, { expr: 'meh' });
    return { wide: rig(V(4, 7.5, -8), V(0, 2.4, -21), 50), close: rig(V(2.5, 5, -12), V(0, 2.6, -21), 48) }; },
  r_noses(t, T, d) { sunny(0, -16); put(soup, 0, 0, -22); soup.scale.setScalar(1.6); stinkAnim(T);
    CROWD.forEach((c, i) => { const a = -0.8 + i * 0.23; put(c, Math.sin(a) * 9, 0, -14 + Math.cos(a) * 1.5, -a * 0.5 + Math.PI); animRbx(c, T + i, { expr: i % 2 ? 'sad' : 'meh' }); c.rotation.y = -a * 0.5; c.userData.armR.rotation.set(-2.5, 0, 0.55); });
    return { wide: rig(V(1.5, 5.5, -1), V(0, 4, -15), 50), close: rig(V(1, 5, -5), V(0, 4.4, -14.5), 48) }; },
  r_slurp(t, T, d) { sunny(0, -24); put(soup, 0, 0, -22); soup.scale.setScalar(1.6); soup.userData.liquid.position.y = lerp(1.3, 0.45, ease(t / d)); stinkAnim(T);
    put(mouth, 0, 4.6, -24.5, 0); mouth.rotation.x = 0.55; mouth.scale.setScalar(1.3); mouthOpen(0.35 + Math.abs(Math.sin(T * 10)) * 0.25);
    return { wide: rig(V(7, 5.5, -11), V(0, 3, -22.5), 50), close: rig(V(5, 4.5, -15), V(0, 3, -22.5), 48) }; },
  r_spit(t, T, d) { sunny(0, -24); put(mouth, Math.sin(T * 40) * 0.25, 7, -26, 0); mouth.scale.setScalar(1.5); mouthOpen(1.35);
    goo.forEach((g, i) => { g.visible = true; const ph = (t * 1.6 + hash(i)) % 1; g.position.set((hash(i + 3) - 0.5) * 9 * ph, 7 + (hash(i + 5) - 0.4) * 6 * ph - ph * ph * 4, -25 + ph * 10); });
    const r = rig(V(2, 6.5, -8), V(0, 7, -25), 52); return { shake: r, wide: r, close: rig(V(1.5, 7, -12), V(0, 7, -25), 50) }; },
  r_items(t, T, d) { sunny(0, -18); put(mouth, 0, 7, -26, 0); mouth.scale.setScalar(1.5); mouthOpen(0.9);
    const arc = (o, k, a, b, h) => { o.visible = k > 0; const kk = clamp01(k); o.position.set(lerp(a.x, b.x, kk), lerp(a.y, b.y, kk) + Math.sin(kk * Math.PI) * h, lerp(a.z, b.z, kk)); };
    const mo = V(0, 7, -25); arc(flyHat, t / (d * 0.4), mo, V(5, 0.1, -12), 5); flyHat.rotation.set(t * 9, 0, t * 6);
    arc(roofCar, (t - d * 0.25) / (d * 0.45), mo, V(-24, 24, -24), 8); roofCar.rotation.set(t * 4, Math.PI / 2, t * 3); roofCar.scale.setScalar(1.45);
    arc(goldStick, (t - d * 0.55) / (d * 0.4), mo, V(1.5, 0.3, -13), 4); goldStick.rotation.set(t * 12, 0, t * 8); if (goldStick.visible) { glowL.position.copy(goldStick.position); glowL.intensity = 25; }
    put(bobo, -2, 0, -10, 0.2); animRbx(bobo, T, { expr: 'shocked' }); put(reesha, 2.2, 0, -9.5, -0.2); animFoxRbx(reesha, T, { expr: 'shocked' });
    return { wide: rig(V(3, 7, 1), V(0, 6, -18), 54), close: rig(V(2, 6.5, -4), V(0, 6, -18), 52) }; },
  r_roof(t, T, d) { sunny(-28, -24); put(roofCar, -34, 18.6 + Math.max(0, 1 - t * 4) * 4, -26, Math.PI / 2); roofCar.rotation.set(0.0, Math.PI / 2, 0.28); roofCar.scale.setScalar(1.45);
    put(mayor, -20, 0, -21, -1.9); animRbx(mayor, T, { expr: 'cry' }); mayor.userData.armL.rotation.set(-2.6, 0, 0.4); mayor.userData.armR.rotation.set(-2.6, 0, -0.4); mayorHat.forEach(m => m.visible = true);
    return { wide: rig(V(-8, 7, -5), V(-28, 12, -25), 54), close: rig(V(-12, 8, -10), V(-28, 14, -25), 52) }; },
  r_ring_land(t, T, d) { sunny(0, -10); const k = clamp01(t / (d * 0.4)); const bounce = t > d * 0.4 ? Math.abs(Math.sin((t - d * 0.4) * 9)) * Math.exp(-(t - d * 0.4) * 5) * 1.2 : 0;
    put(ringG, 0.6, lerp(14, 0.45, k * k) + bounce, -9.2); ringG.rotation.set(t * 6 * (1 - k * 0.8), t * 4, 0); ringG.scale.setScalar(1.3); ringLight.position.copy(ringG.position).add(V(0, 0.6, 0)); ringLight.intensity = 10 + Math.sin(T * 6) * 3;
    if (t > d * 0.4) burst(0.6, 0.6, -9.2, t - d * 0.4, 2, 24);
    put(bobo, 0, 0, -12.5, 0); animRbx(bobo, T, { expr: t > d * 0.4 ? 'shocked' : 'happy', crouch: ease((t - d * 0.6) / 0.4) * 0.6 }); bobo.userData.neck.rotation.x = 0.45;
    return { wide: rig(V(1.8, 1.8, -3), V(0.5, 2.2, -10.5), 52), close: rig(V(1.6, 1.8, -4), V(0.6, 1.6, -10), 50) }; },
  r_ring_hum(t, T, d) { sunny(0, -12); put(bobo, 0, 0, -12, 0); animRbx(bobo, T, { expr: 'happy' }); bobo.userData.armR.rotation.set(-2.1, 0, 0.45); holdRing(bobo);
    ringG.rotation.set(0, Math.sin(T * 2) * 0.3, 0); ringG.userData.gem.scale.setScalar(1 + Math.sin(T * 10) * 0.12); ringLight.intensity = 8 + Math.sin(T * 10) * 4; ringG.scale.setScalar(1.3);
    burst(ringG.position.x, ringG.position.y, ringG.position.z, (t * 0.9) % 0.8, 1, 14);
    return { close: rig(V(0.8, 5.6, -5.8), V(0.3, 5.2, -12), 44), wide: rig(V(1.5, 6, -3.5), V(0.3, 4.8, -12), 48) }; },
  r_mouth_poof(t, T, d) { sunny(0, -24); const k = clamp01((t - d * 0.25) / (d * 0.3));
    put(mouth, 0, 7, -28, 0); mouth.scale.setScalar(1.5 * (1 - ease(k)) + 0.0001); mouth.visible = k < 1; mouthOpen(0.3 + Math.sin(T * 9) * 0.2); mouth.rotation.z = k * 4;
    poof(0, 7, -28, t - d * 0.55, 8); burst(0, 7, -28, t - d * 0.55, 6, 50, 0.9); art(ART.mouth, 0, -28, 1, clamp01((t - d * 0.5) * 2));
    put(bobo, -2, 0, -13, Math.PI - 0.2); animRbx(bobo, T, { expr: 'shocked' }); put(reesha, 2, 0, -12.5, Math.PI + 0.2); animFoxRbx(reesha, T, { expr: 'happy' });
    return { wide: rig(V(3, 10, -4), V(0, 3.5, -26), 52), close: rig(V(2.5, 8, -10), V(0, 4.5, -26), 50) }; },
  r_cheer2(t, T, d) { sunny(0, -12); put(bobo, 0, 0, -12.5, 0); animRbx(bobo, T, { expr: 'happy' }); bobo.userData.armR.rotation.set(-1.6, 0, 0.4); bobo.userData.neck.rotation.x = 0.35; holdRing(bobo);
    CROWD.forEach((c, i) => { const a = -1.2 + i * 0.34; put(c, Math.sin(a) * 7.5, 0, -17 - Math.cos(a) * 2.5, -a * 0.6); animRbx(c, T + i, { expr: 'laugh', cheer: 1 }); }); confettiAt(0, -14, T, 15, 20);
    return { close: rig(V(0.8, 5, -4), V(0, 4.3, -12.5), 46), wide: rig(V(2, 7.5, 2), V(0, 4.5, -14), 50) }; },
  r_ring_macro(t, T, d) { sunny(0, -10); put(ringG, 0, 5, -8); ringG.scale.setScalar(7); ringG.rotation.set(0.15, Math.sin(T * 0.8) * 0.25, 0); ringLight.position.set(0, 7, -4); ringLight.intensity = 30;
    ringG.userData.gem.scale.setScalar(1 + Math.sin(T * 8) * 0.08); engrave.visible = t > d * 0.25; engrave.position.set(0, 2.05, -6.9); engrave.scale.set(5.2, 2.6, 1);
    return { wide: rig(V(0, 5, 3.5), V(0, 4.6, -8), 52), close: rig(V(0, 4.5, 1.5), V(0, 3.8, -8), 50) }; },
  r_twist(t, T, d) { sunny(0, -12); put(bobo, 0, 0, -12, 0); animRbx(bobo, T, { expr: 'smug' }); bobo.userData.armR.rotation.set(-2.1, 0, 0.45); bobo.userData.armL.rotation.set(-2.0, 0, -0.5); holdRing(bobo);
    ringG.rotation.set(0, 0, t > d * 0.3 ? (t - d * 0.3) * 18 : 0); ringG.scale.setScalar(1.3); if (t > d * 0.45) { burst(ringG.position.x, ringG.position.y, ringG.position.z, t - d * 0.45, 4, 50); ringLight.intensity = 40; }
    return { wide: rig(V(1.5, 6, -3.5), V(0.3, 4.8, -12), 48), close: rig(V(0.8, 5.6, -6), V(0.3, 5.2, -12), 44) }; },
  r_sky(t, T, d) { purple(0, -16); put(bobo, 0, 0, -12, 0); animRbx(bobo, T, { expr: 'shocked' }); bobo.userData.neck.rotation.x = -0.5; holdRing(bobo); ringLight.intensity = 15;
    put(reesha, 2.5, 0, -11.5, -0.3); animFoxRbx(reesha, T, { expr: 'shocked', scare: 1 }); CROWD.slice(0, 5).forEach((c, i) => { put(c, -8 + i * 4, 0, -22 - (i % 2) * 2, 0.2 - i * 0.1); animRbx(c, T + i, { expr: 'shocked' }); c.userData.neck.rotation.x = -0.5; });
    return { wide: rig(V(2, 2, -1), V(0, 11, -22), 58), close: rig(V(1.5, 2.5, -4), V(0, 8, -16), 54) }; },
  r_gate(t, T, d) { purple(0, -26); const k = ease(t / (d * 0.7)); put(portal, 0, 7.2 * k, -34); portal.scale.setScalar(0.05 + 0.95 * k); portal.rotation.z = (1 - k) * 3; portalLight.position.set(0, 7, -31); portalLight.intensity = 120 * k;
    burst(0, 1, -34, (t * 0.8) % 0.8, 6, 40); put(bobo, -2, 0, -16, Math.PI); animRbx(bobo, T, { expr: 'shocked' }); bobo.rotation.y = Math.PI - 0.2; put(reesha, 2.2, 0, -15.5, Math.PI + 0.2); animFoxRbx(reesha, T, { expr: 'scared', scare: 1 });
    const r = rig(V(2, 5, -5), V(0, 7, -32), 54); return { shake: r, wide: r, close: rig(V(1.5, 6, -14), V(0, 7.2, -33), 50) }; },
  r_peek(t, T, d) { purple(0, -26); put(portal, 0, 7.2, -34); portalLight.position.set(0, 7, -31); portalLight.intensity = 100; portalPeek = ease(t / (d * 0.6));
    peekCam.position.set(SL, 5, 14); peekCam.lookAt(SL, 4.5, -30); greyEnvLights();
    put(bobo, -2.2, 0, -24, Math.PI); animRbx(bobo, T, { expr: 'shocked' }); put(reesha, 2.2, 0, -23.5, Math.PI); animFoxRbx(reesha, T, { expr: 'shocked' });
    return { wide: rig(V(0.5, 6.5, -12), V(0, 7, -34), 52), close: rig(V(0.4, 7, -18), V(0, 7.2, -34), 50) }; },
  r_peek2(t, T, d) { purple(0, -26); put(portal, 0, 7.2, -34); portalLight.position.set(0, 7, -31); portalLight.intensity = 100; portalPeek = 1;
    peekCam.position.set(SL + Math.sin(t) * 2, 5, 10 - t * 4); peekCam.lookAt(SL, 4.5, -30); STATUES.forEach(o => statuePose(o)); show(silentSign);
    put(bobo, -2.2, 0, -24, Math.PI); animRbx(bobo, T, { expr: 'shocked' }); put(reesha, 2.2, 0, -23.5, Math.PI); animFoxRbx(reesha, T, { expr: 'scared' });
    return { close: rig(V(0.2, 7.2, -20), V(0, 7.2, -34), 48), wide: rig(V(0.5, 6.5, -13), V(0, 7, -34), 52) }; },
  r_noyes(t, T, d) { purple(0, -26); put(portal, 0, 7.2, -36); portalLight.position.set(0, 7, -33); portalLight.intensity = 100;
    put(reesha, 2.4, 0, -26.5, 0); animFoxRbx(reesha, T, { expr: 'angry' }); reesha.userData.neck.rotation.y = Math.sin(T * 14) * 0.5;
    put(bobo, -1.6, 0, -27, 0); animRbx(bobo, T, { expr: 'laugh' }); bobo.userData.neck.rotation.x = t > d * 0.45 ? Math.sin(T * 14) * 0.3 : 0;
    return { wide: rig(V(1, 4.6, -13), V(0.5, 4.5, -28), 50), close: rig(V(0.6, 4, -17.5), V(0.4, 3.6, -27), 46) }; },
  r_suck(t, T, d) { purple(0, -26); put(portal, 0, 7.2, -36); portalLight.position.set(0, 7, -33); portalLight.intensity = 140; const k = ease(t / (d * 0.85));
    put(bobo, lerp(-1.6, -0.3, k), 4.5 * k, lerp(-27, -36, k), k * 8); bobo.scale.setScalar(1 - k * 0.9); animRbx(bobo, T, { expr: 'scared', scare: 1 });
    put(reesha, lerp(2.4, 0.3, k), 4 * k, lerp(-26.5, -36, Math.max(0, k - 0.1)), -k * 9); reesha.scale.setScalar(0.85 * (1 - k * 0.9)); animFoxRbx(reesha, T, { expr: 'scared', scare: 1 });
    burst(0, 7, -35, (t * 1.3) % 0.8, 5, 50);
    const r = rig(V(2, 6, -13), V(0, 6, -34), 52); return { shake: r, wide: r, close: rig(V(1.5, 6, -18), V(0, 6, -34), 50) }; },
  r_land(t, T, d) { greyEnv(-8); put(portal, SL, 15, -8); portal.rotation.x = Math.PI / 2; portal.scale.setScalar(0.6); portalLight.position.set(SL, 12, -8); portalLight.intensity = 60 * Math.max(0, 1 - t / d);
    const fb = clamp01(t / (d * 0.4)), fr = clamp01((t - d * 0.15) / (d * 0.4)); const bb = t > d * 0.4 ? Math.abs(Math.sin((t - d * 0.4) * 10)) * Math.exp(-(t - d * 0.4) * 6) * 1.5 : 0;
    put(bobo, SL - 1.5, lerp(14, 0, fb * fb) + bb, -8, 0.2); bobo.rotation.z = (1 - fb) * 6; animRbx(bobo, T, { expr: fb < 1 ? 'scared' : 'sleepy' });
    put(reesha, SL + 2, lerp(14, 0, fr * fr), -7, -0.3); reesha.rotation.x = (1 - fr) * 5; animFoxRbx(reesha, T, { expr: fr < 1 ? 'scared' : 'shocked' });
    STATUES.slice(0, 3).forEach(o => statuePose(o)); show(silentSign);
    return { wide: rig(V(SL + 3, 4.5, 9), V(SL, 6.5, -8), 56), close: rig(V(SL + 3, 5, 10), V(SL, 7, -8), 56) }; },
  r_quiet(t, T, d) { greyEnv(-20); STATUES.forEach(o => statuePose(o)); show(silentSign); const z = -6 - t * 1.5;
    put(bobo, SL - 1.2, 0, z, 0.1); animRbx(bobo, T, { expr: 'scared', walk: 1 }); bobo.rotation.y = Math.PI + 0.1; put(reesha, SL + 1.6, 0, z + 0.5, Math.PI); animFoxRbx(reesha, T, { expr: 'scared', walk: 1 });
    return { wide: rig(V(SL + 4, 8, 20 - t * 2), V(SL, 4, -26), 50), close: rig(V(SL + 3, 6, 12 - t * 2), V(SL, 3.5, -20), 48) }; },
  r_statues(t, T, d) { greyEnv(-20); STATUES.forEach(o => statuePose(o)); show(silentSign);
    put(bobo, SL - 1, 0, -14, 0.4); animRbx(bobo, T, { expr: 'scared' }); bobo.userData.neck.rotation.y = Math.sin(T * 2.5) * 0.6; put(reesha, SL + 2, 0, -13.5, -0.3); animFoxRbx(reesha, T, { expr: 'scared', scare: 0.5 });
    return { wide: rig(V(SL + 4, 6.5, 4), V(SL, 4, -22), 52), close: rig(V(SL + 2.5, 5, -5), V(SL, 4, -18), 48) }; },
  r_statues2(t, T, d) { greyEnv(-22); STATUES.forEach(o => statuePose(o)); silentSign.visible = false; const k = t / d, x = lerp(-4.5, 4.5, k);
    return { close: rig(V(SL + x, 5.2, -14), V(SL + x, 4, -23), 46), wide: rig(V(SL + x, 5.5, -12), V(SL + x * 0.8, 4, -23), 50) }; },
  r_sign_far(t, T, d) { greyEnv(-15); STATUES.forEach(o => statuePose(o)); show(silentSign); put(bobo, SL - 1.5, 0, -9, Math.PI - 0.5); animRbx(bobo, T, { expr: 'shocked', point: 1 }); put(reesha, SL - 4, 0, -8.5, Math.PI - 0.3); animFoxRbx(reesha, T, { expr: 'shocked' });
    return { wide: rig(V(SL - 4, 5, 0), V(SL + 3, 5, -17), 50), close: rig(V(SL - 3, 5, -2), V(SL + 4, 5.2, -17), 48) }; },
  r_sign(t, T, d) { greyEnv(-15); STATUES.forEach(o => statuePose(o)); show(silentSign);
    return { wide: rig(V(SL + 2, 6, -4), V(SL + 5.5, 5.6, -18), 50), close: rig(V(SL + 4, 5.6, -9.5), V(SL + 6, 5.4, -18), 48) }; },
  r_cover(t, T, d) { greyEnv(-15); STATUES.forEach(o => statuePose(o)); show(silentSign); put(bobo, SL, 0, -14, 0.2); animRbx(bobo, T, { expr: 'scared' }); bobo.userData.armL.rotation.set(-2.5, 0, -0.75); bobo.userData.armR.rotation.set(-2.5, 0, 0.75);
    put(reesha, SL + 2.6, 0, -13, -0.3); animFoxRbx(reesha, T, { expr: 'scared' });
    return { close: rig(V(SL + 0.6, 5, -7), V(SL, 4.6, -14), 44), wide: rig(V(SL + 1.5, 5.5, -4.5), V(SL + 0.5, 4, -14), 48) }; },
  r_breath(t, T, d) { greyEnv(-15); STATUES.forEach(o => statuePose(o)); put(reesha, SL + 2.6, 0, -13, -0.3); animFoxRbx(reesha, T, { expr: 'sleepy' }); reesha.userData.neck.scale.set(1 + Math.sin(T * 9) * 0.04, 1, 1 + Math.sin(T * 9) * 0.04); reesha.userData.body.position.x = Math.sin(T * 40) * 0.03;
    put(bobo, SL, 0, -14, 0.2); animRbx(bobo, T, { expr: 'scared' }); bobo.userData.armL.rotation.set(-2.5, 0, -0.75); bobo.userData.armR.rotation.set(-2.5, 0, 0.75);
    return { wide: rig(V(SL + 3.4, 3, -7), V(SL + 2.4, 2.2, -13), 44), close: rig(V(SL + 3.1, 2.6, -8.5), V(SL + 2.5, 2.1, -13), 42) }; },
  r_hic(t, T, d) { greyEnv(-15); STATUES.forEach(o => statuePose(o)); show(silentSign); const hic = (t > d * 0.12 && t < d * 0.3) || (t > d * 0.6 && t < d * 0.78);
    put(bobo, SL, hic ? 0.8 : 0, -14, 0.2); animRbx(bobo, T, { expr: 'shocked' }); bobo.userData.armL.rotation.set(hic ? -1.2 : -2.5, 0, -0.75); bobo.userData.armR.rotation.set(hic ? -1.2 : -2.5, 0, 0.75);
    hicTxt.visible = hic; hicTxt.position.set(SL + 0.4, 8.4, -13.5); hicTxt.scale.set(4.4, 2.2, 1); put(reesha, SL + 2.6, 0, -13, -0.3); animFoxRbx(reesha, T, { expr: 'shocked', scare: 1 });
    const r = rig(V(SL + 1, 5.2, -6), V(SL, 5, -14), 48); return { shake: r, wide: r, close: rig(V(SL + 0.8, 5.2, -8), V(SL, 5, -14), 46) }; },
  r_eyes(t, T, d) { greyEnv(-20, { sunI: 0.9, hemiI: 0.8, exp: 0.85 }); const k = ease(t / (d * 0.6)); show(silentSign);
    STATUES.forEach(o => { statuePose(o, 0, t > d * 0.25); const dx = (SL) - o.s.position.x, dz = -14 - o.p[1]; o.s.userData.neck.rotation.y = (Math.atan2(dx, dz) - o.r) * k; });
    put(bobo, SL, 0, -14, Math.PI); animRbx(bobo, T, { expr: 'scared', scare: 1 }); bobo.rotation.y = Math.PI + 0.2; put(reesha, SL + 2.4, 0, -13, Math.PI - 0.3); animFoxRbx(reesha, T, { expr: 'scared', scare: 1 });
    const r = rig(V(SL + 4, 6.5, -3), V(SL - 0.5, 4, -27), 54); return { shake: r, wide: r, close: rig(V(SL + 3.5, 6, -6), V(SL - 0.5, 4.2, -26), 52) }; },
  r_hood(t, T, d) { greyEnv(-60, { sunC: '#c9b6e6', sunI: 1.2, top: '#4b3d63', mid: '#8a7aa3', bot: '#c7b2d6', fog: '#9d92ad' }); show(silentSign);
    put(hooded, SL, 22, -110, 0); animRbx(hooded, T, {}); hooded.userData.armR.rotation.set(-1.2, 0, 0.1);
    return { wide: rig(V(SL + 3, 4, -62), V(SL, 21, -110), 40), close: rig(V(SL + 2.5, 26, -101), V(SL, 25, -110), 44) }; },
  r_cta(t, T, d, L) { greyEnv(-15); STATUES.forEach(o => statuePose(o, 0, true)); show(silentSign);
    put(bobo, SL - 1.2, 0, -12, 0.15); animRbx(bobo, T, { expr: L.i === 41 ? 'happy' : 'scared', talk: L.i === 41 ? 1 : 0 }); if (L.i === 41) bobo.userData.armR.rotation.set(-2.6, 0, 0.6);
    put(reesha, SL + 2.2, 0, -11.5, -0.2); animFoxRbx(reesha, T, { expr: L.i === 42 ? 'scared' : 'happy', talk: L.i === 42 ? 1 : 0 });
    const lk = L.i === 41 ? pop(t, 0.5) : 1, sk = L.i === 41 ? pop(t, 1.2) : 1;
    put(like, SL - 2.2, 8.3 + Math.sin(T * 3) * 0.15, -11); like.scale.setScalar(lk * 0.75); like.rotation.y = 0.2; put(subBtn, SL + 1.2, 8.1 + Math.sin(T * 3 + 1) * 0.15, -11); subBtn.scale.setScalar(sk * 0.6); subBtn.rotation.y = -0.15;
    return { close: rig(V(SL + 0.4, 6.4, 3), V(SL + 0.3, 6.4, -12), 50), wide: rig(V(SL + 0.6, 7, 6), V(SL + 0.3, 7, -13), 52) }; },
};
function greyEnvLights() { /* the peek view shares the scene lights; Silent Town is lit by the same sun */ }
