// Render frames [from, to) of a scene page at a fixed fps into a video-only chunk.
// Usage: node render_chunk.js <scene.html> <out.mp4> <fps> <fromFrame> <toFrame>
// Frame k is drawn at t = k / fps, so any split of the frame range gives the same pictures as one full render.
const http = require('http'), fs = require('fs'), path = require('path');
const { spawn } = require('child_process');
const { chromium } = require('playwright');
const [, , page_, out, fpsArg, fromArg, toArg] = process.argv;
const fps = Number(fpsArg), from = Number(fromArg), to = Number(toArg);
const root = path.join(__dirname, 'scenes');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg' };
const server = http.createServer((req, res) => {
  const u = decodeURIComponent(req.url.split('?')[0]);
  const base = u.startsWith('/node_modules/') ? __dirname : root;   // three.js comes from the repo-level npm install
  const p = path.join(base, u);
  if (!p.startsWith(base) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': types[path.extname(p)] || 'application/octet-stream' });
  fs.createReadStream(p).pipe(res);
});
server.listen(0, async () => {
  const port = server.address().port;
  const browser = await chromium.launch({ args: ['--no-sandbox', '--disable-dev-shm-usage', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
  page.on('console', m => { if (m.type() === 'error') console.error('page:', m.text()); });
  page.on('pageerror', e => { console.error('pageerror:', e.message); process.exitCode = 1; });
  await page.goto(`http://127.0.0.1:${port}/${page_}`);
  await page.waitForFunction('window.READY === true', null, { timeout: 120000 });
  const n = to - from;
  const ff = spawn('ffmpeg', ['-y', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', String(fps), '-i', '-',
    '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18', '-pix_fmt', 'yuv420p', '-r', String(fps), '-g', String(fps * 2), out], { stdio: ['pipe', 'ignore', 'inherit'] });
  const t0 = Date.now();
  for (let i = 0; i < n; i++) {
    const t = (from + i) / fps;
    const data = await page.evaluate(t => { window.renderFrame(t); return document.querySelector('canvas').toDataURL('image/jpeg', 0.93); }, t);
    if (!ff.stdin.write(Buffer.from(data.split(',')[1], 'base64'))) await new Promise(r => ff.stdin.once('drain', r));
    if (i % 50 === 0) process.stdout.write(`chunk ${from}-${to}: frame ${i}/${n} (${((Date.now() - t0) / (i + 1)).toFixed(0)} ms/frame)\n`);
  }
  ff.stdin.end();
  await new Promise(r => ff.on('close', r));
  await browser.close(); server.close();
  console.log(`done ${out} ${n} frames in ${((Date.now() - t0) / 1000).toFixed(1)}s`);
});
