// ===== TOWN BASE: renderer, helpers, lights, sky, textures, prop builders (Roblox Studio look)
const W = 1080, H = 1920;
const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setSize(W, H); renderer.setPixelRatio(1);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = 1.0;   // flatter, Roblox-Studio-like colour renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
const cam = new THREE.PerspectiveCamera(40, W / H, 0.1, 900);
const M = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.5, ...o });
function B(w, h, d, m, x = 0, y = 0, z = 0, parent = scene) { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); b.castShadow = b.receiveShadow = true; parent.add(b); return b; }
function R(w, h, d, m, x = 0, y = 0, z = 0, parent = scene, r = 0.08) { const b = rbox(w, h, d, m, r); b.position.set(x, y, z); parent.add(b); return b; }
function Cy(rt, rb, h, m, x = 0, y = 0, z = 0, parent = scene, seg = 20) { const c = mesh(new THREE.CylinderGeometry(rt, rb, h, seg), m); c.position.set(x, y, z); parent.add(c); return c; }
function Sp(r, m, x = 0, y = 0, z = 0, parent = scene, seg = 16) { const c = mesh(new THREE.SphereGeometry(r, seg, Math.max(8, seg * 0.6)), m); c.position.set(x, y, z); parent.add(c); return c; }
function canvasTex(w, h, draw, rep = [1, 1]) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...rep); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }
const ease = x => x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x);
const clamp01 = x => Math.max(0, Math.min(1, x));
const lerp = (a, b, k) => a + (b - a) * k;
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const rig = (p, l, fov = 40) => ({ p, l, fov });
const hash = (n) => { const s = Math.sin(n * 127.1) * 43758.5453; return s - Math.floor(s); };
function pop(t, t0 = 0, dur = 0.38) { const k = clamp01((t - t0) / dur); if (k <= 0) return 0.0001; if (k >= 1) return 1; return 1 - Math.pow(1 - k, 3) + Math.sin(k * Math.PI) * 0.35; }
function noiseTex(base, spots, n = 2500, size = 256, rep = [1, 1], sz = 3) { return canvasTex(size, size, (g) => { g.fillStyle = base; g.fillRect(0, 0, size, size);
  for (let i = 0; i < n; i++) { g.fillStyle = spots[i % spots.length]; g.fillRect(hash(i) * size, hash(i + 99) * size, sz * hash(i + 7) + 1, sz * hash(i + 13) + 1); } }, rep); }

// ---------------------------------------------------------------- lights + sky
const hemi = new THREE.HemisphereLight('#cfe4ff', '#6c8a52', 1.15); scene.add(hemi);
const sun = new THREE.DirectionalLight('#ffd9ad', 3.3); sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.04;
Object.assign(sun.shadow.camera, { left: -32, right: 32, top: 32, bottom: -32, near: 1, far: 160 });
scene.add(sun); scene.add(sun.target);
const fill = new THREE.DirectionalLight('#9fc4ff', 0.6); scene.add(fill); scene.add(fill.target);
const glowL = new THREE.PointLight('#ffcf40', 0, 30); scene.add(glowL);
const skyMat = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false,
  uniforms: { top: { value: new THREE.Color('#3f86e0') }, mid: { value: new THREE.Color('#9cc8f2') }, bot: { value: new THREE.Color('#ffd7a6') }, sunDir: { value: V(-0.6, 0.25, -0.75).normalize() } },
  vertexShader: 'varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
  fragmentShader: 'uniform vec3 top; uniform vec3 mid; uniform vec3 bot; uniform vec3 sunDir; varying vec3 vP; void main(){ float h = vP.y; vec3 c = h > 0.18 ? mix(mid, top, smoothstep(0.18, 0.75, h)) : mix(bot, mid, smoothstep(-0.05, 0.18, h)); float s = max(dot(vP, sunDir), 0.0); c += vec3(1.0,0.85,0.6) * (pow(s, 600.0) * 2.5 + pow(s, 12.0) * 0.25); gl_FragColor = vec4(c, 1.0); }' });
const sky = new THREE.Mesh(new THREE.SphereGeometry(600, 32, 16), skyMat); scene.add(sky);
const clouds = new THREE.Group(); scene.add(clouds);
{ const cm = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 1, emissive: '#ffeede', emissiveIntensity: 0.35 });
  for (let c = 0; c < 9; c++) { const g = new THREE.Group(); g.position.set((hash(c) - 0.5) * 420, 70 + hash(c + 3) * 40, -160 - hash(c + 5) * 160);
    for (let i = 0; i < 6; i++) { const s = new THREE.Mesh(new THREE.SphereGeometry(8 + hash(c * 10 + i) * 7, 12, 8), cm); s.position.set((i - 2.5) * 9, hash(i + c) * 5, hash(i * 3 + c) * 6); s.scale.y = 0.6; g.add(s); }
    clouds.add(g); } }
scene.fog = new THREE.Fog('#d9e6f2', 90, 420);
function env({ x = 0, z = 0, sunC = '#ffd9ad', sunI = 3.3, hemiI = 1.15, exp = 1.05, top = '#3f86e0', mid = '#9cc8f2', bot = '#ffd7a6', fog = '#d9e6f2', fogN = 90, fogF = 420, sunOff = [-34, 26, 22] } = {}) {
  sun.position.set(x + sunOff[0], sunOff[1], z + sunOff[2]); sun.target.position.set(x, 0, z); sun.color.set(sunC); sun.intensity = sunI;
  fill.position.set(x + 20, 15, z - 20); fill.target.position.set(x, 0, z);
  hemi.intensity = hemiI; renderer.toneMappingExposure = exp;
  skyMat.uniforms.top.value.set(top); skyMat.uniforms.mid.value.set(mid); skyMat.uniforms.bot.value.set(bot);
  skyMat.uniforms.sunDir.value.set(sunOff[0], sunOff[1] * 0.5, sunOff[2] - 60).normalize();
  sky.position.set(x, 0, z); clouds.position.set(x, 0, z); scene.fog.color.set(fog); scene.fog.near = fogN; scene.fog.far = fogF;
}

// ---------------------------------------------------------------- textures
const TX = {};
TX.grass = noiseTex('#5f9e45', ['#6cae4f', '#558f3d', '#79b85a', '#4e8738'], 5000, 256, [30, 30], 3);
TX.asphalt = canvasTex(256, 256, (g) => { g.fillStyle = '#4b4d52'; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 6000; i++) { const v = 60 + hash(i) * 40; g.fillStyle = `rgb(${v},${v},${v + 4})`; g.fillRect(hash(i + 1) * 256, hash(i + 2) * 256, 2, 2); } }, [3, 40]);
TX.side = canvasTex(256, 256, (g) => { g.fillStyle = '#c9c6bf'; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 2500; i++) { const v = 180 + hash(i) * 40; g.fillStyle = `rgb(${v},${v - 3},${v - 8})`; g.fillRect(hash(i + 1) * 256, hash(i + 2) * 256, 2, 2); } g.fillStyle = '#9d9a93'; g.fillRect(0, 0, 256, 4); g.fillRect(0, 0, 4, 256); }, [1, 40]);
TX.siding = (c) => canvasTex(256, 256, (g) => { g.fillStyle = c; g.fillRect(0, 0, 256, 256); for (let y = 0; y < 256; y += 16) { g.fillStyle = 'rgba(0,0,0,0.14)'; g.fillRect(0, y + 13, 256, 3); g.fillStyle = 'rgba(255,255,255,0.08)'; g.fillRect(0, y, 256, 3); } }, [3, 2]);
TX.stone = canvasTex(256, 256, (g) => { g.fillStyle = '#8f8a84'; g.fillRect(0, 0, 256, 256); let k = 0; for (let y = 0; y < 256; y += 32) for (let x = (y / 32) % 2 * -24; x < 256; x += 48) { const v = 140 + hash(k++) * 70; g.fillStyle = `rgb(${v},${v - 6},${v - 12})`; g.fillRect(x + 3, y + 3, 42, 26); } }, [3, 3]);
TX.brick = canvasTex(256, 256, (g) => { g.fillStyle = '#d8d0c4'; g.fillRect(0, 0, 256, 256); let k = 0; for (let y = 0; y < 256; y += 16) for (let x = (y / 16) % 2 * -16; x < 256; x += 32) { const v = hash(k++); g.fillStyle = `rgb(${160 + v * 40},${70 + v * 25},${55 + v * 20})`; g.fillRect(x + 1, y + 1, 30, 14); } }, [3, 3]);
TX.shingle = (c) => canvasTex(256, 256, (g) => { g.fillStyle = c; g.fillRect(0, 0, 256, 256); let k = 0; for (let y = 0; y < 256; y += 20) for (let x = (y / 20) % 2 * -16; x < 256; x += 32) { g.fillStyle = `rgba(0,0,0,${0.08 + hash(k++) * 0.18})`; g.fillRect(x + 1, y + 1, 30, 18); } }, [4, 3]);
TX.plaza = canvasTex(256, 256, (g) => { g.fillStyle = '#b9b2a6'; g.fillRect(0, 0, 256, 256); let k = 0; for (let y = 0; y < 256; y += 32) for (let x = 0; x < 256; x += 32) { const v = 175 + hash(k++) * 40; g.fillStyle = `rgb(${v},${v - 6},${v - 14})`; g.fillRect(x + 2, y + 2, 28, 28); } }, [20, 20]);
TX.wood = canvasTex(256, 256, (g) => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#b07a4a' : '#a46f41'; g.fillRect(0, i * 32, 256, 32); g.fillStyle = 'rgba(0,0,0,0.2)'; g.fillRect(0, i * 32, 256, 2); } }, [2, 2]);
TX.tile = canvasTex(128, 128, (g) => { g.fillStyle = '#e9f4fb'; g.fillRect(0, 0, 128, 128); g.strokeStyle = '#9ec6dc'; g.lineWidth = 3; for (let i = 0; i <= 128; i += 32) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 128); g.moveTo(0, i); g.lineTo(128, i); g.stroke(); } }, [6, 6]);
TX.poolTile = canvasTex(128, 128, (g) => { g.fillStyle = '#5fc3e4'; g.fillRect(0, 0, 128, 128); g.strokeStyle = '#3d9fc4'; g.lineWidth = 3; for (let i = 0; i <= 128; i += 32) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 128); g.moveTo(0, i); g.lineTo(128, i); g.stroke(); } }, [4, 4]);
TX.garage = canvasTex(128, 128, (g) => { g.fillStyle = '#f2f2f0'; g.fillRect(0, 0, 128, 128); g.fillStyle = 'rgba(0,0,0,0.13)'; for (let y = 0; y < 128; y += 32) g.fillRect(0, y + 29, 128, 3); for (let y = 0; y < 128; y += 32) for (let x = 0; x < 128; x += 32) g.fillRect(x + 4, y + 5, 24, 2); });
const MAT = { grass: M('#ffffff', { map: TX.grass, roughness: 0.95 }), road: M('#ffffff', { map: TX.asphalt, roughness: 0.9 }), walk: M('#ffffff', { map: TX.side, roughness: 0.85 }),
  curb: M('#bdb9b1', { roughness: 0.8 }), white: M('#f4f4f2', { roughness: 0.5 }), glass: M('#8fb8d8', { roughness: 0.08, metalness: 0.35, emissive: '#3c6a92', emissiveIntensity: 0.25 }),
  trunk: M('#6b4a2e', { roughness: 0.9 }), pine: M('#2f6b3a', { roughness: 0.8, flatShading: true }), leaf: M('#5a9e3d', { roughness: 0.8, flatShading: true }), dark: M('#2a2a2e'),
  metal: M('#b9bec6', { metalness: 0.7, roughness: 0.3 }), plaza: M('#ffffff', { map: TX.plaza, roughness: 0.85 }), gold: M('#ffcc33', { metalness: 0.9, roughness: 0.25, emissive: '#ffae00', emissiveIntensity: 0.9 }) };

// ---------------------------------------------------------------- prop builders
function makeTree(x, z, kind = 'round', s = 1, parent = scene) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s); parent.add(g);
  if (kind === 'pine') { Cy(0.35, 0.45, 2.4, MAT.trunk, 0, 1.2, 0, g, 8); for (let i = 0; i < 4; i++) { const c = mesh(new THREE.ConeGeometry(2.6 - i * 0.55, 2.6, 8), MAT.pine); c.position.y = 2.6 + i * 1.5; g.add(c); } }
  else { Cy(0.35, 0.5, 3.6, MAT.trunk, 0, 1.8, 0, g, 8); for (let i = 0; i < 4; i++) { const b = mesh(new THREE.IcosahedronGeometry(1.8 - (i % 2) * 0.3, 1), MAT.leaf); b.position.set(Math.sin(i * 1.7) * 1.1, 4.6 + (i % 3) * 0.7, Math.cos(i * 1.7) * 1.1); g.add(b); } }
  return g;
}
function makeLamp(x, z, parent = scene) { const g = new THREE.Group(); g.position.set(x, 0, z); parent.add(g); Cy(0.12, 0.16, 7, MAT.dark, 0, 3.5, 0, g, 10); R(0.7, 0.5, 0.7, MAT.dark, 0, 7.1, 0, g, 0.08);
  B(0.5, 0.2, 0.5, M('#fff6d8', { emissive: '#ffe9b0', emissiveIntensity: 0.6 }), 0, 6.8, 0, g); return g; }
function makeHouse({ x, z, rot = 0, w = 12, d = 10, h = 7, wall = '#e8e1d3', tex = 'siding', roof = '#5b4b49', trim = '#ffffff', garage = true, door = '#7b3f2a', two = true, sc = 1.8, parent = scene }) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = rot; g.scale.setScalar(sc); parent.add(g);
  const wallM = tex === 'stone' ? M('#ffffff', { map: TX.stone }) : tex === 'brick' ? M('#ffffff', { map: TX.brick }) : M('#ffffff', { map: TX.siding(wall) });
  const hh = two ? h : h * 0.6;
  B(w, hh, d, wallM, 0, hh / 2, 0, g); B(w + 0.3, 0.4, d + 0.3, MAT.white, 0, 0.2, 0, g);
  // gable roof
  const shape = new THREE.Shape(); shape.moveTo(-w / 2 - 0.8, 0); shape.lineTo(w / 2 + 0.8, 0); shape.lineTo(0, w * 0.32); shape.lineTo(-w / 2 - 0.8, 0);
  const rg = new THREE.ExtrudeGeometry(shape, { depth: d + 1.2, bevelEnabled: false }); rg.translate(0, 0, -(d + 1.2) / 2);
  const rm = M('#ffffff', { map: TX.shingle(roof), roughness: 0.85 }); const r = mesh(rg, rm); r.position.y = hh; g.add(r);
  const gab = new THREE.Shape(); gab.moveTo(-w / 2, 0); gab.lineTo(w / 2, 0); gab.lineTo(0, w * 0.3); const gg = mesh(new THREE.ShapeGeometry(gab), wallM); gg.position.set(0, hh, d / 2 + 0.01); g.add(gg);
  Cy(0.0, 0, 0, MAT.white, 0, 0, 0, g); B(1.2, 2.5, 1.2, M('#ffffff', { map: TX.brick }), w * 0.28, hh + w * 0.22, -d * 0.15, g);
  const win = (wx, wy, ww = 2, wh = 2.2) => { B(ww + 0.35, wh + 0.35, 0.2, M(trim), wx, wy, d / 2 + 0.05, g); B(ww, wh, 0.22, MAT.glass, wx, wy, d / 2 + 0.07, g);
    B(0.12, wh, 0.26, M(trim), wx, wy, d / 2 + 0.09, g); B(ww, 0.12, 0.26, M(trim), wx, wy, d / 2 + 0.09, g); B(ww + 0.6, 0.18, 0.5, M(trim), wx, wy - wh / 2 - 0.2, d / 2 + 0.2, g); };
  if (garage) { B(4.6, 3.6, 0.2, M('#ffffff', { map: TX.garage }), w / 2 - 3.2, 1.8, d / 2 + 0.06, g); B(5, 0.35, 0.3, M(trim), w / 2 - 3.2, 3.75, d / 2 + 0.1, g); }
  B(1.6, 3.0, 0.2, M(door), garage ? -1.5 : 0, 1.5 + 0.4, d / 2 + 0.06, g); B(0.18, 0.18, 0.3, MAT.gold, garage ? -1 : 0.5, 1.9, d / 2 + 0.2, g);
  B(2.8, 0.35, 1.4, MAT.walk, garage ? -1.5 : 0, 0.18, d / 2 + 0.7, g);
  win(garage ? -w / 2 + 2 : -w / 2 + 2.2, 2.6); if (!garage) win(w / 2 - 2.2, 2.6);
  if (two) { win(-w / 2 + 2.2, hh - 2.2); win(0, hh - 2.2, 1.6); win(w / 2 - 2.2, hh - 2.2); }
  return g;
}
function makeCar(color = '#c62828', parent = scene) {
  const g = new THREE.Group(); parent.add(g);
  const pm = M(color, { metalness: 0.45, roughness: 0.25 });
  R(3.3, 1.15, 6.6, pm, 0, 1.05, 0, g, 0.35); R(2.9, 1.1, 3.4, MAT.glass, 0, 2.05, -0.3, g, 0.3); R(2.95, 0.22, 3.2, pm, 0, 2.62, -0.3, g, 0.1);
  for (const [x, z] of [[-1.55, 2.1], [1.55, 2.1], [-1.55, -2.1], [1.55, -2.1]]) { const w = mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.45, 18), MAT.dark); w.rotation.z = Math.PI / 2; w.position.set(x, 0.62, z); g.add(w);
    const hub = mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.47, 12), MAT.metal); hub.rotation.z = Math.PI / 2; hub.position.copy(w.position); g.add(hub); }
  for (const s of [-1, 1]) { B(0.7, 0.3, 0.1, M('#fffbe6', { emissive: '#fff2b0', emissiveIntensity: 0.8 }), s * 1.05, 1.25, 3.31, g); B(0.7, 0.25, 0.1, M('#d50000', { emissive: '#ff1744', emissiveIntensity: 0.5 }), s * 1.1, 1.3, -3.31, g); }
  B(2.2, 0.3, 0.12, MAT.metal, 0, 0.75, 3.32, g); B(2.2, 0.3, 0.12, MAT.metal, 0, 0.75, -3.32, g);
  return g;
}
function makeBike(color = '#1e88e5', parent = scene) {
  const g = new THREE.Group(); parent.add(g); const fm = M(color, { metalness: 0.4, roughness: 0.3 });
  for (const z of [-1.15, 1.15]) { const w = mesh(new THREE.TorusGeometry(0.85, 0.09, 8, 28), MAT.dark); w.rotation.y = Math.PI / 2; w.position.set(0, 0.9, z); g.add(w);
    for (let i = 0; i < 6; i++) { const s = mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.65, 4), MAT.metal); s.position.set(0, 0.9, z); s.rotation.x = i * Math.PI / 6; g.add(s); } }
  const tube = (a, b, r = 0.07) => { const d = b.clone().sub(a); const c = mesh(new THREE.CylinderGeometry(r, r, d.length(), 8), fm); c.position.copy(a).add(d.multiplyScalar(0.5)); c.quaternion.setFromUnitVectors(V(0, 1, 0), b.clone().sub(a).normalize()); g.add(c); };
  tube(V(0, 0.9, -1.15), V(0, 1.9, -0.25)); tube(V(0, 0.9, -1.15), V(0, 1.0, 0.2)); tube(V(0, 1.0, 0.2), V(0, 1.9, -0.25)); tube(V(0, 1.0, 0.2), V(0, 2.0, 0.85)); tube(V(0, 1.9, -0.25), V(0, 2.0, 0.85)); tube(V(0, 2.0, 0.85), V(0, 0.9, 1.15));
  R(0.35, 0.12, 0.6, MAT.dark, 0, 2.0, -0.3, g, 0.05); tube(V(-0.5, 2.35, 0.95), V(0.5, 2.35, 0.95), 0.05); tube(V(0, 2.0, 0.85), V(0, 2.35, 0.95), 0.05);
  return g;
}
// sparkle + poof pool
const sparks = []; { const cols = ['#ffffff', '#ffe066', '#7ee8ff', '#ff8ad8', '#a8ff7a']; for (let i = 0; i < 70; i++) { const s = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.22, 0.22), new THREE.MeshBasicMaterial({ color: cols[i % 5] })); s.visible = false; scene.add(s); sparks.push(s); } }
function burst(x, y, z, t, size = 3, n = 40, dur = 0.8) {
  if (t < 0 || t > dur) return; const k = t / dur;
  for (let i = 0; i < n && i < sparks.length; i++) { const s = sparks[i]; s.visible = true; const a = hash(i) * 6.283, e = hash(i + 50) * 1.4 - 0.2, sp = (0.5 + hash(i + 9)) * size;
    s.position.set(x + Math.cos(a) * Math.cos(e) * sp * k, y + Math.sin(e) * sp * k + 1 - k * k * 2, z + Math.sin(a) * Math.cos(e) * sp * k); s.scale.setScalar((1 - k) * (1 + size * 0.1)); s.rotation.set(t * 8 + i, t * 6, 0); }
}
const poofRing = new THREE.Mesh(new THREE.TorusGeometry(1, 0.25, 8, 32), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true })); poofRing.rotation.x = Math.PI / 2; poofRing.visible = false; scene.add(poofRing);
function poof(x, y, z, t, size = 3) { if (t < 0 || t > 0.5) return; poofRing.visible = true; poofRing.position.set(x, y, z); poofRing.scale.setScalar(0.3 + (t / 0.5) * size); poofRing.material.opacity = 1 - t / 0.5; }
// speech bubble / sign sprites
function textSprite(txt, { w = 4, color = '#111', bg = '#ffffff', font = 'bold 110px DejaVu Sans, sans-serif', stroke = null } = {}) {
  const c = document.createElement('canvas'); c.width = 512; c.height = 256; const g = c.getContext('2d');
  if (bg) { g.fillStyle = bg; g.beginPath(); g.roundRect(16, 16, 480, 190, 60); g.fill(); g.beginPath(); g.moveTo(200, 200); g.lineTo(240, 250); g.lineTo(270, 200); g.fill(); g.lineWidth = 8; g.strokeStyle = '#111'; g.beginPath(); g.roundRect(16, 16, 480, 190, 60); g.stroke(); }
  g.font = font; { let px = parseInt(font.match(/(\d+)px/)[1]); while (g.measureText(txt).width > 430 && px > 20) { px -= 4; g.font = font.replace(/\d+px/, px + 'px'); } } g.textAlign = 'center'; g.textBaseline = 'middle'; if (stroke) { g.lineWidth = 14; g.strokeStyle = stroke; g.strokeText(txt, 256, 112); } g.fillStyle = color; g.fillText(txt, 256, 112);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, depthTest: true })); s.scale.set(w, w / 2, 1); s.visible = false; scene.add(s); return s;
}
// ---------------------------------------------------------------- chalk drawings (drawn line by line, then they pop into 3D)
const P = {
  circle: (cx, cy, r, n = 40, wob = 0, seed = 1) => Array.from({ length: n + 1 }, (_, i) => { const a = i / n * 6.283; const rr = r * (1 + (wob ? (hash(i + seed) - 0.5) * wob : 0)); return [cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]; }),
  wob: (pts, amt, seed = 3) => pts.map(([x, y], i) => [x + (hash(i + seed) - 0.5) * amt, y + (hash(i * 7 + seed) - 0.5) * amt]),
};
function chalkArt(paths, { size = 6, color = '#ffffff', lw = 9, glow = null } = {}) {
  const cv = document.createElement('canvas'); cv.width = cv.height = 512; const g = cv.getContext('2d');
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 });
  const pl = new THREE.Mesh(new THREE.PlaneGeometry(size, size), m); pl.rotation.x = -Math.PI / 2; pl.position.y = 0.06; pl.renderOrder = 3; pl.visible = false; scene.add(pl);
  const segs = []; let total = 0; for (const p of paths) for (let i = 1; i < p.length; i++) { const l = Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); segs.push([p[i - 1], p[i], l, i === 1]); total += l; }
  let cur = -1;
  pl.userData.set = (prog, alpha = 1) => { prog = clamp01(prog); const key = Math.round(prog * 200) + alpha.toFixed(2); m.opacity = alpha; if (key === cur) return; cur = key;
    g.clearRect(0, 0, 512, 512); g.lineCap = 'round'; g.lineJoin = 'round';
    for (const pass of [0, 1]) { g.strokeStyle = color; g.globalAlpha = pass ? 0.55 : 1; g.lineWidth = pass ? lw * 0.5 : lw; if (glow) { g.shadowColor = glow; g.shadowBlur = 18; } const off = pass ? 2.5 : 0;
      let left = prog * total; g.beginPath();
      for (const [a, b, l, first] of segs) { if (left <= 0) break; const k = Math.min(1, left / l); if (first) g.moveTo(a[0] * 512 + off, a[1] * 512 + off); g.lineTo((a[0] + (b[0] - a[0]) * k) * 512 + off, (a[1] + (b[1] - a[1]) * k) * 512 + off); left -= l; if (k < 1) break; }
      g.stroke(); }
    g.globalAlpha = 1; g.shadowBlur = 0; tex.needsUpdate = true; };
  pl.userData.tip = (prog) => { prog = clamp01(prog); let left = prog * total; for (const [a, b, l] of segs) { if (left <= l) { const k = left / l; return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]; } left -= l; } const s = segs[segs.length - 1]; return s[1]; };
  return pl;
}
// chalk stick held in a hand
const chalkStick = mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.7, 8), M('#ffffff', { roughness: 0.9 })); chalkStick.visible = false; scene.add(chalkStick);
const goldStick = mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.8, 8), MAT.gold); goldStick.visible = false; scene.add(goldStick);
function holdStick(stick, av) { const hand = av.userData.armR; stick.visible = true; av.updateMatrixWorld(true); const p = hand.localToWorld(V(0, -1.9, 0.15)); stick.position.copy(p); stick.quaternion.copy(hand.getWorldQuaternion(new THREE.Quaternion())); }
