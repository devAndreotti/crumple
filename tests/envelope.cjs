// node tests/envelope.cjs [baseURL]: the envelope composition, by pixels. One wax seal (a custom seal replaces the
// built-in one on the flap, none on the body), the folded letter never shows through the body while it rises, and
// the side that comes out of the pocket is the letter's front. Saves screenshots to tests/out/envelope-*.png.
const fs = require('fs');
const { session } = require('./helpers.cjs');
const out = __dirname + '/out/';
fs.mkdirSync(out, { recursive: true });
const fails = [];
const check = (ok, what) => { console.log((ok ? 'ok   ' : 'FAIL ') + what); if (!ok) fails.push(what); };
const TEXT = '# A LETTER\n\n' + 'Every line of this letter is typed in dark ink, from the top of the sheet to the bottom.\n\n'.repeat(6);
// the memoryapartment.com envelope (the seed where a fold used to poke through the body), as reported
const SITE = { type: 'envelope', letter: 'typed', states: ['aged'], burn: 'corner', seed: 323, color: '#ece3cb', seal: { symbol: '17', color: '#8e2a22' }, stamp: { text: 'APTO 17', color: '#a3302a', angle: -8 }, text: TEXT };

(async () => {
  const s = await session(process.argv[2], { defaultViewport: { width: 900, height: 700 } });
  try {
    const p = await s.browser.newPage();
    const errs = [];
    p.on('pageerror', (e) => errs.push(e.message));
    p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
    await p.goto(s.base + '/tests/shapes.html', { waitUntil: 'load', timeout: 120000 });
    await p.waitForFunction('window.__ready === true', { timeout: 60000, polling: 100 });
    // helpers in the page: a frame at progress v with the pose straightened (the envelope faces the camera), and its pixels
    await p.evaluate(() => {
      window.__frame = async (v, hideLetter) => {
        const P = __stage.paper, L = P.letter, lods = L.lods;
        P.pose = [0, 0, 0];
        // the letter drawn with empty meshes: the same frame without it
        if (hideLetter) L.lods = lods.map((l) => l.map((m) => ({ ...m, count: 0 })));
        __stage.setProgress(v);
        const url = __stage.png();
        L.lods = lods;
        const img = new Image();
        await new Promise((r) => { img.onload = r; img.src = url; });
        const c = document.createElement('canvas'); c.width = img.width; c.height = img.height;
        const x = c.getContext('2d'); x.drawImage(img, 0, 0);
        return { url, w: c.width, h: c.height, d: x.getImageData(0, 0, c.width, c.height).data };
      };
      // bounding box of the drawn pixels (the closed envelope is the body alone)
      window.__bbox = ({ w, h, d }) => {
        let x0 = w, y0 = h, x1 = -1, y1 = -1;
        for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (d[(y * w + x) * 4 + 3] > 200) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
        return { x0, y0, x1, y1 };
      };
      // connected blobs of wax-red pixels bigger than minArea
      window.__redBlobs = ({ w, h, d }, minArea) => {
        const red = (i) => d[i * 4 + 3] > 200 && d[i * 4] > 90 && d[i * 4] > d[i * 4 + 1] * 2.2 && d[i * 4] > d[i * 4 + 2] * 2.2;
        const seen = new Uint8Array(w * h);
        let n = 0;
        for (let i = 0; i < w * h; i++) {
          if (seen[i] || !red(i)) continue;
          let area = 0;
          const st = [i]; seen[i] = 1;
          while (st.length) {
            const k = st.pop(); area++;
            const x = k % w, y = (k - x) / w;
            for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
              const xx = x + dx, yy = y + dy, j = yy * w + xx;
              if (xx >= 0 && yy >= 0 && xx < w && yy < h && !seen[j] && red(j)) { seen[j] = 1; st.push(j); }
            }
          }
          if (area >= minArea) n++;
        }
        return n;
      };
      // pixels inside a box where the letter changes the frame (the same frame with and without it)
      window.__letterIn = async (v, b) => {
        const f = await __frame(v), g = await __frame(v, true);
        let n = 0;
        for (let y = b.y0; y <= b.y1; y++) for (let x = b.x0; x <= b.x1; x++) { const k = (y * f.w + x) * 4; if (Math.abs(f.d[k] - g.d[k]) + Math.abs(f.d[k + 1] - g.d[k + 1]) + Math.abs(f.d[k + 2] - g.d[k + 2]) > 40) n++; }
        return { n, url: f.url };
      };
      // pixels in a box matching a test
      window.__count = ({ w, d }, b, test) => {
        let n = 0;
        for (let y = Math.max(0, b.y0); y <= b.y1; y++) for (let x = Math.max(0, b.x0); x <= b.x1; x++) { const k = (y * w + x) * 4; if (d[k + 3] > 200 && test(d[k], d[k + 1], d[k + 2])) n++; }
        return n;
      };
    });
    const save = (url, name) => fs.writeFileSync(`${out}envelope-${name}.png`, Buffer.from(url.split(',')[1], 'base64'));

    // 1. one seal: the custom seal replaces the built-in one; an envelope without seal keeps its own
    for (const [name, cfg] of [['custom-seal', SITE], ['default-seal', { type: 'envelope', seed: 16, text: TEXT }]]) {
      await p.evaluate(async (cfg) => { await __stage.set(cfg, { progress: 0 }); }, cfg);
      const r = await p.evaluate(async (name) => { const f = await __frame(0); return { url: f.url, n: __redBlobs(f, 150) }; }, name);
      save(r.url, name);
      check(r.n === 1, `${name}: closed envelope shows exactly one wax seal (found ${r.n})`);
    }

    // 2. the letter never shows through the body: inside it, the frame is the same with and without the letter.
    // Front side, then flipped (the address side), for the site's envelope and a few more seeds
    const pocket = async (cfg, f, tag) => {
      await p.evaluate(async (cfg, f) => { await __stage.set(cfg, { progress: 0 }); __stage.state.f = f; }, cfg, f);
      const r = await p.evaluate(async () => {
        const body = __bbox(await __frame(0));
        // the body minus a margin (its rim); the letter above the mouth is outside this box
        const mx = Math.round((body.x1 - body.x0) * 0.04), my = Math.round((body.y1 - body.y0) * 0.04);
        const inner = { x0: body.x0 + mx, x1: body.x1 - mx, y0: body.y0 + my, y1: body.y1 - my };
        const res = [];
        for (const v of [0.15, 0.25, 0.35, 0.42]) res.push({ v, ...(await __letterIn(v, inner)) });
        return res;
      });
      for (const { v, n, url } of r) {
        if (n) save(url, `poke-${tag}-${v}`);
        check(n < 20, `${tag}, p = ${v}: the letter does not show through the envelope body (${n} px)`);
      }
    };
    await pocket(SITE, 0, 'site envelope');
    await pocket(SITE, 1, 'site envelope flipped');
    for (const seed of [16, 21, 77]) await pocket({ type: 'envelope', seed, text: TEXT, back: 'P.S. a line on the back' }, 0, `seed ${seed}`);

    // 3. the side that rises out of the pocket is the letter's front, upright. Typed lines are left-aligned with a
    // ragged right end; upside down (the back of a third folded over) they are ragged on the left
    await p.evaluate(async (cfg) => { await __stage.set({ ...cfg, back: 'P.S. A line on the back of the letter, a little\nlonger than the next one\nand a short one.' }, { progress: 0 }); }, SITE);
    const ink = await p.evaluate(async () => {
      const body = __bbox(await __frame(0));
      const f = await __frame(0.42);
      // the strip of letter above the mouth
      const x0 = body.x0 + 12, x1 = body.x1 - 12, y0 = Math.max(0, body.y0 - Math.round((body.y1 - body.y0) * 0.35)), y1 = body.y0 - 6;
      // rows with ink, grouped into text lines (runs of rows): each line's first and last ink column
      const lines = [];
      let cur = null;
      for (let y = y0; y <= y1; y++) {
        let l = -1, r = -1, n = 0;
        for (let x = x0; x <= x1; x++) { const k = (y * f.w + x) * 4; if (f.d[k + 3] > 200 && f.d[k] + f.d[k + 1] + f.d[k + 2] < 170) { n++; if (l < 0) l = x; r = x; } }
        if (n >= 3) { if (!cur) lines.push(cur = { l, r, rows: 0 }); cur.l = Math.min(cur.l, l); cur.r = Math.max(cur.r, r); cur.rows++; } else cur = null;
      }
      const L = lines.filter((q) => q.rows >= 4), range = (a) => Math.max(...a) - Math.min(...a);
      return { url: f.url, lines: L.length, left: range(L.map((q) => q.l)), right: range(L.map((q) => q.r)) };
    });
    save(ink.url, 'letter-rising');
    check(ink.lines >= 2, `the rising letter shows text above the mouth (${ink.lines} lines)`);
    check(ink.left * 2 < ink.right, `its lines are left-aligned, so upright (line starts within ${ink.left} px, ends within ${ink.right} px)`);

    check(!errs.length, 'no page errors' + (errs.length ? ': ' + errs.join(' | ') : ''));
  } finally {
    await s.close();
  }
  if (fails.length) process.exitCode = 1;
})().catch((e) => { console.error('FAIL', e.message); process.exit(1); });
