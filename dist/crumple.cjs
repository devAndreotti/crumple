var Lt = Object.defineProperty;
var Pn = Object.getOwnPropertyDescriptor;
var An = Object.getOwnPropertyNames;
var In = Object.prototype.hasOwnProperty;
var Cn = (e, n) => {
  for (var t in n)
    Lt(e, t, { get: n[t], enumerable: !0 });
}, _n = (e, n, t, f) => {
  if (n && typeof n == "object" || typeof n == "function")
    for (let r of An(n))
      !In.call(e, r) && r !== t && Lt(e, r, { get: () => n[r], enumerable: !(f = Pn(n, r)) || f.enumerable });
  return e;
};
var Fn = (e) => _n(Lt({}, "__esModule", { value: !0 }), e);

// .build/index.js
var vr = {};
Cn(vr, {
  CrumplePaper: () => ft,
  Renderer: () => Qe,
  SHAPES: () => Nt,
  STATES: () => rt,
  Scene: () => lt,
  Sound: () => se,
  Stage: () => vn,
  TEXTS: () => Ut,
  TYPES: () => Re,
  config: () => Fe,
  normalize: () => je,
  registerPaperType: () => en,
  registerWearState: () => tn,
  version: () => yr
});
module.exports = Fn(vr);

// .build/util.js
var Jt = {};
function ne(e) {
  let n = Math.imul(e | 0, 2654435761) >>> 0 || 1;
  return () => (n ^= n << 13, n >>>= 0, n ^= n >>> 17, n ^= n << 5, n >>>= 0, n / 4294967296);
}
function De(e) {
  let n = Math.imul(e, 1442695041), t = (o, a) => {
    let i = Math.imul(o, 374761393) + Math.imul(a, 668265263) + n | 0;
    return i = Math.imul(i ^ i >>> 13, 1274126177), ((i ^ i >>> 16) >>> 0) / 4294967296;
  }, f = [0, 1, 2, 3].map(() => ({ xi: NaN, yi: NaN, a: 0, b: 0, c: 0, d: 0 })), r = (o, a, i) => {
    let u = Math.floor(o), l = Math.floor(a), p = o - u, d = a - l, m = p * p * (3 - 2 * p), g = d * d * (3 - 2 * d), c = f[i];
    (c.xi !== u || c.yi !== l) && (c.xi = u, c.yi = l, c.a = t(u, l), c.b = t(u + 1, l), c.c = t(u, l + 1), c.d = t(u + 1, l + 1));
    let y = c.a, w = c.b, M = c.c, b = c.d;
    return y + (w - y) * m + (M - y) * g + (y - w - M + b) * m * g;
  };
  return (o, a) => (r(o, a, 0) * 0.5 + r(o * 2, a * 2, 1) * 0.25 + r(o * 4, a * 4, 2) * 0.125 + r(o * 8, a * 8, 3) * 0.0625) / 0.9375;
}
var H = (e, n = 0, t = 1) => Math.min(t, Math.max(n, e)), he = (e) => e * e * (3 - 2 * e), tt = (e, n, t) => e + (n - e) * t, Be = (e) => e < 0.5 ? 4 * e * e * e : 1 - Math.pow(-2 * e + 2, 3) / 2, Ye = (e) => 1 - (1 - e) * (1 - e), Dt = (e) => 0.5 * he(e) + 0.5 * Ye(e), Me = (e) => e, Zt = (e) => 0.35 * he(e) + 0.65 * (1 - Math.pow(1 - e, 3)), Qt = (e) => e * e * (1.6 - 0.6 * e), Ve = (e) => 0.55 * e + 0.45 * he(e), ct = (e) => e.F.shape === 0 ? (n) => 1 - Math.pow(1 - n, 2.3) : Dt, mt = (e) => e.F.shape === 0 ? (n) => 1 - Math.pow(1 - n, 2.2) : Be, Fe = {
  // base URL of the assets folder (textures); detected from the script URL when possible
  assets: /* @__PURE__ */ (() => {
    try {
      let e = document.currentScript && document.currentScript.src;
      if (e && /\/dist\/[^/]+$/.test(e)) return e.replace(/dist\/[^/]+$/, "assets/");
    } catch {
    }
    try {
      if (Jt.url) return new URL("../assets/", Jt.url).href;
    } catch {
    }
    return "assets/";
  })(),
  // prefix for localStorage keys (sound preference, opening counts, burnt papers)
  storagePrefix: "crumple.",
  // load the paper fonts from Google Fonts on demand (set false if the page already ships them)
  googleFonts: !0
}, ve = {
  get(e, n) {
    try {
      let t = localStorage.getItem(Fe.storagePrefix + e);
      return t === null ? n : JSON.parse(t);
    } catch {
      return n;
    }
  },
  set(e, n) {
    try {
      localStorage.setItem(Fe.storagePrefix + e, JSON.stringify(n));
    } catch {
    }
  },
  remove(e) {
    try {
      localStorage.removeItem(Fe.storagePrefix + e);
    } catch {
    }
  }
}, Ee = (e, n, t) => {
  let f = document.createElement("canvas");
  return f.width = e, f.height = n, t && f.getContext("2d", { willReadFrequently: !0 }), f;
}, ie = (e, n) => `rgba(${e[0]},${e[1]},${e[2]},${n})`;
function Ne(e) {
  if (Array.isArray(e) && e.length === 3 && e.every((n) => typeof n == "number" && Number.isFinite(n) && n >= 0 && n <= 1))
    return [e[0], e[1], e[2]];
  if (typeof e == "string") {
    let n = e.trim(), t = /^#?([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/.exec(n);
    if (t) return [parseInt(t[1], 16) / 255, parseInt(t[2], 16) / 255, parseInt(t[3], 16) / 255];
    let f = /^#?([0-9a-fA-F])([0-9a-fA-F])([0-9a-fA-F])$/.exec(n);
    if (f) return [parseInt(f[1] + f[1], 16) / 255, parseInt(f[2] + f[2], 16) / 255, parseInt(f[3] + f[3], 16) / 255];
  }
  return null;
}
function qe(e, n, t) {
  try {
    (e || document).dispatchEvent(new CustomEvent("crumple:" + n, { bubbles: !0, detail: t }));
  } catch {
  }
}
function nt() {
  try {
    return matchMedia("(prefers-reduced-motion: reduce)");
  } catch {
    return null;
  }
}
function Ge(e) {
  if (e === "full") return !1;
  if (e === "reduce" || e === "reduced") return !0;
  let n = nt();
  return !!n && n.matches;
}
function ae(e, n, t, f, r) {
  n.addEventListener(t, f, r), e.push(() => n.removeEventListener(t, f, r));
}
var Ln = { "Special Elite": "Special+Elite", "Courier Prime": "Courier+Prime:wght@400;700", Caveat: "Caveat:wght@500", VT323: "VT323", "Libre Baskerville": "Libre+Baskerville:ital,wght@0,400;0,700;1,400" }, Ot = {};
function Wt(e) {
  return document.fonts ? Promise.all(e.map((n) => {
    if (!Ot[n]) {
      let t = Ln[n], f = t?.split(":")[0].replaceAll("+", " "), r = (i) => {
        try {
          return new URL(i.href).searchParams.getAll("family").some((u) => u.split(":")[0] === f);
        } catch {
          return !1;
        }
      }, a = !t || !Fe.googleFonts || [...document.querySelectorAll("link[rel=stylesheet]")].some(r) ? Promise.resolve() : new Promise((i) => {
        let u = document.createElement("link");
        u.rel = "stylesheet", u.href = "https://fonts.googleapis.com/css2?family=" + t + "&display=swap", u.onload = i, u.onerror = i, setTimeout(i, 4e3), document.head.appendChild(u);
      });
      Ot[n] = a.then(() => Promise.all(["", "bold ", "italic "].map((i) => document.fonts.load(`${i}40px "${n}"`).catch(() => null))));
    }
    return Ot[n];
  })) : Promise.resolve();
}
var ht = {};
function gt(e) {
  return ht[e] || (ht[e] = new Promise((n) => {
    let t = new Image();
    t.crossOrigin = "anonymous", t.onload = () => t.decode ? t.decode().then(() => n(t), () => n(t)) : n(t), t.onerror = () => {
      delete ht[e], n(null);
    }, t.src = e;
  })), ht[e];
}
var He = (e) => gt(Fe.assets + "textures/" + e + ".webp");
function $e(e) {
  try {
    typeof navigator < "u" && "vibrate" in navigator && navigator.vibrate(e);
  } catch {
  }
}

// .build/catalog.js
var Re = {
  typed: { name: "Typewritten sheet", w: 0.84, h: 1.1, color: [0.945, 0.92, 0.865], shape: "ball", font: "Special Elite", size: 42, lineHeight: 62, x: 96, y: 190, ink: [31, 29, 28], typewriter: !0, gsm: 80 },
  notebook: { name: "Notebook page", w: 0.84, h: 1.1, color: [0.955, 0.945, 0.905], shape: "flat", font: "Caveat", size: 56, lineHeight: 52, x: 150, y: 206, ink: [28, 45, 110], hand: !0, gsm: 75 },
  form: { name: "Continuous form", w: 0.92, h: 1, color: [0.95, 0.95, 0.935], shape: "quarters", font: "VT323", size: 46, lineHeight: 64, x: 120, y: 172, ink: [44, 44, 58], typewriter: !0, gsm: 70 },
  receipt: { name: "Thermal receipt", w: 0.42, h: 1.26, color: [0.975, 0.97, 0.955], shape: "roll", font: "VT323", size: 40, lineHeight: 46, x: 36, y: 110, ink: [64, 64, 80], typewriter: !0, fades: !0, gsm: 48, thru: 0.14 },
  ticket: { name: "Theatre ticket", w: 1, h: 0.46, color: [0.93, 0.875, 0.76], shape: "half", font: "Special Elite", size: 38, lineHeight: 52, x: 70, y: 130, ink: [120, 28, 30], card: !0, stub: 0.27, gsm: 250 },
  memo: { name: "Office memo", w: 0.84, h: 1.1, color: [0.965, 0.96, 0.94], shape: "ball", font: "Courier Prime", size: 33, lineHeight: 50, x: 100, y: 330, ink: [25, 25, 30], typewriter: !0, gsm: 75 },
  newspaper: { name: "Newspaper clipping", w: 0.8, h: 1, color: [0.85, 0.84, 0.79], shape: "twist", font: "Libre Baskerville", size: 25, lineHeight: 38, x: 56, y: 330, ink: [28, 28, 28], gsm: 45, thru: 0.08 },
  sticky: { name: "Sticky note", w: 0.5, h: 0.5, color: [0.985, 0.88, 0.38], shape: "half", font: "Caveat", size: 62, lineHeight: 70, x: 50, y: 150, ink: [30, 40, 100], hand: !0, gsm: 75 },
  polaroid: { name: "Instant photo", w: 0.62, h: 0.74, color: [0.975, 0.972, 0.96], shape: "flat", font: "Caveat", size: 50, lineHeight: 54, x: 50, y: 640, ink: [30, 40, 100], hand: !0, card: !0, photo: !0, gsm: 300 },
  envelope: { name: "Sealed envelope", w: 0.9, h: 0.96, body: 0.6, flap: 0.36, color: [0.93, 0.885, 0.79], shape: "envelope", font: "Caveat", size: 46, lineHeight: 50, x: 90, y: 600, ink: [30, 40, 100], hand: !0, gsm: 100 },
  blueprint: { name: "Technical blueprint", w: 0.96, h: 0.72, color: [0.045, 0.145, 0.25], shape: "quarters", font: "Courier Prime", size: 28, lineHeight: 42, x: 64, y: 140, ink: [215, 240, 255], typewriter: !0, gsm: 90 },
  postcard: { name: "Vintage postcard", w: 0.94, h: 0.62, color: [0.96, 0.95, 0.92], shape: "flat", font: "Caveat", size: 44, lineHeight: 50, x: 70, y: 120, ink: [24, 38, 90], hand: !0, card: !0, gsm: 280 },
  punchcard: { name: "IBM 80-col punch card", w: 1.05, h: 0.48, color: [0.96, 0.93, 0.84], shape: "flat", font: "Courier Prime", size: 16, lineHeight: 24, x: 34, y: 24, ink: [25, 25, 25], typewriter: !0, card: !0, gsm: 260 },
  shipping: { name: "Kraft shipping parcel", w: 0.76, h: 1, color: [0.78, 0.65, 0.48], shape: "flat", font: "Courier Prime", size: 36, lineHeight: 48, x: 60, y: 160, ink: [25, 20, 18], typewriter: !0, gsm: 130 },
  kraft: { name: "Kraft paper parcel", w: 0.76, h: 1, color: [0.78, 0.65, 0.48], shape: "flat", font: "Courier Prime", size: 36, lineHeight: 48, x: 60, y: 160, ink: [25, 20, 18], typewriter: !0, gsm: 130 },
  parchment: { name: "Ancient parchment", w: 0.82, h: 1.12, color: [0.91, 0.828, 0.655], shape: "roll", font: "Caveat", size: 50, lineHeight: 54, x: 90, y: 180, ink: [55, 35, 20], hand: !0, gsm: 140 },
  ledger: { name: "Accounting ledger", w: 0.96, h: 0.76, color: [0.92, 0.955, 0.925], shape: "half", font: "Caveat", size: 36, lineHeight: 42, x: 74, y: 198, ink: [20, 35, 75], hand: !0, gsm: 95 },
  carbon: { name: "Carbon duplicate copy", w: 0.84, h: 1.1, color: [0.15, 0.14, 0.21], shape: "quarters", font: "Special Elite", size: 34, lineHeight: 48, x: 74, y: 290, ink: [155, 170, 255], typewriter: !0, carbon: !0, gsm: 42, thru: 0.18 }
}, Nt = { ball: "Crumpled ball", flat: "Flattened crumple", quarters: "Folded in quarters", half: "Folded in half", thirds: "Folded in thirds (letter)", roll: "Rolled up", twist: "Twisted (candy wrapper)", accordion: "Accordion fold", triangle: "Triangle fold" }, rt = { torn: "Torn", burnt: "Burnt", coffee: "Coffee stain", water: "Water stain", prints: "Dirty fingerprints", aged: "Aged", scribbled: "Scribbled", singed: "Singed", wine: "Wine stain", ink: "Ink blot", foxing: "Foxing", tape: "Tape", stamp: "Rubber stamp", faded: "Sun-faded", staple: "Metal staple", grease: "Grease stain", dogear: "Dog-eared corner", damp: "Damp wrinkled relief", creased: "Pocket-creased grid", clip: "Metal paper clip" }, On = ["corner", "edge", "center", "spots"], Ut = {
  typed: `To whoever finds this:

I folded every thought I could not say out loud and left it here.

Read it slowly.

\u2014 A.`,
  notebook: `monday night

could not sleep again.
made a list of things to fix tomorrow.

do not read the rest.`,
  form: `# CONTINUOUS FORM \xB7 LOG
UNIT: 04
STATUS: AWAITING SIGNATURE

READING 01 ..... 0412
READING 02 ..... 0413
READING 03 ..... 0415
READING 04 ..... ERROR`,
  receipt: `# CORNER STORE
# OPEN ALL NIGHT
--------------------
MILK .......... 2.40
BREAD ......... 1.90
CANDLES (2) ... 3.00
BATTERIES ..... 4.50
--------------------
TOTAL ........ 11.80

REGISTER 02
# THANK YOU`,
  ticket: `# THE GRAND THEATRE
EVENING PERFORMANCE
ROW C \xB7 SEAT 12

admit one`,
  memo: `# INTERNAL MEMO
TO: [[research team]]
FROM: management
RE: the new project

Details of the project [[must not be shared]] before launch. Deliver the report by Friday.

Further tests continue next week.`,
  newspaper: `# FOG STAYS FOR A THIRD DAY
Residents woke yesterday to the same thick fog that has covered the harbor since Monday. Ferries kept to their schedule, guided only by the lighthouse.

The weather office expects clear skies by the weekend. Until then, the old foghorn will keep sounding every few minutes, day and night.`,
  sticky: `do not forget
to water
the plants

\u2014 me`,
  polaroid: "summer, last day",
  envelope: `Dear friend,

I kept this letter in a drawer for a whole year before sending it.

Read it, then let it go.

\u2014 yours`,
  blueprint: `# AQUILA HYDRAULIC VALVE
SYSTEM SPECIFICATION REV 4

DESIGN PRESSURE: 420 BAR
TEST PRESSURE: 630 BAR
FLANGE SPEC: ANSI CLASS 2500

NOTE 1: ALL DIMENSIONS IN MM.
NOTE 2: DEBURR AND BREAK SHARP EDGES 0.5MM MAX.
NOTE 3: 100% RADIOGRAPHIC EXAMINATION REQUIRED ON PRESSURE WELDS.`,
  postcard: `Greetings from the coast!

The sea breeze has been gentle and the days quiet.
Found this old viewpoint overlooking the rocky lighthouse.
Wish you were here.

\u2014 Elena`,
  punchcard: "00100  IDENTIFICATION DIVISION. CRUMPLE-SYSTEM IBM 7094.",
  shipping: `# PRIORITY CARGO DISPATCH
TRACKING: BR-9042-CRUMPLE
DESTINATION: SECTOR 4-ALPHA

CONTENTS: PRECISION OPTICS & TOOLS
HANDLE WITH UTMOST CARE \xB7 DO NOT CRUSH
WEIGHT: 2.35 KG \xB7 CUSTOMS CLEARED`,
  kraft: `# PRIORITY CARGO DISPATCH
TRACKING: BR-9042-CRUMPLE
DESTINATION: SECTOR 4-ALPHA

CONTENTS: PRECISION OPTICS & TOOLS
HANDLE WITH UTMOST CARE \xB7 DO NOT CRUSH
WEIGHT: 2.35 KG \xB7 CUSTOMS CLEARED`,
  parchment: `In nomine veritatis,

We hereby affirm the ancient concord sealed across the waters. Let neither the turning of centuries nor the embers of flame erase what was pledged in this hall.

Anno Domini 1492`,
  ledger: `12 OCT   STEAMSHIP CARGO FREIGHT ....... 108   1,420.00          1,420.00
15 OCT   HARBOR DOCKAGE DUES ........... 109             115.50  1,304.50
18 OCT   BUNKER COAL REFUELING ......... 110             480.00    824.50
24 OCT   WAREHOUSE STEVEDORING ......... 111             210.00    614.50
29 OCT   BALANCE CARRIED FORWARD ....... 112                       614.50`,
  carbon: `# DUPLICATE COPY \xB7 VOUCHER \u2116 049182

PAYEE: MARITIME LOGISTICS DEPT
CHARGE CODE: ACCT-9042-ALPHA
SUM: $ 1,420.00 (ONE THOUSAND FOUR HUNDRED TWENTY DOLLARS)

VERIFIED BY AUDIT COMMITTEE \xB7 SECOND COPY RETAINED`,
  fax: `# INCOMING TRANSMISSION \xB7 TELEFAX G3
FROM: TELECOM OPERATOR 09
DATE: 30 OCT 2026  23:41:02 UTC

DISPATCH ACKNOWLEDGED. ALL CIRCUITS CLEAR.`,
  cyanotype: `# HERBARIUM SPECIMEN \u2116 408
FERN (PTERIDOPHYTA)

SOLAR CONTACT PRINT \xB7 PRUSSIAN BLUE
EXPOSURE: 18 MIN MIDDAY SUN`,
  manuscript: `Anno Domini MCCLIV

In hoc volumine continentur secreta antiquorum scriptorum.`,
  market: `# CENTRAL MARKET \xB7 SLIP 1094
----------------------------
SODA 2L ............ 4.50
BREAD 500G ......... 3.20
COFFEE 250G ........ 8.90
----------------------------
TOTAL .............. 16.60

CODE: 789100029481
THANK YOU FOR SHOPPING!`
}, Dn = `A. Reader
12 Paper Lane
Foldtown`, Bt = ["never", "again", "always", "not yet", "once more", "still"], yt = {};
function en(e, n) {
  if (Re[e]) throw new Error(`Paper type "${e}" already exists`);
  Re[e] = n;
}
function tn(e, n) {
  if (rt[e]) throw new Error(`Wear state "${e}" already exists`);
  rt[e] = n.name, n.apply && (yt[e] = n.apply);
}
var bt = (e, n) => Object.prototype.hasOwnProperty.call(e, n);
function je(e = {}) {
  (!e || typeof e != "object") && (e = {});
  let n = bt(Re, e.type) ? e.type : "typed", t = Re[n], f = typeof e.stamp == "string" && e.stamp.trim() ? e.stamp.trim() : e.stamp && typeof e.stamp == "object" ? {
    text: typeof e.stamp.text == "string" && e.stamp.text.trim() ? e.stamp.text.trim() : "RECEIVED",
    ...typeof e.stamp.color == "string" && e.stamp.color.trim() ? { color: e.stamp.color.trim() } : {},
    ...typeof e.stamp.angle == "number" && Number.isFinite(e.stamp.angle) ? { angle: e.stamp.angle } : {},
    ...["center", "left", "right"].includes(e.stamp.align) ? { align: e.stamp.align } : {}
  } : "RECEIVED", r = {
    id: e.id || n,
    type: n,
    shape: n === "envelope" ? "envelope" : bt(Nt, e.shape) ? e.shape : t.shape,
    states: (Array.isArray(e.states) ? e.states : []).filter((o) => bt(rt, o)),
    text: typeof e.text == "string" ? e.text : Ut[n] || "",
    back: typeof e.back == "string" ? e.back : "",
    seed: Number.isFinite(e.seed) ? Math.trunc(e.seed) : 7,
    // 0 is a valid seed (rng starts from 1 either way)
    open: e.open === "drag" ? "drag" : "auto",
    hiddenInk: typeof e.hiddenInk == "string" ? e.hiddenInk : "",
    burnAfterReading: !!e.burnAfterReading,
    burn: On.includes(e.burn) ? e.burn : "corner",
    image: e.image || "",
    address: typeof e.address == "string" ? e.address : Dn,
    letter: bt(Re, e.letter) && e.letter !== "envelope" ? e.letter : "typed",
    // the word of the 'stamp' state (drawn in capitals)
    stamp: f
  };
  if (Number.isFinite(e.gsm) && (r.gsm = e.gsm), Number.isFinite(e.weight) && (r.weight = e.weight), Number.isFinite(e.thickness) && (r.thickness = e.thickness), Number.isFinite(e.thru) && (r.thru = e.thru), e.color !== void 0 && Ne(e.color) && (r.color = e.color), typeof e.watermark == "string" && e.watermark.trim())
    r.watermark = e.watermark.trim();
  else if (e.watermark && typeof e.watermark == "object") {
    let o = {};
    typeof e.watermark.text == "string" && e.watermark.text.trim() && (o.text = e.watermark.text.trim()), typeof e.watermark.symbol == "string" && e.watermark.symbol.trim() && (o.symbol = e.watermark.symbol.trim()), (o.text || o.symbol) && (r.watermark = o);
  }
  if (e.seal && typeof e.seal == "object") {
    let o = {};
    typeof e.seal.symbol == "string" && e.seal.symbol.trim() && (o.symbol = e.seal.symbol.trim()), typeof e.seal.color == "string" && e.seal.color.trim() ? o.color = e.seal.color.trim() : Array.isArray(e.seal.color) && e.seal.color.length === 3 && e.seal.color.every((a) => typeof a == "number" && Number.isFinite(a) && a >= 0 && a <= 1) && (o.color = [e.seal.color[0], e.seal.color[1], e.seal.color[2]]), (o.symbol !== void 0 || o.color !== void 0) && (r.seal = o);
  }
  return typeof e.wearIntensity == "number" && Number.isFinite(e.wearIntensity) && (r.wearIntensity = Math.max(0, Math.min(2, e.wearIntensity))), e.rich && typeof e.rich == "object" && (r.rich = e.rich), r;
}

// .build/fields.js
function vt(e, n, t) {
  let f = ne(e.seed), r = () => f() < 0.5 ? -1 : 1, o = e.w / 2, a = e.h / 2, i = new Float32Array(n * t), u = n / e.w, l = t / e.h, p = (b, s, E) => Math.abs(b) < 1e-12 ? Math.abs(s) < E + 1e-9 ? [-1 / 0, 1 / 0] : [1 / 0, -1 / 0] : [Math.min((-E - s) / b, (E - s) / b), Math.max((-E - s) / b, (E - s) / b)], d = (b, s, E, k, I, L) => {
    L === void 0 && (L = f() * Math.PI), k === void 0 && (k = (f() * 2 - 1) * o, I = (f() * 2 - 1) * a);
    let R = Math.cos(L), U = Math.sin(L), z = Math.abs(R) * b + s, A = Math.abs(U) * b + s, N = Math.max(0, Math.floor((k - z + o) * u)), X = Math.min(n - 1, Math.ceil((k + z + o) * u)), J = Math.max(0, Math.floor((I - A + a) * l)), W = Math.min(t - 1, Math.ceil((I + A + a) * l)), Se = Math.min(0.08, b);
    for (let ye = J; ye <= W; ye++) {
      let ce = (ye + 0.5) / l - a - I, [le, fe] = p(-U, ce * R, s), [Le, ze] = p(R, ce * U, b), Ue = Math.max(le, Le), S = Math.min(fe, ze), v = Math.max(N, Math.floor((Ue + o + k) * u - 1.5)), C = Math.min(X, Math.ceil((S + o + k) * u + 0.5));
      for (let Y = v; Y <= C; Y++) {
        let O = (Y + 0.5) / u - o - k, K = Math.abs(-O * U + ce * R);
        if (K >= s) continue;
        let _ = Math.abs(O * R + ce * U);
        _ >= b || (i[ye * n + Y] += E * (1 - K / s) * Math.min(1, (b - _) / Se));
      }
    }
  }, m = e.shape === "quarters" || e.shape === "half" || e.shape === "thirds" || e.shape === "accordion" || e.shape === "triangle", g = m ? 0.18 : e.shape === "roll" ? 0.45 : e.shape === "twist" ? 0.55 : 1, c = m ? 0.35 : e.shape === "roll" || e.shape === "twist" ? 0.6 : 1;
  e.card && (g *= 0.5, c *= 0.5), e.shape === "envelope" && (g = 0.08, c = 0.25);
  let y = e.w * e.h / (0.84 * 1.1);
  for (let b = 0; b < Math.round(8 * g * y); b++) d(2, 0.08 + f() * 0.1, r() * (0.8 + f() * 0.4) * c);
  for (let b = 0; b < Math.round(46 * g * y); b++) d(0.1 + f() * 0.28, 0.035 + f() * 0.05, r() * (0.45 + f() * 0.4) * c);
  for (let b = 0; b < Math.round(150 * g * y); b++) d(0.03 + f() * 0.1, 0.01 + f() * 0.025, r() * (0.2 + f() * 0.35) * c);
  if (e.shape === "twist")
    for (let b of [-1, 1]) for (let s = 0; s < 26; s++) d(0.12 + f() * 0.3, 0.012 + f() * 0.02, r() * (0.5 + f() * 0.5), b * o * (0.6 + f() * 0.36), (f() * 2 - 1) * a, Math.PI / 2 + b * (0.5 + f() * 0.35));
  if ((e.shape === "half" || e.shape === "quarters") && d(2, 0.022, 0.6, 0, 0, Math.PI / 2), e.shape === "quarters" && d(2, 0.022, -0.55, 0, 0, 0), e.shape === "thirds" && (d(2, 0.02, 0.55, 0, -e.h / 6 * 1.08, 0), d(2, 0.02, -0.55, 0, e.h / 6, 0)), e.shape === "accordion") {
    let b = e.w / 6;
    d(2, 0.02, 0.55, -b, 0, Math.PI / 2), d(2, 0.02, -0.55, 0, 0, Math.PI / 2), d(2, 0.02, 0.55, b, 0, Math.PI / 2);
  }
  e.shape === "triangle" && (d(2, 0.022, 0.6, 0, 0, Math.PI / 4), d(2, 0.022, -0.55, 0, 0, -Math.PI / 4)), e.shape === "envelope" && d(2, 0.02, 0.5, 0, e.foldY, 0);
  let w = Array.isArray(e.states) ? e.states : [];
  if (w.includes("creased"))
    for (let b = 0; b < 90; b++) d(0.04 + f() * 0.12, 8e-3 + f() * 0.015, r() * (0.3 + f() * 0.35));
  if (w.includes("damp")) {
    let b = De(e.seed * 3 + 17);
    for (let s = 0; s < t; s++) {
      let E = (s + 0.5) / l - a;
      for (let k = 0; k < n; k++) {
        let I = (k + 0.5) / u - o;
        i[s * n + k] += Math.sin((I * 2.2 + E) * 18) * 0.18 + (b(I * 8, E * 8) - 0.5) * 0.22;
      }
    }
  }
  let M = 1e-6;
  for (let b = 0; b < i.length; b++) Math.abs(i[b]) > M && (M = Math.abs(i[b]));
  for (let b = 0; b < i.length; b++) i[b] /= M;
  return i;
}
function Tt(e, n, t) {
  let f = De(e.seed * 7 + 11), r = ne(e.seed * 5 + 3), o = Math.hypot(n, t), a = new Float32Array(n * t), i = (l) => {
    for (let p = 0; p < t; p++) for (let d = 0; d < n; d++) a[p * n + d] = l(d, p);
  }, u = e.form || "corner";
  if (u === "edge") {
    let l = Math.floor(r() * 3);
    i((p, d) => (l === 0 ? t - d : l === 1 ? p : n - p) / (o * 1.6) + (f(p * 0.05, d * 0.05) - 0.5) * 0.35);
  } else if (u === "center") {
    let l = n * (0.3 + 0.4 * r()), p = t * (0.3 + 0.4 * r());
    i((d, m) => Math.hypot(d - l, m - p) / (o * 0.7) + (f(d * 0.04, m * 0.04) - 0.5) * 0.3);
  } else if (u === "spots") {
    let l = 3 + Math.floor(r() * 4), p = [];
    for (let d = 0; d < 200 && p.length < l; d++) {
      let m = n * (0.12 + 0.76 * r()), g = t * (0.12 + 0.76 * r());
      p.every((c) => Math.hypot(c[0] - m, c[1] - g) > o * 0.2) && p.push([m, g]);
    }
    i((d, m) => {
      let g = 1 / 0;
      for (let c = 0; c < p.length; c++) g = Math.min(g, Math.hypot(d - p[c][0], m - p[c][1]));
      return g / (o * 0.5) + (f(d * 0.05, m * 0.05) - 0.5) * 0.1;
    });
  } else if (u === "singed")
    i((l, p) => Math.min(l, n - 1 - l, p, t - 1 - p) / (o * 0.5) + (f(l * 0.03, p * 0.03) - 0.5) * 0.12);
  else {
    let l = e.seed % 4, p = l & 1 ? n : 0, d = l & 2 ? t : 0;
    i((m, g) => Math.sqrt((m - p) * (m - p) + (g - d) * (g - d)) / o + (f(m * 0.02, g * 0.02) - 0.5) * 0.32);
  }
  return a;
}

// .build/worker.js
var Et = /* @__PURE__ */ (() => {
  let e, n = 0, t = /* @__PURE__ */ new Map();
  function f() {
    try {
      let o = [ne, De, vt, Tt].map((a) => a.toString()).join(`
`) + `
onmessage = (e) => { const { id, name, args } = e.data; const r = name === 'creases' ? ${vt.name}(...args) : ${Tt.name}(...args); postMessage({ id, r }, [r.buffer]); };`;
      e = new Worker(URL.createObjectURL(new Blob([o], { type: "text/javascript" }))), e.onmessage = (a) => {
        let i = t.get(a.data.id);
        t.delete(a.data.id), i && (clearTimeout(i.t), i(a.data.r));
      }, e.onerror = () => {
        let a = [...t.values()];
        t.clear(), e = null, a.forEach((i) => {
          clearTimeout(i.t), i.redo();
        });
      };
    } catch {
      e = null;
    }
  }
  let r = (o, a) => o === "creases" ? vt(...a) : Tt(...a);
  return {
    run(o, a) {
      if (e === void 0 && f(), !e) return Promise.resolve(r(o, a));
      let i = ++n, u = new Promise((p) => {
        let d = (m) => p(m);
        d.redo = () => p(r(o, a)), t.set(i, d);
      });
      e.postMessage({ id: i, name: o, args: a });
      let l = t.get(i);
      return l.t = setTimeout(() => {
        t.delete(i) && l.redo();
      }, 2e4), u;
    }
  };
})();

// .build/print.js
var St = 1070;
function Nn(e) {
  return e.split(`
`).map((n) => {
    let t = !1;
    n.startsWith("# ") && (t = !0, n = n.slice(2));
    let f = [], r = /~~(.+?)~~(?:\{(.+?)\})?|\[\[(.+?)\]\]|(\S+)/g, o;
    for (; o = r.exec(n); )
      o[1] !== void 0 ? f.push({ t: o[1], kind: "strike", fix: o[2] || "" }) : o[3] !== void 0 ? f.push({ t: o[3], kind: "redact" }) : f.push({ t: o[4], kind: "w" });
    return { head: t, toks: f };
  });
}
var Un = (e, n, t) => `${n && !e.hand ? "bold " : ""}${Math.round(t)}px "${e.font}", "Courier Prime", monospace`, Bn = (e) => [e[0] + (200 - e[0]) * 0.4 + 8, e[1] + (170 - e[1]) * 0.3 + 4, e[2] + (120 - e[2]) * 0.3 - 4].map(Math.round);
function qn(e, n, t, f, r, o, a) {
  let i = Nn(f), u = n.states.includes("faded") ? Bn(t.ink) : t.ink;
  if (n.states.includes("scribbled") && !i.some((w) => w.toks.some((M) => M.kind === "strike"))) {
    let w = [];
    i.forEach((M) => M.toks.forEach((b) => {
      b.kind === "w" && b.t.replace(/\W/g, "").length >= 4 && w.push(b);
    }));
    for (let M = 0; M < 2 && w.length; M++) {
      let b = w.splice(Math.floor(a() * w.length), 1)[0];
      b.kind = "strike", b.fix = Bt[Math.floor(a() * Bt.length)];
    }
  }
  let l = H(1 - o * 0.34), p = r.cols || 1, d = (r.w - (p - 1) * 40) / p, m = 0, g = r.y, c = r.y + r.h, y = De(n.seed + 5);
  return i.forEach((w) => {
    let M = w.head ? t.size * (r.headK || 1.35) : t.size, b = w.head ? t.lineHeight * (r.headK || 1.35) : t.lineHeight;
    e.font = Un(t, w.head, M);
    let s = e.measureText(" ").width, E = w.head && r.headFull ? r.w : d, k = [[]], I = 0;
    if (w.toks.forEach((L) => {
      let R = e.measureText(L.t).width;
      I > 0 && I + s + R > E && (k.push([]), I = 0), k[k.length - 1].push({ ...L, tw: R }), I += (I > 0 ? s : 0) + R;
    }), !w.toks.length) {
      g += b * 0.7;
      return;
    }
    k.forEach((L) => {
      g > c && m < p - 1 && !(w.head && r.headFull) && (m++, g = r.colY || r.y);
      let R = L.reduce((A, N) => A + N.tw, 0) + s * (L.length - 1), U = r.x + (w.head && r.headFull ? 0 : m * (d + 40)), z = r.center || w.head && r.centerHead ? U + (E - R) / 2 : U;
      L.forEach((A) => {
        Gn(e, t, A, z, g, u, a, y), A.kind === "strike" && zn(e, A, z, g, M, a), A.kind === "redact" && (e.fillStyle = `rgba(12,12,14,${l})`, e.fillRect(z - 5, g - M * 0.82, A.tw + 10, M * 1.06)), z += A.tw + s;
      }), g += b;
    }), w.head && r.headFull && (r.colY = g + 10);
  }), g;
}
function Gn(e, n, t, f, r, o, a, i) {
  if (n.hand) {
    e.save(), e.translate(f, r + (a() - 0.5) * 3), e.rotate((a() - 0.5) * 0.04), e.fillStyle = ie(o, 0.9), e.fillText(t.t, 0, 0), e.restore();
    return;
  }
  if (n.carbon) {
    let u = f;
    for (let l of t.t) {
      let p = (a() - 0.5) * 1.5, d = (a() - 0.5) * 1.8;
      e.fillStyle = "rgba(100, 115, 240, 0.28)", e.fillText(l, u + p - 1, r + d), e.fillText(l, u + p + 1, r + d), e.fillText(l, u + p, r + d + 1), e.fillStyle = ie(o, 0.82 + a() * 0.18), e.fillText(l, u + p, r + d), u += e.measureText(l).width;
    }
    return;
  }
  if (n.typewriter) {
    let u = f;
    for (let l of t.t) {
      let p = 0.72 + a() * 0.28;
      n.fades && (p *= 0.35 + 0.65 * i(u * 6e-3, r * 4e-3)), e.fillStyle = ie(o, p), e.fillText(l, u, r + (a() - 0.5) * 2), u += e.measureText(l).width;
    }
    return;
  }
  e.fillStyle = ie(o, 0.92), e.fillText(t.t, f, r);
}
function zn(e, n, t, f, r, o) {
  e.save(), e.strokeStyle = "rgba(165,28,30,0.85)", e.lineWidth = Math.max(2.5, r * 0.08), e.lineCap = "round";
  for (let a = 0; a < 2; a++) {
    e.beginPath();
    let i = f - r * (0.3 + 0.08 * a);
    e.moveTo(t - 4, i + (o() - 0.5) * 4), e.quadraticCurveTo(t + n.tw / 2, i + (o() - 0.5) * 8, t + n.tw + 4, i + (o() - 0.5) * 4), e.stroke();
  }
  n.fix && (e.fillStyle = "rgba(165,28,30,0.9)", e.font = `${Math.round(r * 0.62)}px "Caveat", cursive`, e.translate(t + n.tw * 0.25, f - r * 0.66), e.rotate(-0.06), e.fillText(n.fix, 0, 0)), e.restore();
}
function rn(e, n, t, f, r, o, a = 6) {
  let i = Math.ceil(r / a), u = Math.ceil(o / a), l = Ee(i, u, !0), p = l.getContext("2d"), d = Math.max(i / n.width, u / n.height);
  p.drawImage(n, (i - n.width * d) / 2, (u - n.height * d) / 2, n.width * d, n.height * d);
  let m = p.getImageData(0, 0, i, u).data;
  e.fillStyle = "rgba(20,20,20,0.88)";
  for (let g = 0; g < u; g++) for (let c = 0; c < i; c++) {
    let y = (g * i + c) * 4, w = (m[y] * 0.3 + m[y + 1] * 0.59 + m[y + 2] * 0.11) / 255, M = a * 0.56 * Math.sqrt(1 - w);
    M > 0.35 && (e.beginPath(), e.arc(t + (c + 0.5) * a, f + (g + 0.5) * a, M, 0, Math.PI * 2), e.fill());
  }
}
function Xn(e, n, t) {
  let f = [], r = "";
  return n.split(" ").forEach((o) => {
    let a = r ? r + " " + o : o;
    e.measureText(a).width > t && r ? (f.push(r), r = o) : r = a;
  }), r && f.push(r), f;
}
function on(e) {
  let n = String(e || "").toUpperCase();
  return n >= "0" && n <= "9" ? [n.charCodeAt(0) - 48 + 2] : n >= "A" && n <= "I" ? [0, n.charCodeAt(0) - 65 + 3] : n >= "J" && n <= "R" ? [1, n.charCodeAt(0) - 74 + 3] : n >= "S" && n <= "Z" ? [2, n.charCodeAt(0) - 83 + 4] : n === "-" ? [1] : n === "&" || n === "+" ? [0] : n === "/" ? [2, 3] : n === "." ? [0, 5, 10] : n === "," ? [2, 5, 10] : n === "=" ? [5, 10] : n === "$" ? [1, 5, 10] : n === "*" ? [1, 6, 10] : [];
}
var Mt = {
  notebook(e, n, t) {
    e.strokeStyle = "rgba(95,135,205,0.5)", e.lineWidth = 2;
    for (let f = 206; f < t - 30; f += 52)
      e.beginPath(), e.moveTo(20, f), e.lineTo(n - 10, f), e.stroke();
    e.strokeStyle = "rgba(205,70,70,0.55)", e.lineWidth = 2.5, e.beginPath(), e.moveTo(126, 0), e.lineTo(126, t), e.stroke();
  },
  form(e, n, t) {
    for (let f = 0, r = 128; r < t; f++, r += 64) f % 2 === 0 && (e.fillStyle = "rgba(120,190,135,0.22)", e.fillRect(74, r, n - 148, 64));
    e.strokeStyle = "rgba(0,0,0,0.22)", e.setLineDash([6, 6]), e.lineWidth = 1.5, [66, n - 66].forEach((f) => {
      e.beginPath(), e.moveTo(f, 0), e.lineTo(f, t), e.stroke();
    }), e.setLineDash([]);
  },
  ticket(e, n, t, f) {
    let r = n * (1 - f.stub);
    e.strokeStyle = ie(f.ink, 0.7), e.lineWidth = 3, e.strokeRect(22, 22, n - 44, t - 44), e.lineWidth = 1.2, e.strokeRect(32, 32, n - 64, t - 64), e.setLineDash([3, 7]), e.lineWidth = 3, e.strokeStyle = ie(f.ink, 0.55), e.beginPath(), e.moveTo(r, 22), e.lineTo(r, t - 22), e.stroke(), e.setLineDash([]), e.save(), e.translate(r + (n - r) / 2, t / 2), e.rotate(-Math.PI / 2), e.fillStyle = ie(f.ink, 0.85), e.textAlign = "center", e.font = `bold 26px "${f.font}"`, e.fillText("No. 0042", 0, -46), e.font = `40px "${f.font}"`, e.fillText("C \xB7 12", 0, 2), e.font = `22px "${f.font}"`, e.fillText("ROW \xB7 SEAT", 0, 36), e.font = `italic 17px "${f.font}"`, e.fillText("non-refundable", 0, 64), e.restore();
  },
  memo(e, n) {
    e.fillStyle = "rgba(22,22,26,0.92)", e.beginPath(), e.arc(130, 120, 34, 0, Math.PI * 2), e.fill(), e.fillStyle = "rgba(245,244,240,1)", e.beginPath(), e.moveTo(130, 96), e.lineTo(154, 136), e.lineTo(106, 136), e.closePath(), e.fill(), e.fillStyle = "rgba(22,22,26,0.92)", e.font = 'bold 54px "Courier Prime"', e.fillText("MEMORANDUM", 184, 128), e.font = '22px "Courier Prime"', e.fillText("Research division \xB7 internal use", 186, 160), e.fillRect(96, 196, n - 192, 3), e.save(), e.translate(n - 250, 270), e.rotate(-0.12), e.strokeStyle = "rgba(175,30,30,0.7)", e.lineWidth = 4, e.strokeRect(-12, -44, 268, 60), e.fillStyle = "rgba(175,30,30,0.7)", e.font = 'bold 36px "Courier Prime"', e.fillText("CONFIDENTIAL", 0, 0), e.restore();
  },
  newspaper(e, n, t, f, r, o) {
    e.fillStyle = "rgba(25,25,25,0.9)", e.font = 'bold 50px "Libre Baskerville"', e.textAlign = "center", e.fillText("THE FOLDTOWN HERALD", n / 2, 92), e.font = 'italic 20px "Libre Baskerville"', e.fillText("evening edition \xB7 friday", n / 2, 126), e.textAlign = "left", e.fillRect(40, 140, n - 80, 3), e.fillRect(40, 147, n - 80, 1), e.fillRect(n / 2 - 1, 330, 1, t - 380);
    let a = n / 2 + 20, i = 336, u = n / 2 - 60, l = 230;
    if (e.fillStyle = "rgba(40,40,40,0.12)", e.fillRect(a, i, u, l), o.photo) rn(e, o.photo, a, i, u, l);
    else
      for (let p = i + 4; p < i + l; p += 7) for (let d = a + 4; d < a + u; d += 7) {
        let m = 0.5 + 0.5 * Math.sin(d * 0.02) * Math.cos(p * 0.025);
        e.fillStyle = `rgba(20,20,20,${0.55 * m})`, e.beginPath(), e.arc(d, p, 1.2 + 2 * m, 0, Math.PI * 2), e.fill();
      }
    e.fillStyle = "rgba(25,25,25,0.85)", e.font = 'italic 17px "Libre Baskerville"', e.fillText("The harbor at dusk, yesterday.", a, i + l + 24);
  },
  sticky(e, n) {
    let t = e.createLinearGradient(0, 0, 0, 70);
    t.addColorStop(0, "rgba(170,130,20,0.18)"), t.addColorStop(1, "rgba(170,130,20,0)"), e.fillStyle = t, e.fillRect(0, 0, n, 70);
  },
  polaroid(e, n, t, f, r, o) {
    let a = Math.round(n * 0.065), i = n - 2 * a;
    if (e.fillStyle = "#1a1714", e.fillRect(a, a, i, i), o.img) {
      let u = o.img.width, l = o.img.height, p = Math.max(i / u, i / l);
      e.save(), e.beginPath(), e.rect(a, a, i, i), e.clip(), e.filter = "saturate(0.8) contrast(0.92) brightness(1.05)", e.drawImage(o.img, a + (i - u * p) / 2, a + (i - l * p) / 2, u * p, l * p), e.filter = "none", e.fillStyle = "rgba(255,200,140,0.10)", e.fillRect(a, a, i, i);
      let d = e.createRadialGradient(a + i / 2, a + i / 2, i * 0.25, a + i / 2, a + i / 2, i * 0.75);
      d.addColorStop(0, "rgba(0,0,0,0)"), d.addColorStop(1, "rgba(0,0,0,0.45)"), e.fillStyle = d, e.fillRect(a, a, i, i), e.restore();
    }
    e.strokeStyle = "rgba(0,0,0,0.25)", e.lineWidth = 2, e.strokeRect(a, a, i, i);
  },
  envelope(e, n, t, f) {
    let r = Math.round(f.flap / f.h * t), o = r + (t - r) * 0.48;
    e.strokeStyle = "rgba(110,85,50,0.35)", e.lineWidth = 2.2, e.beginPath(), e.moveTo(0, t), e.lineTo(n / 2, o), e.lineTo(n, t), e.stroke(), e.beginPath(), e.moveTo(0, r), e.lineTo(n * 0.42, o - 8), e.moveTo(n, r), e.lineTo(n * 0.58, o - 8), e.stroke(), e.save(), e.beginPath(), e.moveTo(0, r), e.lineTo(n / 2, 6), e.lineTo(n, r), e.closePath(), e.clip(), e.strokeStyle = "rgba(70,85,120,0.22)", e.lineWidth = 3;
    for (let a = -t; a < n + t; a += 14)
      e.beginPath(), e.moveTo(a, 0), e.lineTo(a + r, r), e.stroke();
    e.restore();
  },
  blueprint(e, n, t, f, r) {
    if (!r?.color) {
      let c = e.createRadialGradient(n / 2, t / 2, n * 0.15, n / 2, t / 2, n * 0.72);
      c.addColorStop(0, "rgba(16, 52, 92, 0.45)"), c.addColorStop(1, "rgba(6, 18, 34, 0.85)"), e.fillStyle = c, e.fillRect(0, 0, n, t);
    }
    e.strokeStyle = "rgba(65, 175, 255, 0.13)", e.lineWidth = 1;
    for (let c = 0; c < n; c += 15)
      e.beginPath(), e.moveTo(c, 0), e.lineTo(c, t), e.stroke();
    for (let c = 0; c < t; c += 15)
      e.beginPath(), e.moveTo(0, c), e.lineTo(n, c), e.stroke();
    e.strokeStyle = "rgba(95, 200, 255, 0.32)", e.lineWidth = 1.4;
    for (let c = 0; c < n; c += 60)
      e.beginPath(), e.moveTo(c, 0), e.lineTo(c, t), e.stroke();
    for (let c = 0; c < t; c += 60)
      e.beginPath(), e.moveTo(0, c), e.lineTo(n, c), e.stroke();
    e.strokeStyle = "rgba(140, 225, 255, 0.52)", e.lineWidth = 2.2;
    for (let c = 0; c < n; c += 180)
      e.beginPath(), e.moveTo(c, 0), e.lineTo(c, t), e.stroke();
    for (let c = 0; c < t; c += 180)
      e.beginPath(), e.moveTo(0, c), e.lineTo(n, c), e.stroke();
    let o = 26;
    e.strokeStyle = "rgba(170, 235, 255, 0.75)", e.lineWidth = 3, e.strokeRect(o, o, n - 2 * o, t - 2 * o), e.lineWidth = 1.2, e.strokeRect(o + 6, o + 6, n - 2 * o - 12, t - 2 * o - 12), e.fillStyle = "rgba(180, 235, 255, 0.75)", e.font = 'bold 12px "Courier Prime", monospace', e.textAlign = "center", e.textBaseline = "middle", ["A", "B", "C", "D", "E", "F"].forEach((c, y) => {
      let w = o + (y + 0.5) * ((n - 2 * o) / 6);
      e.fillText(c, w, o - 12), e.fillText(c, w, t - o + 12);
    }), ["1", "2", "3", "4"].forEach((c, y) => {
      let w = o + (y + 0.5) * ((t - 2 * o) / 4);
      e.fillText(c, o - 12, w), e.fillText(c, n - o + 12, w);
    }), [[o, o], [n - o, o], [o, t - o], [n - o, t - o]].forEach(([c, y]) => {
      e.beginPath(), e.moveTo(c - 10, y), e.lineTo(c + 10, y), e.moveTo(c, y - 10), e.lineTo(c, y + 10), e.stroke();
    });
    let a = n * 0.72, i = t * 0.4;
    e.save(), e.strokeStyle = "rgba(130, 215, 255, 0.55)", e.lineWidth = 1.5, e.setLineDash([12, 4, 3, 4]), e.beginPath(), e.moveTo(a - 170, i), e.lineTo(a + 170, i), e.stroke(), e.beginPath(), e.moveTo(a, i - 150), e.lineTo(a, i + 150), e.stroke(), e.setLineDash([]), e.strokeStyle = "rgba(200, 240, 255, 0.85)", e.lineWidth = 2.4, e.beginPath(), e.arc(a, i, 130, 0, Math.PI * 2), e.stroke(), e.lineWidth = 1.8, e.beginPath(), e.arc(a, i, 85, 0, Math.PI * 2), e.stroke(), e.beginPath(), e.arc(a, i, 42, 0, Math.PI * 2), e.stroke(), e.strokeStyle = "rgba(110, 205, 255, 0.6)", e.lineWidth = 1.2, e.setLineDash([6, 4]), e.beginPath(), e.arc(a, i, 108, 0, Math.PI * 2), e.stroke(), e.setLineDash([]), e.fillStyle = "rgba(8, 25, 45, 0.9)", e.strokeStyle = "rgba(210, 245, 255, 0.9)", e.lineWidth = 1.5;
    for (let c = 0; c < 8; c++) {
      let y = c * Math.PI / 4, w = a + Math.cos(y) * 108, M = i + Math.sin(y) * 108;
      e.beginPath(), e.arc(w, M, 9, 0, Math.PI * 2), e.fill(), e.stroke();
    }
    e.save(), e.beginPath(), e.arc(a, i, 130, Math.PI, Math.PI * 1.5), e.lineTo(a, i), e.closePath(), e.clip(), e.strokeStyle = "rgba(100, 190, 255, 0.35)", e.lineWidth = 1.2;
    for (let c = -150; c < 150; c += 8)
      e.beginPath(), e.moveTo(a + c - 150, i - 150), e.lineTo(a + c + 150, i + 150), e.stroke();
    e.restore(), e.strokeStyle = "rgba(170, 230, 255, 0.7)", e.lineWidth = 1.5, e.fillStyle = "rgba(215, 245, 255, 0.9)", e.font = 'bold 12px "Courier Prime", monospace', e.beginPath(), e.moveTo(a - 130, i + 145), e.lineTo(a + 130, i + 145), e.moveTo(a - 130, i + 135), e.lineTo(a - 130, i + 155), e.moveTo(a + 130, i + 135), e.lineTo(a + 130, i + 155), e.stroke(), e.fillText("<-- \xD8 260.00 mm -->", a, i + 158), e.beginPath(), e.moveTo(a + 30, i - 30), e.lineTo(a + 80, i - 80), e.lineTo(a + 140, i - 80), e.stroke(), e.textAlign = "left", e.fillText("BORE \xD8 42.0 H7", a + 85, i - 86);
    let u = a + 80, l = i - 130;
    e.strokeStyle = "rgba(160, 225, 255, 0.6)", e.lineWidth = 1.2, e.beginPath(), e.arc(u + 40, l, 10, 0, Math.PI * 2), e.stroke(), e.beginPath(), e.arc(u + 40, l, 4, 0, Math.PI * 2), e.stroke(), e.beginPath(), e.moveTo(u, l - 10), e.lineTo(u + 20, l - 5), e.lineTo(u + 20, l + 5), e.lineTo(u, l + 10), e.closePath(), e.stroke(), e.restore();
    let p = 390, d = 135, m = n - o - 6 - p, g = t - o - 6 - d;
    e.fillStyle = "rgba(8, 26, 48, 0.92)", e.fillRect(m, g, p, d), e.strokeStyle = "rgba(170, 235, 255, 0.8)", e.lineWidth = 2, e.strokeRect(m, g, p, d), e.lineWidth = 1.2, e.beginPath(), e.moveTo(m, g + 38), e.lineTo(m + p, g + 38), e.moveTo(m, g + 86), e.lineTo(m + p, g + 86), e.moveTo(m + 240, g + 38), e.lineTo(m + 240, g + d), e.moveTo(m + 120, g + 86), e.lineTo(m + 120, g + d), e.stroke(), e.fillStyle = "rgba(215, 245, 255, 0.95)", e.textAlign = "left", e.font = 'bold 15px "Courier Prime", monospace', e.fillText("AQUILA DYNAMICS \xB7 DEFENSE & NAVAL", m + 14, g + 24), e.font = 'bold 13px "Courier Prime", monospace', e.fillText("VALVE ASSEMBLY \xB7 HIGH PRESSURE", m + 14, g + 58), e.font = '11px "Courier Prime", monospace', e.fillStyle = "rgba(165, 220, 255, 0.85)", e.fillText("DWG NO: AQ-9042-REV-D", m + 14, g + 76), e.fillText("SCALE: 1:25", m + 14, g + 110), e.fillText("SHT 1 OF 1", m + 134, g + 110), e.fillText("DRN: E.M.", m + 252, g + 58), e.fillText("CHK: R.A.", m + 252, g + 76), e.fillStyle = "rgba(100, 255, 180, 0.9)", e.font = 'bold 11px "Courier Prime", monospace', e.fillText("APPROVED", m + 252, g + 110), e.strokeStyle = "rgba(230, 248, 255, 0.22)", e.lineWidth = 2.5, e.beginPath(), e.moveTo(n / 2, o), e.lineTo(n / 2, t - o), e.stroke(), e.beginPath(), e.moveTo(o, t / 2), e.lineTo(n - o, t / 2), e.stroke();
  },
  postcard(e, n, t) {
    e.strokeStyle = "rgba(180, 160, 130, 0.4)", e.lineWidth = 2, e.strokeRect(24, 24, n - 48, t - 48);
  },
  punchcard(e, n, t, f, r) {
    e.save(), e.strokeStyle = "rgba(100, 85, 70, 0.45)", e.lineWidth = 1.5, e.beginPath(), e.moveTo(0, 50), e.lineTo(50, 0), e.stroke(), e.fillStyle = "rgba(40, 85, 130, 0.25)", e.fillRect(0, 0, n, t * 0.16), e.strokeStyle = "rgba(40, 85, 130, 0.55)", e.lineWidth = 2, e.beginPath(), e.moveTo(0, t * 0.16), e.lineTo(n, t * 0.16), e.stroke();
    let o = 34, i = (n - 34 - o) / 79, u = t * 0.23, l = (t * 0.94 - u) / 11, p = (r.text.split(`
`)[0] || "").slice(0, 80);
    e.fillStyle = "rgba(25, 25, 25, 0.92)", e.font = 'bold 15px "Courier Prime", monospace', e.textAlign = "center";
    for (let d = 0; d < p.length; d++)
      p[d] !== " " && e.fillText(p[d], o + d * i, 24);
    e.fillStyle = "rgba(70, 60, 50, 0.65)", e.font = '9px "VT323", monospace';
    for (let d = 1; d <= 80; d++) {
      let m = o + (d - 1) * i;
      (d === 1 || d % 5 === 0) && (e.fillText(String(d), m, t * 0.14), e.fillText(String(d), m, t - 12));
    }
    e.font = '11px "VT323", monospace', e.fillStyle = "rgba(90, 80, 70, 0.45)";
    for (let d = 0; d < 10; d++) {
      let m = u + (d + 2) * l;
      for (let g = 1; g <= 80; g++) {
        let c = o + (g - 1) * i;
        e.fillText(String(d), c, m);
      }
    }
    e.fillStyle = "rgba(80, 70, 60, 0.7)", e.font = 'bold 11px "Courier Prime", monospace', e.fillText("IBM 5081", n - 80, t - 28), e.fillStyle = "rgba(15, 12, 10, 0.45)";
    for (let d = 0; d < p.length; d++) {
      let m = on(p[d]), g = o + d * i;
      for (let c of m) {
        let y = u + c * l;
        e.fillRect(g - 5, y - 10, 10, 20);
      }
    }
    e.restore();
  },
  shipping(e, n, t) {
    e.strokeStyle = "rgba(70, 50, 30, 0.35)", e.lineWidth = 2, e.strokeRect(30, 30, n - 60, t - 60);
    let f = t - 180, r = n - 140, o = 70;
    e.fillStyle = "#1c1612";
    for (let a = o; a < o + r; ) {
      let i = 2 + a * 17 % 7, u = 3 + a * 31 % 6;
      e.fillRect(a, f, i, 70), a += i + u;
    }
    e.font = 'bold 18px "Courier Prime", monospace', e.textAlign = "center", e.fillText("* EXP-9042-CRUMPLE *", n / 2, f + 100), e.textAlign = "left", e.save(), e.fillStyle = "rgba(50, 35, 20, 0.85)", e.font = "bold 28px sans-serif", e.fillText("\u2191 \u2191  THIS SIDE UP", 60, 80), e.restore();
  },
  kraft(e, n, t, f, r, o) {
    Mt.shipping && Mt.shipping(e, n, t, f, r, o);
  },
  parchment(e, n, t, f, r) {
    r?.seal || zt(e, n / 2, t - 140, { symbol: "V", color: "red" });
  },
  ledger(e, n, t) {
    e.strokeStyle = "rgba(60, 110, 85, 0.6)", e.lineWidth = 2.5, e.strokeRect(30, 30, n - 60, t - 60), e.lineWidth = 1, e.strokeRect(34, 34, n - 60 - 8, t - 60 - 8), e.fillStyle = "rgba(235, 246, 238, 0.9)", e.fillRect(36, 36, n - 60 - 12, 110), e.strokeStyle = "rgba(60, 110, 85, 0.4)", e.strokeRect(36, 36, n - 60 - 12, 110), e.fillStyle = "rgba(25, 55, 40, 0.92)", e.textAlign = "center", e.font = 'bold 28px "Courier Prime", monospace', e.fillText("CONTINENTAL MERCANTILE CO. \xB7 GENERAL LEDGER", n / 2, 72), e.font = 'italic 16px "Libre Baskerville", serif', e.fillStyle = "rgba(35, 75, 55, 0.85)", e.fillText("FOLIO NO. 142 \u2014 ACCOUNT OF RECEIPTS & DISBURSEMENTS \u2014 ANNO 1928", n / 2, 102), e.fillRect(70, 118, n - 60 - 80, 2);
    let r = 146, o = t - 30 - 6, a = 210, i = n - 430, u = n - 370, l = n - 250, p = n - 130, d = 42;
    for (let m = r + d, g = 0; m < o; m += d, g++)
      g % 2 === 1 && (e.fillStyle = "rgba(180, 220, 200, 0.15)", e.fillRect(36, m, n - 60 - 12, d)), e.strokeStyle = "rgba(90, 160, 130, 0.35)", e.lineWidth = 1, e.beginPath(), e.moveTo(36, m), e.lineTo(n - 30 - 6, m), e.stroke();
    e.fillStyle = "rgba(40, 90, 65, 0.88)", e.fillRect(36, r, n - 60 - 12, d), e.fillStyle = "#f0f8f2", e.font = 'bold 14px "Courier Prime", monospace', e.textAlign = "center", e.fillText("DATE", (36 + a) / 2, r + 26), e.fillText("PARTICULARS / DESCRIPTION", (a + i) / 2, r + 26), e.fillText("FOL", (i + u) / 2, r + 26), e.fillText("DEBITS ($ | \xA2)", (u + l) / 2, r + 26), e.fillText("CREDITS ($ | \xA2)", (l + p) / 2, r + 26), e.fillText("BALANCE", (p + n - 30 - 6) / 2, r + 26), e.strokeStyle = "rgba(215, 45, 45, 0.65)", e.lineWidth = 1.5, e.beginPath(), e.moveTo(36, r), e.lineTo(36, o), e.stroke(), e.beginPath(), e.moveTo(40, r), e.lineTo(40, o), e.stroke(), e.strokeStyle = "rgba(70, 120, 160, 0.45)", e.lineWidth = 1.2, e.beginPath(), e.moveTo(a, r), e.lineTo(a, o), e.stroke(), e.beginPath(), e.moveTo(i, r), e.lineTo(i, o), e.stroke(), e.strokeStyle = "rgba(215, 45, 45, 0.65)", e.lineWidth = 1.8, e.beginPath(), e.moveTo(u, r), e.lineTo(u, o), e.stroke(), e.beginPath(), e.moveTo(l, r), e.lineTo(l, o), e.stroke(), e.beginPath(), e.moveTo(p, r), e.lineTo(p, o), e.stroke(), e.beginPath(), e.moveTo(p + 3, r), e.lineTo(p + 3, o), e.stroke(), e.strokeStyle = "rgba(60, 110, 190, 0.45)", e.lineWidth = 1, e.beginPath(), e.moveTo(l - 35, r + d), e.lineTo(l - 35, o), e.stroke(), e.beginPath(), e.moveTo(p - 35, r + d), e.lineTo(p - 35, o), e.stroke(), e.beginPath(), e.moveTo(n - 30 - 41, r + d), e.lineTo(n - 30 - 41, o), e.stroke(), e.strokeStyle = "rgba(215, 45, 45, 0.85)", e.lineWidth = 1.5, e.beginPath(), e.moveTo(u, o - 48), e.lineTo(n - 30 - 6, o - 48), e.stroke(), e.beginPath(), e.moveTo(u, o - 12), e.lineTo(n - 30 - 6, o - 12), e.stroke(), e.beginPath(), e.moveTo(u, o - 8), e.lineTo(n - 30 - 6, o - 8), e.stroke();
  },
  carbon(e, n, t, f, r) {
    if (!r?.color) {
      let a = e.createLinearGradient(0, 0, n, t);
      a.addColorStop(0, "rgba(26, 24, 36, 0.95)"), a.addColorStop(0.5, "rgba(22, 20, 32, 0.98)"), a.addColorStop(1, "rgba(18, 16, 26, 0.95)"), e.fillStyle = a, e.fillRect(0, 0, n, t);
    }
    e.save();
    for (let a = 0; a < 6; a++) {
      let i = a % 2 ? n - 60 : 60, u = t * (0.15 + a * 0.15), l = e.createRadialGradient(i, u, 10, i, u, 90);
      l.addColorStop(0, "rgba(90, 80, 150, 0.18)"), l.addColorStop(1, "rgba(20, 18, 30, 0)"), e.fillStyle = l, e.beginPath(), e.arc(i, u, 90, 0, Math.PI * 2), e.fill();
    }
    e.strokeStyle = "rgba(160, 170, 240, 0.35)", e.lineWidth = 1.5, e.setLineDash([4, 6]), e.beginPath(), e.moveTo(30, 40), e.lineTo(n - 30, 40), e.stroke(), e.setLineDash([]), e.fillStyle = "rgba(150, 160, 220, 0.55)", e.font = '11px "Courier Prime", monospace', e.textAlign = "center", e.fillText("\xB7 \xB7 \xB7 \xB7 \xB7 \xB7 \xB7 \xB7 \xB7 \xB7  TEAR ALONG PERFORATION  \xB7 \xB7 \xB7 \xB7 \xB7 \xB7 \xB7 \xB7 \xB7 \xB7", n / 2, 34), e.strokeStyle = "rgba(140, 150, 235, 0.45)", e.lineWidth = 2.2, e.strokeRect(36, 56, n - 72, t - 96), e.lineWidth = 1, e.strokeRect(42, 62, n - 84, t - 108), e.fillStyle = "rgba(225, 60, 75, 0.88)", e.font = 'bold 20px "Special Elite", monospace', e.textAlign = "right", e.fillText("\u2116 049182", n - 60, 95), e.fillStyle = "rgba(180, 190, 255, 0.9)", e.textAlign = "left", e.font = 'bold 22px "Courier Prime", monospace', e.fillText("CUSTOMER DUPLICATE RECEIPT", 64, 98), e.font = '12px "Courier Prime", monospace', e.fillStyle = "rgba(140, 155, 230, 0.7)", e.fillText("INTER-OFFICE TRANSFER VOUCHER \xB7 SECOND VIA", 64, 118), e.fillRect(64, 130, n - 128, 2), e.font = '13px "Courier Prime", monospace', e.fillStyle = "rgba(135, 145, 220, 0.65)", [
      ["DATE OF RECORD: ____________________________", 64, 168],
      ["TRANSACTION REF: __________________________", n / 2 + 20, 168],
      ["RECEIVED FROM: __________________________________________________________________", 64, 210],
      ["SUM AMOUNT: ____________________________________________________________________", 64, 252]
    ].forEach(([a, i, u]) => e.fillText(a, i, u)), e.save(), e.translate(n - 220, t - 140), e.rotate(-0.16), e.strokeStyle = "rgba(150, 160, 255, 0.65)", e.lineWidth = 4, e.strokeRect(-110, -32, 220, 64), e.lineWidth = 1.5, e.strokeRect(-104, -26, 208, 52), e.fillStyle = "rgba(150, 160, 255, 0.75)", e.font = 'bold 28px "Courier Prime", monospace', e.textAlign = "center", e.fillText("DUPLICATE", 0, 10), e.restore(), e.restore();
  }
};
function Yn(e, n, t, f, r) {
  e.strokeStyle = "rgba(100, 90, 75, 0.4)", e.lineWidth = 2, e.beginPath(), e.moveTo(n / 2, 40), e.lineTo(n / 2, t - 40), e.stroke();
  let o = n - 140, a = 50;
  e.strokeStyle = "rgba(100, 90, 75, 0.5)", e.lineWidth = 1.5, e.setLineDash([4, 4]), e.strokeRect(o, a, 90, 110), e.setLineDash([]), e.fillStyle = "rgba(120, 100, 80, 0.5)", e.font = '12px "Courier Prime", monospace', e.textAlign = "center", e.fillText("AFFIX", o + 45, a + 50), e.fillText("STAMP", o + 45, a + 68), e.strokeStyle = "rgba(40, 50, 80, 0.55)", e.lineWidth = 2, e.beginPath(), e.arc(o - 30, a + 60, 44, 0, Math.PI * 2), e.stroke(), e.fillStyle = "rgba(40, 50, 80, 0.6)", e.font = 'bold 13px "Courier Prime", monospace', e.fillText("POST", o - 30, a + 64), e.textAlign = "left", e.strokeStyle = "rgba(120, 110, 95, 0.4)", e.lineWidth = 1.5;
  for (let i = t * 0.45; i < t - 60; i += 44)
    e.beginPath(), e.moveTo(n / 2 + 40, i), e.lineTo(n - 40, i), e.stroke();
}
function Vn(e, n, t, f, r, o) {
  let a = Math.round(f.flap / f.h * t);
  if (e.save(), e.translate(n / 2, a * 0.36), e.rotate(Math.PI), r.seal) zt(e, 0, 0, r.seal);
  else {
    e.fillStyle = "rgba(140,20,24,0.95)", e.beginPath();
    for (let l = 0; l <= Math.PI * 2 + 0.01; l += 0.2) {
      let p = 46 * (1 + 0.06 * Math.sin(l * 7 + o() * 0.3));
      l ? e.lineTo(Math.cos(l) * p, Math.sin(l) * p) : e.moveTo(p, 0);
    }
    e.fill(), e.strokeStyle = "rgba(90,10,14,0.8)", e.lineWidth = 3, e.beginPath(), e.arc(0, 0, 30, 0, Math.PI * 2), e.stroke(), e.fillStyle = "rgba(80,8,12,0.9)", e.font = 'bold 30px "Special Elite"', e.textAlign = "center", e.fillText("A", 0, 11);
  }
  e.restore();
  let i = n - 180, u = a + 40;
  e.fillStyle = "rgba(70,105,140,0.85)", e.fillRect(i, u, 120, 140), e.strokeStyle = "rgba(255,255,255,0.8)", e.setLineDash([4, 4]), e.lineWidth = 3, e.strokeRect(i + 6, u + 6, 108, 128), e.setLineDash([]), e.fillStyle = "rgba(255,255,255,0.9)", e.font = 'bold 44px "Special Elite"', e.textAlign = "center", e.fillText("25", i + 60, u + 88), e.strokeStyle = "rgba(40,40,60,0.55)", e.lineWidth = 3, e.beginPath(), e.arc(i - 30, u + 90, 58, 0, Math.PI * 2), e.stroke(), e.fillStyle = "rgba(40,40,60,0.6)", e.font = '20px "Courier Prime"', e.fillText("POST", i - 30, u + 98);
  for (let l = 0; l < 4; l++)
    e.beginPath(), e.moveTo(i - 120, u + 60 + l * 18), e.bezierCurveTo(i - 60, u + 50 + l * 18, i, u + 70 + l * 18, i + 60, u + 60 + l * 18), e.stroke();
  e.textAlign = "left", e.font = '52px "Caveat"', e.fillStyle = ie(f.ink, 0.9), r.address.split(`
`).forEach((l, p) => e.fillText(l, 150, a + 330 + p * 62));
}
var Hn = [
  ["FOR RENT", "quiet room near the park, morning light. Ask at the front desk."],
  ["FOR SALE", "vintage typewriter, works fine, missing the letter Q."],
  ["WANTED", "night watchman for the old warehouse on the pier."],
  ["FOUND", "small brass key with a red tag. Claim at the bakery."],
  ["LOST", "grey cat, answers to Pixel. Reward offered."],
  ["REPAIRS", "radios and record players, evenings only."],
  ["SWAP", "bicycle bell for anything that does not squeak."]
];
function $n(e, n, t, f) {
  let a = (n - 88 - 26) / 2;
  e.fillStyle = "rgba(25,25,25,0.9)", e.font = 'bold 34px "Libre Baskerville"', e.fillText("CLASSIFIEDS", 44, 92), e.fillRect(40, 108, n - 88 + 8, 3);
  let i = 44 + a + 26, u = 132, l = Math.round(a * 0.68);
  f.photo && rn(e, f.photo, i, u, a, l), e.font = 'italic 16px "Libre Baskerville"', e.fillText("Old town, archive photo.", i, u + l + 22);
  let p = t - 60, d = [150, u + l + 60], m = 0, g = 44, c = d[0];
  for (let [y, w] of Hn) {
    e.font = '18px "Libre Baskerville"';
    let M = Xn(e, y + " " + w, a);
    if (c + M.length * 24 > p && (m === 1 || (m = 1, g = i, c = d[1], c + M.length * 24 > p)))
      break;
    M.forEach((b, s) => {
      if (s === 0) {
        e.font = 'bold 19px "Libre Baskerville"', e.fillText(y, g, c);
        let E = e.measureText(y + " ").width;
        e.font = '18px "Libre Baskerville"', e.fillText(b.slice(y.length + 1), g + E, c);
      } else
        e.font = '18px "Libre Baskerville"', e.fillText(b, g, c);
      c += 24;
    }), c += 16;
  }
}
var nn = {
  typed: (e, n, t) => ({ x: t.x, y: t.y, w: e - t.x * 2, h: n - t.y - 80 }),
  notebook: (e, n, t) => ({ x: t.x, y: t.y - 10, w: e - t.x - 50, h: n - t.y - 40 }),
  form: (e, n, t) => ({ x: t.x, y: t.y + 2, w: e - t.x * 2, h: n - t.y - 40 }),
  receipt: (e, n, t) => ({ x: t.x, y: t.y, w: e - t.x * 2, h: n - t.y - 40, centerHead: !0 }),
  ticket: (e, n, t) => ({ x: 60, y: 120, w: e * (1 - t.stub) - 120, h: n - 160, center: !0, headK: 1.25 }),
  memo: (e, n, t) => ({ x: t.x, y: t.y, w: e - t.x * 2, h: n - t.y - 60, headK: 1.15 }),
  newspaper: (e, n, t) => ({ x: t.x, y: 230, w: e - t.x * 2, h: n - 300, cols: 2, headFull: !0, centerHead: !0, headK: 2, colY: 330 }),
  sticky: (e, n, t) => ({ x: t.x, y: t.y, w: e - t.x * 2, h: n - t.y - 30 }),
  polaroid: (e, n) => ({ x: 40, y: Math.round(e * 0.935 + (n - e * 0.935) * 0.55), w: e - 80, h: 120, center: !0 }),
  envelope: () => null,
  blueprint: (e, n, t) => ({ x: 64, y: 140, w: Math.round(e * 0.44), h: n - 280, headK: 1.15 }),
  postcard: (e, n, t) => ({ x: t.x, y: t.y, w: e - t.x * 2, h: n - t.y - 80 }),
  punchcard: (e, n, t) => ({ x: 34, y: 18, w: e - 68, h: 26 }),
  shipping: (e, n, t) => ({ x: t.x, y: t.y, w: e - t.x * 2, h: n - t.y - 180 }),
  kraft: (e, n, t) => ({ x: t.x, y: t.y, w: e - t.x * 2, h: n - t.y - 180 }),
  parchment: (e, n, t) => ({ x: t.x, y: t.y, w: e - t.x * 2, h: n - t.y - 160, centerHead: !0 }),
  ledger: (e, n, t) => ({ x: 88, y: 198, w: e - 176, h: n - 260, headK: 1.1 }),
  carbon: (e, n, t) => ({ x: 74, y: 300, w: e - 148, h: n - 420, headK: 1.15 })
};
async function jn(e, n, t, f = "") {
  if (typeof Blob > "u" || typeof URL > "u" || !URL.createObjectURL) return null;
  let r = `<svg xmlns="http://www.w3.org/2000/svg" width="${n}" height="${t}">
    <foreignObject width="100%" height="100%">
      <div xmlns="http://www.w3.org/1999/xhtml" style="width:100%;height:100%;box-sizing:border-box;margin:0;padding:0;overflow:hidden;${f}">
        ${e}
      </div>
    </foreignObject>
  </svg>`, o = new Blob([r], { type: "image/svg+xml;charset=utf-8" }), a = URL.createObjectURL(o), i = new Image();
  return new Promise((u) => {
    i.onload = () => {
      URL.revokeObjectURL(a), u(i);
    }, i.onerror = () => {
      URL.revokeObjectURL(a), u(null);
    }, i.src = a;
  });
}
async function ot(e, n, t, f) {
  let r = Math.round(n.w * St), o = Math.round(n.h * St), a = Ee(r, o), i = a.getContext("2d"), u = t === "front", l = ne(e.seed * 31 + (u ? 5 : 9)), p = {};
  n.photo && u && (p.img = await gt(e.image || Fe.assets + "photos/sunset.webp")), e.type === "newspaper" && (u || !e.back) && (p.photo = await gt(Fe.assets + "photos/" + (u ? "sea" : "city") + ".webp"));
  let d = e.type === "notebook" || e.type === "form" || e.type === "blueprint" || e.type === "ledger";
  Mt[e.type] && (u || d) && Mt[e.type](i, r, o, n, e, p), e.watermark && sr(i, r, o, e.watermark), e.type === "envelope" && !u && Vn(i, r, o, n, e, l), e.type === "postcard" && !u && !e.back && Yn(i, r, o, e, l), e.type === "newspaper" && !u && !e.back && $n(i, r, o, p), (e.type === "parchment" || e.type === "postcard" || e.states.includes("aged")) && lr(i, r, o, e, l);
  let m = e.type === "envelope" ? "" : u ? e.text : e.back, g = u ? nn[e.type] ? nn[e.type](r, o, n) : { x: 50, y: 50, w: r - 100, h: o - 100 } : { x: Math.round(n.x * 0.8), y: Math.min(n.y, Math.round(o * 0.28)), w: r - Math.round(n.x * 1.6), h: o - Math.min(n.y, Math.round(o * 0.28)) - 40, center: e.type === "ticket" };
  e.type === "ticket" && !u && (g.x = Math.round(r * 0.55), g.w = Math.round(r * 0.4)), e.type === "postcard" && !u && (g.x = Math.round(r * 0.54), g.w = Math.round(r * 0.42)), e.type === "polaroid" && !u && (g = { x: 60, y: Math.round(o * 0.3), w: r - 120, h: o * 0.6, center: !0 });
  let c = m && g ? qn(i, e, n, m, g, f, l) : 0;
  if (u && e.rich && g) {
    if (e.rich.mode === "canvas" && typeof e.rich.body == "function")
      try {
        await e.rich.body(i, g, r, o);
      } catch {
      }
    else if (typeof e.rich.body == "string")
      try {
        let w = await jn(e.rich.body, g.w, g.h, e.rich.style || "");
        w && i.drawImage(w, g.x, g.y);
      } catch {
      }
  }
  let y = ne(e.seed * 17 + (u ? 1 : 2));
  e.states.includes("coffee") && await Jn(a, i, r, o, e, u), e.states.includes("water") && await Kn(i, r, o, e, u), e.states.includes("prints") && await xn(i, r, o, e, u), e.states.includes("wine") && await Qn(a, i, r, o, e, u), e.states.includes("ink") && er(i, r, o, e, u), e.states.includes("aged") && Zn(i, r, o, y), e.states.includes("faded") && tr(i, r, o, e), e.states.includes("foxing") && nr(i, r, o, e), e.states.includes("staple") && ar(i, r, o, e, u), e.states.includes("clip") && ir(i, r, o, e, u), e.states.includes("grease") && fr(i, r, o, e, u), e.states.includes("dogear") && ur(i, r, o, e, u), e.states.includes("damp") && pr(i, r, o, e), e.states.includes("creased") && dr(i, r, o, e);
  for (let w of e.states)
    if (yt[w])
      try {
        await yt[w](i, a, r, o, e, u, y);
      } catch {
      }
  return u && e.seal && e.type !== "envelope" && zt(i, r / 2, o - 140, e.seal), u && e.states.includes("stamp") && rr(i, r, o, e, c), u && e.states.includes("tape") && or(i, r, o, e), a;
}
function Gt(e, n, t, f, r, o, a, i) {
  e.save(), e.globalCompositeOperation = "multiply", e.globalAlpha = a, e.translate(t, f), i || e.scale(-1, 1), e.rotate(o), e.drawImage(n, -r / 2, -r / 2, r, r), e.restore();
}
async function Kn(e, n, t, f, r) {
  let o = await He("water");
  if (!o) return;
  let a = ne(f.seed * 23 + 4), i = n * (0.25 + 0.5 * a()), u = t * (0.25 + 0.5 * a()), l = Math.min(n, t) * (0.8 + 0.35 * a()), p = a() * Math.PI * 2;
  Gt(e, o, r ? i : n - i, u, l, p, r ? 0.85 : 0.6, r);
}
async function xn(e, n, t, f, r) {
  let o = typeof f.wearIntensity == "number" ? f.wearIntensity : 1;
  if (o <= 0) return;
  let a = await He("prints");
  if (!a) return;
  let i = ne(f.seed * 29 + 6);
  for (let u = 0; u < 2; u++) {
    let l = n * (u ? 0.86 - 0.08 * i() : 0.1 + 0.12 * i()), p = t * (0.72 + 0.2 * i()), d = Math.min(n, t) * (0.22 + 0.08 * i()) * o, m = i() * Math.PI * 2;
    Gt(e, a, r ? l : n - l, p, d, m, H((r ? 0.6 : 0.4) * o), r);
  }
}
async function Jn(e, n, t, f, r, o) {
  let a = typeof r.wearIntensity == "number" ? r.wearIntensity : 1;
  if (a <= 0) return;
  let i = ne(r.seed * 17 + 1), u = t * (0.3 + 0.4 * i()), l = f * (0.35 + 0.35 * i()), p = Math.min(t, f) * (0.13 + 0.07 * i()) * a, d = i() * Math.PI * 2, m = o ? u : t - u, g = await He("coffee");
  if (o) {
    let y = Ee(t, f);
    y.getContext("2d").drawImage(e, 0, 0), n.save(), n.beginPath(), n.arc(m, l, p * 1.02, 0, Math.PI * 2), n.clip(), n.clearRect(m - p * 1.1, l - p * 1.1, p * 2.2, p * 2.2), n.filter = "blur(2.5px)", n.globalAlpha = H(0.85 * a), n.drawImage(y, 0, 0), n.restore();
  }
  if (g) {
    Gt(n, g, m, l, p * 3.4, d, H((o ? 0.95 : 0.55) * a), o);
    return;
  }
  n.save();
  let c = n.createRadialGradient(m, l, p * 0.1, m, l, p);
  c.addColorStop(0, `rgba(140,95,45,${0.1 * a})`), c.addColorStop(0.82, `rgba(125,82,36,${0.17 * a})`), c.addColorStop(1, "rgba(110,70,30,0)"), n.fillStyle = c, n.beginPath(), n.arc(m, l, p, 0, Math.PI * 2), n.fill();
  for (let y = 0; y < 3; y++) {
    n.strokeStyle = `rgba(100,62,26,${(0.2 + 0.12 * i()) * a})`, n.lineWidth = p * (0.03 + 0.03 * i()), n.beginPath();
    let w = i() * 6.28, M = p * (0.9 + 0.05 * y);
    for (let b = 0; b <= Math.PI * 2 + 0.01; b += 0.05) {
      let s = M * (1 + 0.025 * Math.sin(b * 5 + w) + 0.015 * Math.sin(b * 11 + w * 2));
      b === 0 ? n.moveTo(m + Math.cos(b) * s, l + Math.sin(b) * s) : n.lineTo(m + Math.cos(b) * s, l + Math.sin(b) * s);
    }
    n.stroke();
  }
  for (let y = 0; y < 3; y++) {
    let w = m + (i() - 0.5) * p * 1.2, M = p * (0.6 + i() * 1.2), b = n.createLinearGradient(0, l + p * 0.6, 0, l + p * 0.6 + M);
    b.addColorStop(0, `rgba(115,75,32,${0.16 * a})`), b.addColorStop(1, "rgba(115,75,32,0)"), n.fillStyle = b, n.fillRect(w - 5, l + p * 0.6, 9 + i() * 6, M);
  }
  n.restore();
}
function Zn(e, n, t, f) {
  e.save(), e.fillStyle = "rgba(150,110,45,0.08)", e.fillRect(0, 0, n, t);
  let r = e.createRadialGradient(n / 2, t / 2, Math.min(n, t) * 0.3, n / 2, t / 2, Math.max(n, t) * 0.75);
  r.addColorStop(0, "rgba(120,80,30,0)"), r.addColorStop(1, "rgba(120,80,30,0.28)"), e.fillStyle = r, e.fillRect(0, 0, n, t);
  for (let o = 0; o < 34; o++) {
    let a = f() * n, i = f() * t, u = 3 + f() * 14, l = e.createRadialGradient(a, i, 0, a, i, u);
    l.addColorStop(0, `rgba(125,85,40,${0.12 + f() * 0.2})`), l.addColorStop(1, "rgba(125,85,40,0)"), e.fillStyle = l, e.beginPath(), e.arc(a, i, u, 0, Math.PI * 2), e.fill();
  }
  e.restore();
}
async function Qn(e, n, t, f, r, o) {
  let a = typeof r.wearIntensity == "number" ? r.wearIntensity : 1;
  if (a <= 0) return;
  let i = ne(r.seed * 43 + 3), u = t * (0.3 + 0.4 * i()), l = f * (0.4 + 0.3 * i()), p = Math.min(t, f) * (0.1 + 0.04 * i()) * a, d = o ? u : t - u, m = (o ? 1 : 0.5) * a;
  if (o) {
    let c = Ee(t, f);
    c.getContext("2d").drawImage(e, 0, 0), n.save(), n.beginPath(), n.arc(d, l, p * 1.04, 0, Math.PI * 2), n.clip(), n.clearRect(d - p * 1.1, l - p * 1.1, p * 2.2, p * 2.2), n.filter = "blur(2px)", n.globalAlpha = H(0.8 * a), n.drawImage(c, 0, 0), n.restore();
  }
  n.save(), n.globalCompositeOperation = "multiply";
  let g = n.createRadialGradient(d, l, p * 0.2, d, l, p * 1.05);
  g.addColorStop(0, `rgba(120,14,38,${0.03 * m})`), g.addColorStop(0.8, `rgba(120,14,38,${0.1 * m})`), g.addColorStop(1, "rgba(90,8,28,0)"), n.fillStyle = g, n.beginPath(), n.arc(d, l, p * 1.05, 0, Math.PI * 2), n.fill(), n.lineCap = "round", n.filter = "blur(0.8px)";
  for (let c = 0; c < 2; c++) {
    let y = i() * 6.28, w = 3.4 + i() * 1.4, M = p * (0.94 + 0.12 * c + 0.03 * i()), b = i() * 6.28, s = (E, k) => {
      let I = (M - k) * (1 + 0.025 * Math.sin(E * 5 + b) + 0.012 * Math.sin(E * 9 + b * 2));
      return [d + Math.cos(E) * I, l + Math.sin(E) * I];
    };
    [[p * 0.22, 0.07, 0.04], [p * 0.07, 0.4, 0], [p * 0.03, 0.16, p * 0.06]].forEach(([E, k, I]) => {
      n.strokeStyle = `rgba(96,12,36,${k * m})`, n.lineWidth = E, n.beginPath();
      for (let L = 0, R = y; R <= y + w; L++, R += 0.04) {
        let U = s(R, I);
        L ? n.lineTo(U[0], U[1]) : n.moveTo(U[0], U[1]);
      }
      n.stroke();
    });
  }
  n.filter = "none";
  for (let c = 0, y = 4 + Math.floor(i() * 4); c < y; c++) {
    let w = i() * 6.28, M = p * (1.35 + i() * 1.1), b = p * (0.02 + 0.035 * i());
    n.fillStyle = `rgba(104,10,30,${0.45 * m})`, n.beginPath(), n.arc(d + Math.cos(w) * M, l + Math.sin(w) * M, b, 0, Math.PI * 2), n.fill(), c % 2 && (n.beginPath(), n.arc(d + Math.cos(w + 0.2) * M * 1.12, l + Math.sin(w + 0.2) * M * 1.12, b * 0.35, 0, Math.PI * 2), n.fill());
  }
  n.restore();
}
function Wn(e, n) {
  let t = [1, 2, 3, 5, 7, 11].map((r) => [r, e() * 6.28, (0.06 + 0.14 * e()) * 2 / r]), f = [];
  for (let r = 0; r < 40; r++) {
    let o = r / 40 * Math.PI * 2, a = 1;
    t.forEach(([i, u, l]) => {
      a += l * Math.sin(i * o + u);
    }), f.push([Math.cos(o) * n * a, Math.sin(o) * n * a]);
  }
  return f;
}
function qt(e, n, t, f, r) {
  e.beginPath(), n.forEach((o, a) => {
    a ? e.lineTo(t + o[0] * r, f + o[1] * r) : e.moveTo(t + o[0] * r, f + o[1] * r);
  }), e.closePath(), e.fill();
}
function er(e, n, t, f, r) {
  let o = typeof f.wearIntensity == "number" ? f.wearIntensity : 1;
  if (o <= 0) return;
  let a = ne(f.seed * 47 + 5), i = Math.min(n, t), u = n * (0.2 + 0.6 * a()), l = t * (0.2 + 0.6 * a()), p = i * (0.03 + 0.015 * a()) * o, d = r ? u : n - u, m = (r ? 1 : 0.5) * o, g = [16, 22, 58], c = Wn(a, p);
  e.save(), e.fillStyle = ie(g, 0.07 * m), qt(e, c, d, l, 1.45), qt(e, c, d, l, 1.22), e.fillStyle = ie(g, 0.86 * m), e.filter = "blur(0.5px)", qt(e, c, d, l, 1), e.filter = "none", e.fillStyle = ie(g, 0.86 * m);
  for (let k = 0, I = 6 + Math.floor(a() * 5); k < I; k++) {
    let L = a() * 6.28, R = p * (1.5 + 2.4 * a()), U = p * (0.16 + 0.14 * a()) * (1.6 - R / (p * 4));
    e.beginPath(), e.arc(d + Math.cos(L) * R, l + Math.sin(L) * R, Math.max(U, 0.8), 0, Math.PI * 2), e.fill();
  }
  let y = a() * 6.28, w = p * (1.6 + 1.2 * a()), M = Math.cos(y), b = Math.sin(y), s = [], E = [];
  for (let k = 0; k <= 10; k++) {
    let I = k / 10, L = p * 0.42 * Math.pow(1 - I, 1.3) * (0.85 + 0.3 * a()), R = p * 0.7 + w * I;
    s.push([M * R - b * L, b * R + M * L]), E.push([M * R + b * L, b * R - M * L]);
  }
  e.fillStyle = ie(g, 0.6 * m), e.beginPath(), s.concat(E.reverse()).forEach((k, I) => {
    I ? e.lineTo(d + k[0], l + k[1]) : e.moveTo(d + k[0], l + k[1]);
  }), e.closePath(), e.fill(), e.strokeStyle = ie(g, 0.28 * m), e.lineWidth = 0.9, e.lineCap = "round";
  for (let k = 0; k < 18; k++) {
    let I = a() * 6.28, L = p * (0.95 + 0.1 * a()), R = L + p * (0.3 + 0.9 * a());
    e.beginPath(), e.moveTo(d + Math.cos(I) * L, l + Math.sin(I) * L), e.lineTo(d + Math.cos(I + 0.05) * R, l + Math.sin(I + 0.05) * R), e.stroke();
  }
  e.restore();
}
function tr(e, n, t, f) {
  let r = ne(f.seed * 41 + 2), o = De(f.seed + 19), a = r() * Math.PI * 2, i = Math.cos(a), u = Math.sin(a), l = 96, p = Math.round(l * t / n), d = Ee(l, p, !0), m = d.getContext("2d"), g = m.createImageData(l, p), c = g.data;
  for (let y = 0; y < p; y++) for (let w = 0; w < l; w++) {
    let M = H((w / l - 0.5) * i + (y / p - 0.5) * u + 0.5), b = Math.pow(M, 2.4) * (0.45 + 0.55 * o(w * 0.12, y * 0.12)), s = (y * l + w) * 4;
    c[s] = 165, c[s + 1] = 112, c[s + 2] = 45, c[s + 3] = Math.round(255 * 0.42 * b);
  }
  m.putImageData(g, 0, 0), e.save(), e.imageSmoothingQuality = "high", e.drawImage(d, 0, 0, n, t), e.restore();
}
function nr(e, n, t, f) {
  let r = typeof f.wearIntensity == "number" ? f.wearIntensity : 1;
  if (r <= 0) return;
  let o = ne(f.seed * 61 + 11), a = Math.min(n, t) / 900, i = [[150, 78, 30], [170, 96, 40], [128, 62, 24]];
  e.save(), e.globalCompositeOperation = "multiply";
  for (let u = 0, l = 0; u < 150 && l < 900; l++) {
    let p = o() * n, d = o() * t, m = Math.max(Math.abs(p / n - 0.5), Math.abs(d / t - 0.5)) * 2;
    if (o() > 0.15 + 0.85 * m * m * m) continue;
    u++;
    let g = o() < 0.4, c = a * (g ? 4 + Math.pow(o(), 1.5) * 15 : 1 + Math.pow(o(), 2) * 5) * r, y = i[Math.floor(o() * 3)], w = (0.34 + 0.4 * o()) * r, M = e.createRadialGradient(0, 0, c * (g ? 0 : 0.55), 0, 0, c);
    g ? (M.addColorStop(0, ie(y, w * 0.6)), M.addColorStop(0.55, ie(y, w * 0.4)), M.addColorStop(1, ie(y, 0))) : (M.addColorStop(0, ie(y, w * 0.7)), M.addColorStop(0.85, ie(y, w * 0.8)), M.addColorStop(0.97, ie(y, w * 1.15)), M.addColorStop(1, ie(y, 0))), e.save(), e.translate(p, d), e.rotate(o() * 3.14), e.scale(1, g ? 0.55 + 0.45 * o() : 1), e.fillStyle = M, e.beginPath(), e.arc(0, 0, c, 0, Math.PI * 2), e.fill(), e.restore();
  }
  e.restore();
}
function rr(e, n, t, f, r) {
  let o = ne(f.seed * 59 + 9), a = De(f.seed + 23), i = typeof f.stamp == "object" && f.stamp ? f.stamp : { text: String(f.stamp || "RECEIVED") }, u = String(i.text || "RECEIVED").toUpperCase(), l = o() < 0.6 ? [176, 26, 36] : [34, 64, 150];
  if (i.color) {
    let R = i.color.toLowerCase().trim();
    if (R === "red") l = [176, 26, 36];
    else if (R === "blue") l = [34, 64, 150];
    else if (R === "purple") l = [128, 32, 140];
    else if (R === "green") l = [34, 128, 50];
    else {
      let U = Ne(i.color);
      U && (l = U.map((z) => Math.round(z * 255)));
    }
  }
  let p = Ee(1, 1).getContext("2d");
  p.font = 'bold 100px "Courier Prime", monospace', p.letterSpacing = "12px";
  let d = p.measureText(u).width / 100, m = n * 0.44, g = m / (d + 1.2), c = g * 2.1, y = -(0.14 + 0.17 * o());
  typeof i.angle == "number" && Number.isFinite(i.angle) && (y = i.angle);
  let w = n * (0.46 + 0.1 * o());
  i.align === "left" ? w = m / 2 + n * 0.08 : i.align === "right" ? w = n - m / 2 - n * 0.08 : i.align === "center" && (w = n / 2);
  let M = Math.min(t - c / 2 - 30, Math.max(t * 0.55, r + c / 2 + 24)), b = Math.ceil(Math.hypot(m, c) + g * 0.8), s = Ee(b, b, !0), E = s.getContext("2d");
  E.translate(b / 2, b / 2), E.fillStyle = E.strokeStyle = ie(l, 1), E.textAlign = "center", E.textBaseline = "middle", E.font = `bold ${g}px "Courier Prime", monospace`, E.letterSpacing = g * 0.12 + "px", E.lineWidth = g * 0.13, E.strokeRect(-m / 2, -c / 2, m, c), E.globalAlpha = 0.5, E.lineWidth = g * 0.1, E.strokeRect(-m / 2 + g * 0.07, -c / 2 - g * 0.05, m, c), E.globalAlpha = 1, E.lineWidth = g * 0.05, E.strokeRect(-m / 2 + g * 0.3, -c / 2 + g * 0.3, m - g * 0.6, c - g * 0.6), E.fillText(u, -g * 0.06, g * 0.05);
  let k = E.getImageData(0, 0, b, b), I = k.data, L = b / 2;
  for (let R = 0; R < I.length; R += 4) {
    if (!I[R + 3]) continue;
    let U = R / 4, z = U % b, A = Math.floor(U / b), N = (z - L) / (m / 2), X = (A - L) / (c / 2), J = 1 - 0.25 * Math.min(1, N * N + X * X), W = H((a(z / (g * 1.5), A / (g * 1.5)) - 0.25) * 3.2) * J * (o() < 0.94 ? 1 : 0.3);
    I[R + 3] = Math.round(I[R + 3] * W);
  }
  E.putImageData(k, 0, 0), e.save(), e.globalCompositeOperation = "multiply", e.globalAlpha = 0.9, e.translate(w, M), e.rotate(y), e.drawImage(s, -b / 2, -b / 2), e.restore();
}
function or(e, n, t, f) {
  let r = ne(f.seed * 53 + 7), o = n * (0.24 + 0.04 * r()), a = n * 0.1;
  [[0.1, 0.05, 0.7], [0.9, 0.05, -0.7]].forEach(([i, u, l]) => {
    let p = n * (i + (r() - 0.5) * 0.03), d = t * (u + (r() - 0.5) * 0.02), m = l + (r() - 0.5) * 0.1;
    e.save(), e.translate(p, d), e.rotate(m);
    let g = [];
    for (let w = 0; w <= 6; w++) g.push([o / 2 - (w % 2 ? 0 : 2 + 4 * r()), -a / 2 + a * w / 6]);
    let c = () => {
      e.beginPath(), e.moveTo(-o / 2, -a / 2), g.forEach((w) => e.lineTo(w[0], w[1])), e.lineTo(-o / 2, a / 2), e.closePath();
    };
    c(), e.fillStyle = "rgba(226,176,96,0.48)", e.fill();
    let y = e.createLinearGradient(0, -a / 2, 0, a / 2);
    y.addColorStop(0, "rgba(255,248,230,0)"), y.addColorStop(0.3, "rgba(255,248,230,0.3)"), y.addColorStop(0.5, "rgba(255,248,230,0.06)"), y.addColorStop(1, "rgba(255,248,230,0)"), e.fillStyle = y, e.fill(), c(), e.strokeStyle = "rgba(140,92,36,0.5)", e.lineWidth = 2, e.stroke(), e.fillStyle = "rgba(140,92,36,0.16)", e.fillRect(-o / 2, -a / 2, o * 0.03, a);
    for (let w = 0, M = 6 + Math.floor(r() * 4); w < M; w++)
      e.fillStyle = `rgba(70,46,22,${0.3 + 0.3 * r()})`, e.beginPath(), e.arc((r() - 0.5) * o * 0.8, (r() - 0.5) * a * 0.7, 1 + 2 * r(), 0, Math.PI * 2), e.fill();
    e.restore();
  });
}
function ar(e, n, t, f, r) {
  let o = ne(f.seed * 71 + 3), a = 54 + o() * 16, i = 48 + o() * 16, u = -0.52 + (o() - 0.5) * 0.15;
  if (e.save(), e.translate(r ? a : n - a, i), e.rotate(r ? u : -u), r) {
    e.fillStyle = "rgba(30, 20, 10, 0.7)", e.fillRect(-22, -3, 5, 6), e.fillRect(17, -3, 5, 6), e.fillStyle = "rgba(10, 10, 10, 0.35)", e.fillRect(-20, 1, 40, 5);
    let l = e.createLinearGradient(0, -3, 0, 3);
    l.addColorStop(0, "#c8cdd4"), l.addColorStop(0.3, "#ffffff"), l.addColorStop(0.7, "#858d99"), l.addColorStop(1, "#535b66"), e.fillStyle = l, e.fillRect(-20, -3, 40, 5), e.fillStyle = "rgba(140, 70, 30, 0.35)", e.fillRect(-8, -2, 6, 3);
  } else
    e.fillStyle = "rgba(30, 20, 10, 0.7)", e.fillRect(-22, -3, 5, 6), e.fillRect(17, -3, 5, 6), e.fillStyle = "#7a828e", e.fillRect(-18, -2, 12, 4), e.fillRect(6, -2, 12, 4);
  e.restore();
}
function ir(e, n, t, f, r) {
  let o = ne(f.seed * 79 + 5), a = n * (0.68 + 0.12 * o()), i = (o() - 0.5) * 0.08, u = Math.min(n, t) * 0.08 + 20, l = 22, p = 14, d = l / 2, m = p / 2;
  e.save(), e.translate(r ? a : n - a, 0), e.rotate(r ? i : -i);
  let g = (c) => {
    e.save(), e.translate(1.5, 2), e.strokeStyle = "rgba(20, 15, 10, 0.28)", e.lineWidth = 4, e.lineCap = "round", e.lineJoin = "round", c(), e.stroke(), e.restore(), e.strokeStyle = "#5a626d", e.lineWidth = 4, e.lineCap = "round", e.lineJoin = "round", c(), e.stroke(), e.strokeStyle = "#c5cbd3", e.lineWidth = 2.8, c(), e.stroke(), e.strokeStyle = "#ffffff", e.lineWidth = 1, c(), e.stroke();
  };
  g(r ? () => {
    e.beginPath(), e.moveTo(d, 0), e.lineTo(d, u - d), e.arc(0, u - d, d, 0, Math.PI, !1), e.lineTo(-d, 0);
  } : () => {
    e.beginPath(), e.moveTo(m, 0);
    let c = u * 0.72;
    e.lineTo(m, c - m), e.arc(0, c - m, m, 0, Math.PI, !1), e.lineTo(-m, 0);
  }), e.restore();
}
function sr(e, n, t, f) {
  if (!f) return;
  let r = typeof f == "string" ? f : f.text || "", o = typeof f == "object" && f.symbol || "";
  if (!r && !o) return;
  let a = n / 2, i = t / 2, u = Math.min(n, t) * 0.22, l = (p, d, m, g) => {
    e.save(), e.translate(a + p, i + d), e.fillStyle = m, e.strokeStyle = g, e.textAlign = "center", e.textBaseline = "middle", e.lineWidth = 2.5, e.beginPath(), e.arc(0, 0, u, 0, Math.PI * 2), e.stroke(), e.lineWidth = 1, e.beginPath(), e.arc(0, 0, u - 12, 0, Math.PI * 2), e.stroke(), o && r ? (e.font = `${Math.round(u * 0.55)}px serif`, e.fillText(o, 0, -u * 0.2), e.font = `bold ${Math.round(u * 0.18)}px "Courier Prime", monospace`, e.letterSpacing = "6px", e.fillText(r.toUpperCase(), 0, u * 0.45)) : o ? (e.font = `${Math.round(u * 0.85)}px serif`, e.fillText(o, 0, 0)) : (e.font = `bold ${Math.max(22, Math.round(u * 0.22))}px "Courier Prime", monospace`, e.letterSpacing = "8px", e.fillText(r.toUpperCase(), 0, 0)), e.restore();
  };
  e.save(), l(-1.5, -1.5, "rgba(255, 255, 255, 0.08)", "rgba(255, 255, 255, 0.12)"), l(1.5, 1.5, "rgba(40, 30, 20, 0.06)", "rgba(40, 30, 20, 0.09)"), l(0, 0, "rgba(120, 110, 100, 0.05)", "rgba(120, 110, 100, 0.07)"), e.restore();
}
function zt(e, n, t, f) {
  let r = f && typeof f.symbol == "string" && f.symbol ? f.symbol : "V", o = "rgba(145, 24, 28, 0.95)", a = "rgba(95, 12, 16, 0.85)", i = "rgba(85, 10, 14, 0.95)", u = f?.color;
  if (Array.isArray(u) && u.length === 3) {
    let [l, p, d] = u.map((m) => Math.round(m * 255));
    o = `rgba(${l}, ${p}, ${d}, 0.95)`, a = `rgba(${Math.round(l * 0.65)}, ${Math.round(p * 0.65)}, ${Math.round(d * 0.65)}, 0.85)`, i = `rgba(${Math.round(l * 0.55)}, ${Math.round(p * 0.55)}, ${Math.round(d * 0.55)}, 0.95)`;
  } else if (typeof u == "string") {
    let l = u.toLowerCase().trim();
    if (l === "gold")
      o = "rgba(212, 165, 45, 0.95)", a = "rgba(150, 110, 25, 0.85)", i = "rgba(120, 85, 18, 0.95)";
    else if (l === "burgundy")
      o = "rgba(108, 16, 38, 0.95)", a = "rgba(70, 8, 22, 0.85)", i = "rgba(58, 6, 18, 0.95)";
    else if (l === "red")
      o = "rgba(155, 24, 28, 0.95)", a = "rgba(98, 12, 16, 0.85)", i = "rgba(85, 10, 14, 0.95)";
    else {
      let p = Ne(u);
      if (p) {
        let [d, m, g] = p.map((c) => Math.round(c * 255));
        o = `rgba(${d}, ${m}, ${g}, 0.95)`, a = `rgba(${Math.round(d * 0.65)}, ${Math.round(m * 0.65)}, ${Math.round(g * 0.65)}, 0.85)`, i = `rgba(${Math.round(d * 0.55)}, ${Math.round(m * 0.55)}, ${Math.round(g * 0.55)}, 0.95)`;
      }
    }
  }
  e.save(), e.save(), e.translate(n + 2, t + 3), e.fillStyle = "rgba(20, 10, 5, 0.3)", e.beginPath();
  for (let l = 0; l <= Math.PI * 2 + 0.01; l += 0.15) {
    let p = 50 * (1 + 0.08 * Math.sin(l * 8));
    l === 0 ? e.moveTo(Math.cos(l) * p, Math.sin(l) * p) : e.lineTo(Math.cos(l) * p, Math.sin(l) * p);
  }
  e.fill(), e.restore(), e.save(), e.translate(n, t), e.fillStyle = o, e.beginPath();
  for (let l = 0; l <= Math.PI * 2 + 0.01; l += 0.15) {
    let p = 48 * (1 + 0.08 * Math.sin(l * 8));
    l === 0 ? e.moveTo(Math.cos(l) * p, Math.sin(l) * p) : e.lineTo(Math.cos(l) * p, Math.sin(l) * p);
  }
  e.fill(), e.strokeStyle = a, e.lineWidth = 3, e.beginPath(), e.arc(0, 0, 32, 0, Math.PI * 2), e.stroke(), e.strokeStyle = "rgba(255, 255, 255, 0.2)", e.lineWidth = 1.5, e.beginPath(), e.arc(-1, -1, 31, Math.PI * 0.8, Math.PI * 1.7), e.stroke(), e.fillStyle = i, e.font = 'bold 32px "Caveat", cursive', e.textAlign = "center", e.textBaseline = "middle", e.fillText(r, 0, 2), e.restore(), e.restore();
}
function lr(e, n, t, f, r) {
  e.save(), e.strokeStyle = "rgba(255, 252, 240, 0.45)", e.lineWidth = 1.2;
  let o = (a, i, u, l, p) => {
    e.beginPath(), e.moveTo(a, i), e.lineTo(a + u * p + (r() - 0.5) * 3, i + l * p + (r() - 0.5) * 3), e.stroke();
  };
  for (let a = 4; a < n - 4; a += 4 + r() * 6)
    o(a, 2, (r() - 0.5) * 0.5, 1, 3 + r() * 7), o(a, t - 2, (r() - 0.5) * 0.5, -1, 3 + r() * 7);
  for (let a = 4; a < t - 4; a += 4 + r() * 6)
    o(2, a, 1, (r() - 0.5) * 0.5, 3 + r() * 7), o(n - 2, a, -1, (r() - 0.5) * 0.5, 3 + r() * 7);
  e.restore();
}
function fr(e, n, t, f, r) {
  let o = ne(f.seed * 67 + 13), a = n * (0.25 + 0.5 * o()), i = t * (0.3 + 0.45 * o()), u = Math.min(n, t) * (0.12 + 0.08 * o()), l = r ? a : n - a;
  e.save(), e.globalCompositeOperation = "multiply";
  let p = e.createRadialGradient(l, i, u * 0.2, l, i, u);
  p.addColorStop(0, "rgba(140, 120, 70, 0.45)"), p.addColorStop(0.65, "rgba(150, 130, 80, 0.30)"), p.addColorStop(1, "rgba(150, 130, 80, 0)"), e.fillStyle = p, e.beginPath();
  for (let d = 0; d <= Math.PI * 2 + 0.01; d += 0.1) {
    let m = u * (1 + 0.12 * Math.sin(d * 5 + o() * 3));
    d === 0 ? e.moveTo(l + Math.cos(d) * m, i + Math.sin(d) * m) : e.lineTo(l + Math.cos(d) * m, i + Math.sin(d) * m);
  }
  e.fill(), e.restore();
}
function ur(e, n, t, f, r) {
  let o = Math.min(n, t) * 0.15;
  if (e.save(), r) {
    e.fillStyle = "rgba(10, 10, 15, 0.3)", e.beginPath(), e.moveTo(n - o - 8, 0), e.lineTo(n, o + 8), e.lineTo(n - o, o), e.closePath(), e.fill();
    let a = e.createLinearGradient(n - o, 0, n, o);
    a.addColorStop(0, "rgba(235, 225, 210, 0.95)"), a.addColorStop(1, "rgba(195, 185, 170, 0.95)"), e.fillStyle = a, e.beginPath(), e.moveTo(n - o, 0), e.lineTo(n, o), e.lineTo(n - o, o), e.closePath(), e.fill(), e.strokeStyle = "rgba(60, 50, 40, 0.4)", e.lineWidth = 2, e.beginPath(), e.moveTo(n - o, 0), e.lineTo(n, o), e.stroke();
  }
  e.restore();
}
function pr(e, n, t, f) {
  let r = ne(f.seed * 83 + 7);
  e.save(), e.strokeStyle = "rgba(120, 140, 170, 0.12)", e.lineWidth = 3;
  for (let o = 0; o < 6; o++) {
    let a = t * (0.2 + 0.12 * o + 0.04 * r());
    e.beginPath(), e.moveTo(0, a), e.bezierCurveTo(n * 0.33, a + 18 * (r() - 0.5), n * 0.66, a + 18 * (r() - 0.5), n, a), e.stroke();
  }
  e.restore();
}
function dr(e, n, t, f) {
  let r = ne(f.seed * 89 + 11);
  e.save(), e.strokeStyle = "rgba(255, 255, 255, 0.28)", e.lineWidth = 1;
  for (let o = 0; o < 14; o++) {
    let a = r() * n, i = r() * t, u = r() * Math.PI, l = 60 + r() * 120;
    e.beginPath(), e.moveTo(a, i), e.lineTo(a + Math.cos(u) * l, i + Math.sin(u) * l), e.stroke();
  }
  e.restore();
}
function an(e, n, t) {
  if (!e.hiddenInk) return null;
  let f = Ee(n, t, !0), r = f.getContext("2d"), o = Math.round(n * 0.12);
  r.fillStyle = "#fff", r.textAlign = "center", r.filter = "blur(0.7px)", r.font = `${o}px "Caveat", cursive`, r.translate(n / 2, t * 0.7), r.rotate(-0.1), e.hiddenInk.split(`
`).forEach((u, l) => r.fillText(u, 0, l * o * 1.05));
  let a = r.getImageData(0, 0, n, t).data, i = new Float32Array(n * t);
  for (let u = 0; u < t; u++) for (let l = 0; l < n; l++) i[u * n + l] = a[((t - 1 - u) * n + l) * 4 + 3] / 255;
  return i;
}
function Ke(e, n, t, f, r) {
  let o = [e, n];
  for (let a = 0; a < f; a++) {
    let i = [o[0]];
    for (let u = 1; u < o.length; u++) {
      let l = o[u - 1], p = o[u], d = (l[0] + p[0]) / 2, m = (l[1] + p[1]) / 2, g = p[0] - l[0], c = p[1] - l[1], y = Math.hypot(g, c), w = (t() - 0.5) * y * r;
      i.push([d - c / y * w, m + g / y * w], p);
    }
    o = i;
  }
  return o;
}
async function Xt(e, n, t = null) {
  let f = Math.round(n.w * St / 2), r = Math.round(n.h * St / 2), o = Ee(f, r, !0), a = o.getContext("2d");
  a.fillStyle = "#fff", a.fillRect(0, 0, f, r);
  let i = Ee(f, r, !0), u = i.getContext("2d");
  u.fillStyle = "#000", u.fillRect(0, 0, f, r);
  let l = ne(e.seed * 13 + 3);
  if (a.fillStyle = "#000", u.strokeStyle = "#fff", u.lineWidth = 2.2, u.filter = "blur(0.8px)", e.type === "form")
    for (let s = 22; s < r - 6; s += 24) [15, f - 15].forEach((E) => {
      a.beginPath(), a.arc(E, s, 5.5, 0, Math.PI * 2), a.fill();
    });
  if (e.type === "notebook") {
    let s = Ke([4, 0], [4, r], l, 7, 0.05);
    a.beginPath(), a.moveTo(0, 0), s.forEach((E) => a.lineTo(E[0] + l() * 2, E[1])), a.lineTo(0, r), a.closePath(), a.fill();
    for (let E = 18; E < r; E += 22)
      a.beginPath(), a.arc(2, E, 5 + l() * 1.5, 0, Math.PI * 2), a.fill();
    u.beginPath(), s.forEach((E, k) => k ? u.lineTo(E[0] + 1, E[1]) : u.moveTo(E[0] + 1, E[1])), u.stroke();
  }
  if (e.type === "envelope") {
    let s = n.flap / n.h * r;
    a.beginPath(), a.moveTo(-2, -2), a.lineTo(f / 2, -2), a.lineTo(f / 2, 3), a.lineTo(-2, s), a.closePath(), a.fill(), a.beginPath(), a.moveTo(f + 2, -2), a.lineTo(f / 2, -2), a.lineTo(f / 2, 3), a.lineTo(f + 2, s), a.closePath(), a.fill();
  }
  if (e.type === "punchcard") {
    a.beginPath(), a.moveTo(-2, -2), a.lineTo(26, -2), a.lineTo(-2, 26), a.closePath(), a.fill();
    let s = (e.text.split(`
`)[0] || "").slice(0, 80), E = 17, I = (f - 17 - E) / 79, L = r * 0.23, R = (r * 0.94 - L) / 11;
    for (let U = 0; U < s.length; U++) {
      let z = on(s[U]), A = E + U * I;
      for (let N of z) {
        let X = L + N * R;
        a.fillRect(A - 2.5, X - 5, 5, 10);
      }
    }
  }
  if (e.type === "parchment" || e.type === "postcard" || e.states.includes("aged")) {
    let s = Ke([-2, 3], [f + 2, 3], l, 5, 0.12), E = Ke([-2, r - 3], [f + 2, r - 3], l, 5, 0.12), k = Ke([3, -2], [3, r + 2], l, 5, 0.12), I = Ke([f - 3, -2], [f - 3, r + 2], l, 5, 0.12);
    u.lineWidth = 2.2, [s, E, k, I].forEach((z) => {
      u.beginPath(), z.forEach((A, N) => N ? u.lineTo(A[0], A[1]) : u.moveTo(A[0], A[1])), u.stroke();
    }), u.lineWidth = 1;
    let L = Ee(32, 32), R = L.getContext("2d");
    R.strokeStyle = "#fff", R.lineWidth = 1, R.filter = "blur(0.8px)";
    let U = (z, A, N, X, J) => {
      let W = z + N * J + (l() - 0.5) * 2, Se = A + X * J + (l() - 0.5) * 2, ye = Math.floor(Math.min(z, W)) - 8, ce = Math.floor(Math.min(A, Se)) - 8;
      R.clearRect(0, 0, 32, 32), R.beginPath(), R.moveTo(z - ye, A - ce), R.lineTo(W - ye, Se - ce), R.stroke(), u.save(), u.filter = "none", u.drawImage(L, ye, ce), u.restore();
    };
    for (let z = 2; z < f - 2; z += 3 + l() * 4)
      U(z, 2, (l() - 0.5) * 0.6, 1, 2 + l() * 4), U(z, r - 2, (l() - 0.5) * 0.6, -1, 2 + l() * 4);
    for (let z = 2; z < r - 2; z += 3 + l() * 4)
      U(2, z, 1, (l() - 0.5) * 0.6, 2 + l() * 4), U(f - 2, z, -1, (l() - 0.5) * 0.6, 2 + l() * 4);
  }
  if (e.states.includes("torn")) {
    let s = Math.floor(l() * 3), E, k, I;
    s === 0 ? (E = [f * (0.5 + 0.25 * l()), -2], k = [f + 2, r * (0.2 + 0.25 * l())], I = [[f + 2, -2]]) : s === 1 ? (E = [-2, r * (0.72 + 0.12 * l())], k = [f + 2, r * (0.72 + 0.12 * l())], I = [[f + 2, r + 2], [-2, r + 2]]) : (E = [f * (0.3 + 0.25 * l()), r + 2], k = [-2, r * (0.55 + 0.2 * l())], I = [[-2, r + 2]]);
    let L = Ke(E, k, l, 8, 0.22);
    a.beginPath(), L.forEach((R, U) => U ? a.lineTo(R[0], R[1]) : a.moveTo(R[0], R[1])), I.forEach((R) => a.lineTo(R[0], R[1])), a.closePath(), a.fill(), u.lineWidth = 3.2, u.beginPath(), L.forEach((R, U) => U ? u.lineTo(R[0], R[1]) : u.moveTo(R[0], R[1])), u.stroke();
  }
  let d = a.getImageData(0, 0, f, r).data, m = u.getImageData(0, 0, f, r).data, g = t ? await Et.run("burn", [{ seed: e.seed, form: t === "singed" ? "singed" : e.burn }, f, r]) : null, c = a.createImageData(f, r), y = c.data, w = [], M = 1 / 0;
  for (let s = 0; s < r; s++) for (let E = 0; E < f; E++) {
    let k = (s * f + E) * 4;
    if (y[k] = d[k], y[k + 1] = 0, y[k + 2] = m[k], g) {
      let I = g[s * f + E];
      y[k + 3] = Math.round(H(I / 1.4) * 255), M = Math.min(M, I), t === "burn" && E % 3 === 0 && s % 3 === 0 && d[k] > 128 && w.push((E + 0.5) / f, 1 - (s + 0.5) / r, I);
    } else y[k + 3] = 255;
  }
  let b = Ee(f, r);
  return b.getContext("2d").putImageData(c, 0, 0), { canvas: b, burnPts: t === "burn" ? new Float32Array(w) : null, lo: g ? Math.max(0, M) : 0 };
}

// .build/shaders.js
var sn = `#version 300 es
precision highp float;in vec2 aXY;uniform sampler2D uH;uniform int uShape;uniform float uP,uK0,uKres,uA0,uAres,uScale,uSeedA,uSquash,uRoll,uCurl,uTear,uStubX,uIsStub,uFoldSide,uFoldBw,uFoldY,uEdge,uThick,uFoldDir;uniform vec2 uHalf;uniform mat4 uModel,uProj;out vec3 vPos;out vec3 vNrm;out vec2 vUv;out float vE;out float vAmp;out float vStress;float Hf(vec2 xy){return textureLod(uH,xy/(2.0*uHalf)+0.5,0.0).r;}vec3 rotY(vec3 v,float a){float c=cos(a),s=sin(a);return vec3(c*v.x+s*v.z,v.y,-s*v.x+c*v.z);}vec3 rotZ(vec3 v,float a){float c=cos(a),s=sin(a);return vec3(c*v.x-s*v.y,s*v.x+c*v.y,v.z);}vec3 bend(float d,float th,float bw){float t=max(abs(th),1e-4),R=bw/t,L=R*t;if(d<L){float a=d/R;return vec3(R*sin(a),R*(1.0-cos(a)),a);}return vec3(R*sin(t)+(d-L)*cos(t),R*(1.0-cos(t))+(d-L)*sin(t),t);}float foldStress(vec2 xy){float bw=max(uFoldBw,0.008);if(uShape==3){return max(smoothstep(bw*2.2,0.0,abs(xy.x)),smoothstep(bw*3.2,0.0,abs(xy.y)));}else if(uShape==4){return smoothstep(bw*2.2,0.0,abs(xy.x));}else if(uShape==5){float y3=uHalf.y/3.0;return max(smoothstep(bw*2.2,0.0,abs(xy.y+y3*1.08)),smoothstep(bw*3.2,0.0,abs(xy.y-y3)));}else if(uShape==6){return smoothstep(bw*2.2,0.0,abs(xy.y-uFoldY));}else if(uShape==7){float x3=uHalf.x*0.333;return max(smoothstep(bw*2.2,0.0,abs(xy.x+x3)),max(smoothstep(bw*2.6,0.0,abs(xy.x)),smoothstep(bw*3.2,0.0,abs(xy.x-x3))));}else if(uShape==8){return max(smoothstep(bw*2.2,0.0,abs(xy.x)),smoothstep(bw*2.6,0.0,abs(xy.y)));}return 0.0;}void foldX(inout vec3 p,inout vec3 n,float x0,float s,float th,float bw){float d=(p.x-x0)*s;if(d<=0.0||abs(th)<1e-4)return;vec3 c=bend(d,th,bw);float g=sign(th),ca=cos(c.z),sa=g*sin(c.z),z0=p.z;p.x=x0+s*(c.x-sa*z0);p.z=g*c.y+ca*z0;n=vec3(ca*n.x-s*sa*n.z,n.y,s*sa*n.x+ca*n.z);}void foldY(inout vec3 p,inout vec3 n,float y0,float s,float th,float bw){float d=(p.y-y0)*s;if(d<=0.0||abs(th)<1e-4)return;vec3 c=bend(d,th,bw);float g=sign(th),ca=cos(c.z),sa=g*sin(c.z),z0=p.z;p.y=y0+s*(c.x-sa*z0);p.z=g*c.y+ca*z0;n=vec3(n.x,ca*n.y-s*sa*n.z,s*sa*n.y+ca*n.z);}vec3 place(vec2 xy,out float e,out float amp,out vec3 n){vec3 p=vec3(xy,0.0);n=vec3(0.0,0.0,1.0);if(uShape==0){float s=length(xy),sn=s/length(uHalf);float q=clamp(uP*1.5-sn*0.5+0.14*sn*sin(atan(xy.y,xy.x)*3.0+uSeedA),0.0,1.0);e=q*q*(3.0-2.0*q);float k=mix(uKres,uK0,(1.0-e)*(1.0-e));if(s>1e-6){float th=s*k,st=sin(th),ct=cos(th);vec2 dir=xy/s;n=vec3(st*dir,ct);p=vec3(st/k*dir,(ct-1.0)/k);}float sq=mix(uSquash,1.0,e);float expan=mix(1.0+(1.0-uSquash)*0.3,1.0,e);p.z*=sq;p.xy*=expan;n=normalize(vec3(n.xy/expan,n.z/sq));amp=mix(uA0,uAres,pow(e,2.2));}else if(uShape==1){e=uP;float L=2.0*uHalf.x*e,s=xy.x+uHalf.x;if(s>L){float ph=(s-L)/uRoll;float r=uRoll*(1.0-0.07*ph/6.2831853);p=vec3(L-uHalf.x+r*sin(ph),xy.y,r*(1.0-cos(ph)));n=vec3(-sin(ph),0.0,cos(ph));}p.x+=(uHalf.x-uRoll)*(1.0-e);amp=mix(uA0,uAres,e);}else if(uShape==2){e=uP;float k=uK0*(1.0-e)*(1.0-e);if(k>1e-2){float a=(xy.y+uHalf.y)*k;float r=1.0/k-uRoll*a/6.2831853;vec2 ax=vec2(-uHalf.y,-1.0/k);p=vec3(xy.x,ax.x+r*sin(a),ax.y+r*cos(a));n=vec3(0.0,sin(a),cos(a));float g=pow(1.0-e,3.0);float axv=abs(xy.x)/uHalf.x;float neck=smoothstep(0.5,0.8,axv),fl=smoothstep(0.82,1.0,axv);float sc=mix(1.0,mix(1.0,0.17*(1.0+3.2*fl),neck),g);float tw=sign(xy.x)*(neck*3.4+fl*1.3)*g;float c=cos(tw),sn=sin(tw);vec2 rv=(p.yz-ax)*sc;p.yz=ax+vec2(c*rv.x-sn*rv.y,sn*rv.x+c*rv.y);n.yz=vec2(c*n.y-sn*n.z,sn*n.y+c*n.z);n=normalize(n);}p.y+=uHalf.y*(1.0-e);p.z+=(1.0/uK0)*(1.0-e);amp=mix(uA0,uAres,e);}else if(uShape==6){e=uP;foldY(p,n,uFoldY,1.0,mix(3.12,-1.1,smoothstep(0.0,1.0,e)),uFoldBw);p.y-=(uFoldY-uHalf.y)*0.5;amp=mix(uA0,uAres,e);}else if(uShape==7){e=uP;float em=smoothstep(0.0,1.0,e);float a=3.12*(1.0-em);float x3=uHalf.x*0.333;foldX(p,n,-x3,-1.0,a,uFoldBw);foldX(p,n,0.0,1.0,-a,uFoldBw*1.5);foldX(p,n,x3,1.0,a,uFoldBw*2.0);p.x*=mix(0.28,1.0,em);amp=mix(uA0,uAres,e);}else if(uShape==8){e=uP;float em=smoothstep(0.0,1.0,e);float a=3.12*(1.0-em);foldX(p,n,0.0,1.0,a,uFoldBw);foldY(p,n,0.0,-1.0,a,uFoldBw*1.5);p.xy*=mix(0.58,1.0,em);amp=mix(uA0,uAres,e);}else{e=uP;float e2=smoothstep(0.0,0.5,e),e1=smoothstep(0.5,1.0,e);if(uShape==3){foldX(p,n,0.0,1.0,3.12*(1.0-e1),uFoldBw);foldY(p,n,0.0,1.0,3.12*(1.0-e2),uFoldBw*2.6);p.x+=uHalf.x*0.5*(1.0-e1);p.y+=uHalf.y*0.5*(1.0-e2);}else if(uShape==4){float em=smoothstep(0.0,1.0,e);foldX(p,n,0.0,uFoldSide,3.12*(1.0-em),uFoldBw);p.x+=uFoldSide*uHalf.x*0.5*(1.0-em);}else{float y3=uHalf.y/3.0;foldY(p,n,-y3*1.08,-1.0,uFoldDir*3.12*(1.0-e1),uFoldBw);foldY(p,n,y3,1.0,uFoldDir*3.12*(1.0-e2),uFoldBw*2.6);}amp=mix(uA0,uAres,e);}p+=n*Hf(xy)*amp;if(uIsStub>0.5&&uTear>0.0){vec3 piv=vec3(uStubX,0.0,0.0);p=rotY(rotZ(p-piv,-0.55*uTear),0.6*uTear)+piv+vec3(0.08*uTear,-1.1*uTear*uTear,0.12*uTear);n=rotY(rotZ(n,-0.55*uTear),0.6*uTear);}p.z-=uCurl*p.x*p.x;n=normalize(vec3(n.x+2.0*uCurl*p.x*n.z,n.y,n.z));return p;}void main(){float e,amp;vec3 nrm;vec3 p0=place(aXY,e,amp,nrm);if(uEdge>0.5)p0-=nrm*uThick*(nrm.z>=0.0?1.0:-1.0);vec4 w=uModel*vec4(p0,1.0);vPos=w.xyz;vNrm=mat3(uModel)*nrm;vUv=aXY/(2.0*uHalf)+0.5;vE=uShape==0?pow(e,2.2):e;vAmp=amp*uScale;vStress=foldStress(aXY);gl_Position=uProj*w;}`, ln = `#version 300 es
precision highp float;in vec3 vPos;in vec3 vNrm;in vec2 vUv;in float vE;in float vAmp;in float vStress;uniform sampler2D uH,uPrintF,uPrintB,uFx,uGrain;uniform vec2 uGrainK;uniform vec3 uCam,uColor,uL,uLampPos;uniform float uBump,uAge,uTime,uThru,uFront,uInkMax,uEdge,uDestroy,uLamp,uLampR;out vec4 frag;float hash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}vec3 perturb(vec3 pos,vec3 n,vec2 dH){vec3 sx=dFdx(pos),sy=dFdy(pos);vec3 r1=cross(sy,n),r2=cross(n,sx);float det=dot(sx,r1);return normalize(abs(det)*n-sign(det)*(dH.x*r1+dH.y*r2));}void main(){vec4 fx=texture(uFx,vUv);float pres=fx.r,sc=0.0;if(uFront>-0.5){float b=fx.a*1.4;pres=min(pres,smoothstep(uFront-0.004,uFront+0.012,b));sc=1.0-smoothstep(uFront,uFront+0.17,b);}if(pres<0.4)discard;float a=smoothstep(0.4,0.6,pres);bool front=gl_FrontFacing;vec3 n=normalize(vNrm)*(front?1.0:-1.0);vec3 L=normalize(uL);if(uEdge>0.5){float w=clamp((dot(n,L)+0.3)/1.3,0.0,1.0);vec3 ec=mix(uColor*vec3(0.8,0.76,0.7),vec3(0.08,0.06,0.05),smoothstep(0.55,0.9,sc))*(0.45+0.55*w);frag=vec4(ec*a,a);return;}vec4 h0=texture(uH,vUv);vec2 du=dFdx(vUv),dv=dFdy(vUv);vec4 hx=texture(uH,vUv+du),hy=texture(uH,vUv+dv);vec4 hx2=texture(uH,vUv-du),hy2=texture(uH,vUv-dv);vec3 toP=uLampPos-vPos;vec3 Lp=normalize(toP);float pool=pow(1.0-smoothstep(0.0,1.0,length(toP.xy)/uLampR),1.3)*uLamp;float grazD=clamp((1.0-L.z-0.4)/0.5,0.0,1.0);float grazP=smoothstep(0.2,0.75,1.0-Lp.z)*pool;float ink=uInkMax*mix(grazD,grazP*3.0,uLamp);vec2 dH=vec2(hx.r-h0.r,hy.r-h0.r)*vAmp*uBump*(1.0+1.6*pool)-vec2(hx.g-h0.g,hy.g-h0.g)*ink;n=perturb(vPos,n,dH);vec3 V=normalize(uCam-vPos);float wrap=clamp((dot(n,L)+0.08)/1.08,0.0,1.0);float wrapP=max(dot(n,Lp),0.0);float backL=max(0.0,-dot(n,L));float backLp=max(0.0,-dot(n,Lp))*pool;float backlight=backL+backLp*1.8;float ao=mix(1.0,0.42+0.58*smoothstep(-0.55,0.35,h0.r),1.0-vE);float fib=hash(floor(vUv*vec2(900.0,1180.0)));vec2 eu=min(vUv,1.0-vUv);float edge=smoothstep(0.0,0.05,min(eu.x,eu.y));vec3 col0=mix(uColor,uColor*vec3(0.93,0.84,0.66),uAge);vec3 alb=col0*(0.975+0.025*fib)*(0.93+0.07*edge);alb*=1.0+(texture(uGrain,vUv*uGrainK).r-0.94)*1.8;if(!front)alb*=0.9;float ridgeCurv=max(0.0,-((hx.r+hx2.r-2.0*h0.r)+(hy.r+hy2.r-2.0*h0.r)));float creaseStress=clamp(ridgeCurv*vAmp*140.0,0.0,1.0);float totalStress=clamp(vStress*0.75+creaseStress*0.6,0.0,1.0);float whitening=smoothstep(0.12,0.82,totalStress)*0.28;vec3 bleachCol=mix(vec3(0.985,0.98,0.96),vec3(1.0),fib*0.5);alb=mix(alb,max(alb,bleachCol),whitening);vec2 uvB=vec2(1.0-vUv.x,vUv.y),duB=vec2(-du.x,du.y),dvB=vec2(-dv.x,dv.y);vec4 pr,th=vec4(0.0);if(front)pr=textureGrad(uPrintF,vUv,du,dv);else pr=textureGrad(uPrintB,uvB,duB,dvB);float thruFactor=clamp(uThru*(1.0+3.2*backlight),0.0,0.92);if(uThru!=0.0){if(front)th=textureGrad(uPrintB,uvB,duB,dvB);else th=textureGrad(uPrintF,vUv,du,dv);vec3 inkSilhouette=mix(th.rgb,th.rgb*0.3+vec3(0.02),clamp(backlight*1.5,0.0,0.8));alb=mix(alb,inkSilhouette,th.a*thruFactor);alb+=col0*(uThru*(backL*0.4+backLp*0.7))*(1.0-th.a*0.85);}alb=mix(alb,pr.rgb,pr.a);alb=mix(alb,vec3(0.45,0.29,0.13),smoothstep(0.12,0.55,sc)*0.85);alb=mix(alb,vec3(0.06,0.045,0.04),smoothstep(0.55,0.9,sc));alb=mix(alb,vec3(0.99,0.985,0.96),fx.b*0.85);vec3 key=vec3(1.0,0.965,0.9),amb=vec3(0.62,0.64,0.7);vec3 warm=vec3(1.0,0.9,0.74);vec3 base=amb*0.3*ao+key*1.04*wrap*mix(1.0,ao,0.7)*mix(1.0,0.55,uLamp);base+=key*0.45*backL*uThru*mix(1.0,ao,0.5);float spot=wrapP*pool*mix(1.0,ao,0.5);vec3 col=alb*(base+warm*spot*max(vec3(0.0),vec3(1.15)-base));col+=key*0.03*pow(max(dot(n,normalize(L+V)),0.0),24.0)*(1.0-0.5*uLamp);col+=warm*0.06*pow(max(dot(n,normalize(Lp+V)),0.0),30.0)*pool;float rim=(1.0-smoothstep(0.42,0.66,pres))*smoothstep(0.6,0.95,sc);float fl=0.55+0.45*sin(uTime*6.0+vUv.x*37.0+vUv.y*23.0)*sin(uTime*2.3+vUv.y*51.0);col+=vec3(1.0,0.42,0.08)*rim*fl*(1.7+1.6*uDestroy);frag=vec4(col*a,a);}`, fn = `#version 300 es
in vec2 aQ;uniform vec3 uC;uniform vec2 uHS;uniform float uSoft;uniform mat4 uProj;out vec2 vL;void main(){vL=aQ*(uHS+vec2(uSoft*3.0));gl_Position=uProj*vec4(uC+vec3(vL,0.0),1.0);}`, un = `#version 300 es
precision highp float;in vec2 vL;uniform vec2 uHS;uniform float uR,uSoft,uA,uOpen,uFront,uFlip;uniform sampler2D uFx;out vec4 frag;float paperAt(vec2 uv){vec4 fx=texture(uFx,clamp(uv,0.0,1.0));return uFront>-0.5?min(fx.r,smoothstep(uFront-0.004,uFront+0.012,fx.a*1.4)):fx.r;}void main(){vec2 q=abs(vL)-uHS+vec2(uR);float d=length(max(q,0.0))+min(max(q.x,q.y),0.0)-uR;float pres=1.0;if(uOpen>0.0){vec2 uv=vL/(2.0*uHS)+0.5,o=vec2(uSoft)/(2.0*uHS);if(uFlip>0.5)uv.x=1.0-uv.x;float p=paperAt(uv)*2.0+paperAt(uv+vec2(o.x,0.0))+paperAt(uv-vec2(o.x,0.0))+paperAt(uv+vec2(0.0,o.y))+paperAt(uv-vec2(0.0,o.y));pres=mix(1.0,p/6.0,uOpen);}frag=vec4(0.0,0.0,0.0,uA*pres*(1.0-smoothstep(-uSoft,uSoft*2.5,d)));}`, pn = `#version 300 es
in vec3 aP;in vec4 aC;in float aS;uniform mat4 uProj;uniform float uPx;out vec4 vC;void main(){gl_Position=uProj*vec4(aP,1.0);gl_PointSize=max(1.0,aS*uPx/gl_Position.w);vC=aC;}`, dn = `#version 300 es
precision highp float;in vec4 vC;out vec4 frag;void main(){float a=smoothstep(0.5,0.05,length(gl_PointCoord-0.5))*vC.a;frag=vec4(vC.rgb*a,a);}`;

// .build/sound.js
var hn = {
  postcard: { freq: 290, q: 3.2, gain: 3 },
  shipping: { freq: 310, q: 3, gain: 3 },
  kraft: { freq: 310, q: 3, gain: 3 },
  punchcard: { freq: 330, q: 2.8, gain: 3.2 },
  polaroid: { freq: 290, q: 3.2, gain: 3 },
  ticket: { freq: 330, q: 2.8, gain: 3.2 },
  carbon: { freq: 660, q: 1.8, gain: 4 },
  receipt: { freq: 590, q: 1.9, gain: 3.8 },
  newspaper: { freq: 560, q: 2, gain: 3.6 },
  typed: { freq: 420, q: 2.4, gain: 3.5 },
  notebook: { freq: 420, q: 2.4, gain: 3.5 },
  memo: { freq: 420, q: 2.4, gain: 3.5 },
  form: { freq: 420, q: 2.4, gain: 3.5 },
  sticky: { freq: 420, q: 2.4, gain: 3.5 },
  envelope: { freq: 420, q: 2.4, gain: 3.5 },
  blueprint: { freq: 420, q: 2.4, gain: 3.5 },
  parchment: { freq: 410, q: 2.5, gain: 3.5 },
  ledger: { freq: 420, q: 2.4, gain: 3.5 },
  fax: { freq: 610, q: 1.8, gain: 3.9 },
  cyanotype: { freq: 300, q: 3.1, gain: 3 },
  manuscript: { freq: 340, q: 2.8, gain: 3.2 },
  market: { freq: 640, q: 1.8, gain: 3.9 }
};
function hr(e) {
  let n = Math.max(30, Math.min(350, e));
  if (n <= 80) {
    let o = (80 - n) / 50;
    return {
      freq: Math.round(420 + o * 260),
      q: +(2.4 - o * 0.6).toFixed(2),
      gain: +(3.5 + o * 0.5).toFixed(2)
    };
  }
  let t, f;
  if (n <= 160) {
    let o = (n - 80) / 80;
    t = Math.round(420 - o * 80), f = +(2.4 + o * 0.4).toFixed(2);
  } else {
    let o = Math.min(1, (n - 160) / 140);
    t = Math.round(340 - o * 60), f = +(2.8 + o * 0.4).toFixed(2);
  }
  let r = +(3.5 - Math.min(1, (n - 80) / 220) * 0.5).toFixed(2);
  return { freq: t, q: f, gain: r };
}
function cr(e) {
  if (!e) return { freq: 420, q: 2.4, gain: 3.5 };
  typeof e == "string" ? e = { type: e } : typeof e == "number" && (e = { gsm: e });
  let n;
  e.gsm !== void 0 && Number.isFinite(e.gsm) ? n = hr(e.gsm) : e.type && hn[e.type] ? n = hn[e.type] : n = { freq: 420, q: 2.4, gain: 3.5 };
  let t = Number.isFinite(e.gain) ? e.gain : n.gain;
  return Number.isFinite(e.volume) && (t = +(t * e.volume).toFixed(2)), {
    freq: Number.isFinite(e.freq) ? e.freq : n.freq,
    q: Number.isFinite(e.q) ? e.q : n.q,
    gain: t
  };
}
var se = /* @__PURE__ */ (() => {
  let e = null, n = null, t = null, f = null, r = null, o = { freq: 420, q: 2.4, gain: 3.5 }, a = ve.get("sound", !1), i = {}, u = {};
  function l(M, b) {
    if (o = { ...M }, t && e) {
      let s = b !== void 0 ? b : e.currentTime, E = Math.max(s, e.currentTime);
      for (let k of [t.frequency, t.Q, t.gain]) k.cancelScheduledValues(E);
      s > e.currentTime ? (t.frequency.setValueAtTime(o.freq, s), t.Q.setValueAtTime(o.q, s), t.gain.setValueAtTime(o.gain, s)) : (t.frequency.setValueAtTime(o.freq, e.currentTime), t.frequency.value = o.freq, t.Q.setValueAtTime(o.q, e.currentTime), t.Q.value = o.q, t.gain.setValueAtTime(o.gain, e.currentTime), t.gain.value = o.gain);
    }
    return o;
  }
  function p(M, b) {
    return l(cr(M), b);
  }
  let d = () => {
    if (!e) {
      let M = window.AudioContext || window.webkitAudioContext;
      if (!M) return null;
      try {
        e = new M();
      } catch {
        return null;
      }
      n = e.createGain(), n.gain.value = 0.6, t = e.createBiquadFilter(), t.type = "peaking", t.frequency.value = o.freq, t.Q.value = o.q, t.gain.value = o.gain, n.connect(t), t.connect(e.destination), f = e.createBuffer(1, e.sampleRate, e.sampleRate);
      let b = f.getChannelData(0), s = 0, E = 0;
      for (let k = 0; k < b.length; k++) {
        let I = Math.random() * 2 - 1;
        s = 0.99 * s + I * 0.05, E = 0.95 * E + I * 0.1, b[k] = (s + E + I * 0.15) * 1.6;
      }
    }
    return e.state === "suspended" && e.resume(), e;
  };
  function m() {
    return r || !e || (r = Promise.all(Object.entries(i).map(([M, b]) => fetch(b).then((s) => s.ok ? s.arrayBuffer() : Promise.reject(new Error(M))).then((s) => e.decodeAudioData(s)).then((s) => {
      u[M] = s;
    }).catch(() => {
    })))), r;
  }
  function g(M, b, s = {}) {
    let E = u[M];
    if (!E) return !1;
    let k = e.createBufferSource();
    k.buffer = E, k.playbackRate.value = s.rate || 1;
    let I = e.createGain();
    return I.gain.value = s.gain ?? 1, k.connect(I), I.connect(n), k.start(b, s.offset || 0, s.dur), !0;
  }
  function c(M, b, s, E, k) {
    let I = e.createBufferSource();
    I.buffer = f;
    let L = e.createBiquadFilter();
    L.type = "bandpass", L.frequency.value = s, L.Q.value = E;
    let R = e.createGain();
    R.gain.setValueAtTime(1e-4, M), R.gain.linearRampToValueAtTime(k, M + 2e-3), R.gain.exponentialRampToValueAtTime(1e-4, M + b), I.connect(L), L.connect(R), R.connect(n), I.start(M, Math.random() * 0.9, b + 0.03);
  }
  function y(M, b, s, E, k) {
    let I = e.createBufferSource();
    I.buffer = f, I.loop = !0;
    let L = e.createBiquadFilter();
    L.type = "bandpass", L.Q.value = 0.8, L.frequency.setValueAtTime(s, M), L.frequency.linearRampToValueAtTime(E, M + b);
    let R = e.createGain();
    R.gain.setValueAtTime(1e-4, M), R.gain.linearRampToValueAtTime(k, M + b * 0.15), R.gain.linearRampToValueAtTime(1e-4, M + b), I.connect(L), L.connect(R), R.connect(n), I.start(M), I.stop(M + b + 0.05);
  }
  function w(M, b, s, E, k, I) {
    let L = Math.round(b * s);
    for (let R = 0; R < L; R++) {
      let U = Math.random();
      I && (U = U * U), c(M + U * b, 6e-3 + Math.random() * 0.03, 1500 + Math.random() * 4500 * E, 0.7 + Math.random() * 2.2, k * (0.25 + Math.random() * 0.75));
    }
  }
  return {
    get enabled() {
      return a;
    },
    get tuning() {
      return { ...o };
    },
    set(M) {
      a = !!M, ve.set("sound", a), a && d() && m();
    },
    // optional real recordings: { crumple, sheet, tear } (URLs)
    useSamples(M) {
      i = { ...M }, Object.keys(u).filter((b) => !(b in i)).forEach((b) => {
        delete u[b];
      }), r = null, a && e && m();
    },
    tune(M) {
      return p(M);
    },
    // names: crumple, uncrumple, flip, tear, seal, fire, grain
    play(M, b = 1, s = 0, E) {
      if (typeof b == "object" && b !== null ? (E = b, b = 1, s = 0) : typeof b == "string" ? (E = { type: b }, b = 1, s = 0) : typeof s == "object" && s !== null ? (E = s, s = 0) : typeof s == "string" && (E = { type: s }, s = 0), typeof E == "string" ? E = { type: E } : typeof E == "number" && (E = { gsm: E }), E && p(E, s > 0 && e ? e.currentTime + s : void 0), !a || !d()) return;
      m();
      let k = e.currentTime + s, I = (L) => !!u[L];
      if (M === "crumple")
        if (I("crumple")) {
          let L = Math.max(2, Math.round(b * 4));
          for (let R = 0; R < L; R++) g("crumple", k + R / L * b * 0.85, { gain: 0.6 + Math.random() * 0.35, rate: 0.85 + Math.random() * 0.35 });
          w(k, b, 25, 1, 0.1, !0);
        } else
          w(k, b, 90, 1, 0.32, !0), y(k, b, 2400, 1200, 0.07);
      else if (M === "uncrumple")
        if (I("sheet")) {
          let L = Math.max(2, Math.round(b * 2.5));
          for (let R = 0; R < L; R++) g(R % 2 && I("crumple") ? "crumple" : "sheet", k + R / L * b * 0.9, { gain: 0.4 + Math.random() * 0.25, rate: 0.75 + Math.random() * 0.25 });
        } else
          w(k, b, 46, 0.8, 0.26, !1), y(k, b, 1400, 2600, 0.05);
      else M === "flip" ? g("sheet", k, { gain: 0.8, rate: 1.15 }) || (y(k, 0.38, 500, 2400, 0.16), c(k + 0.34, 0.05, 900, 1, 0.22)) : M === "tear" ? g("tear", k, { gain: 1 }) || (y(k, 0.45, 1800, 3600, 0.18), w(k, 0.45, 160, 1.2, 0.3, !1)) : M === "seal" ? (g("tear", k, { gain: 0.45, rate: 1.7, dur: 0.16 }) || c(k, 0.05, 1200, 2, 0.3), g("sheet", k + 0.2, { gain: 0.5, rate: 0.9 }) || y(k + 0.2, 0.5, 700, 2200, 0.08)) : M === "fire" ? (w(k, b, 22, 0.45, 0.16, !1), y(k, b, 500, 800, 0.05)) : M === "grain" && (g("crumple", k, { gain: 0.22, rate: 1.2 + Math.random() * 0.4, offset: Math.random() * 0.3, dur: 0.08 }) || w(k, 0.06, 60, 1, 0.2, !1));
    }
  };
})();

// .build/motion.js
function pe(e, n, t, f, r = Me, o = 0, a) {
  e.tw = e.tw.filter((i) => i.key !== n), e.tw.push({ key: n, to: t, dur: Math.max(1e-3, f), ease: r, start: performance.now() + o * 1e3, from: null, done: a });
}
function wt(e, n) {
  let t = !1, f = [];
  return e.tw = e.tw.filter((r) => {
    if (t = !0, n < r.start) return !0;
    r.from === null && (r.from = e[r.key]);
    let o = H((n - r.start) / (r.dur * 1e3));
    return e[r.key] = r.from + (r.to - r.from) * r.ease(o), o >= 1 ? (r.done && f.push(r.done), !1) : !0;
  }), f.forEach((r) => r()), t;
}
function at(e) {
  if (e.cfg.type === "envelope") return 0.34;
  let n = e.F.shape;
  return n === 0 ? 0.42 : n === 2 ? 0.35 : 0.3;
}
function xe(e, n) {
  let t = he(H(n));
  return 2 * Math.max(e.F.ext[0] / 2 + (e.half[0] - e.F.ext[0] / 2) * t, e.F.ext[1] / 2 + (e.half[1] - e.F.ext[1] / 2) * t);
}
function cn(e, n) {
  let t = he(H(e.cfg.type === "envelope" ? n * 2 : n)), f = [0, 0, -0.02];
  return e.pose.map((r, o) => r * (1 - t) + f[o] * t);
}
function Je(e, n, t) {
  let f = (s, E = 0) => n.destroy !== void 0 ? n.destroy : s.front0 > -0.5 ? s.front0 + s.burned + E : -1, r = n.destroy !== void 0 ? H((1.25 - n.destroy) / 0.9) : 1;
  if (e.cfg.type !== "envelope") {
    let s = { ...t, p: n.p, f: n.f, tear: n.tear, front: f(e, n.burnOpen || 0), destroy: n.destroy !== void 0, alpha: r };
    return { items: [{ P: e, st: s }], shadow: { P: e, st: s }, active: { P: e, st: s } };
  }
  let o = e.letter, a = n.p, i = he(H(a / 0.24)), u = he(H((a - 0.14) / 0.36)), l = he(H((a - 0.44) / 0.32)), p = H((a - 0.58) / 0.42), d = { ...t, p: i, f: n.f, tear: 0, cy: t.cy - l * t.vhU * 0.8, rot: [t.rot[0], t.rot[1], t.rot[2] + l * 0.45], front: f(e) }, m = -0.08 + u * 0.5, g = -0.035 * (1 - l), c = Math.PI * Be(H(n.f)), y = [0, 0, -0.02], w = H(n.f) < 0.5 ? -1 : 1, M = { ...t, fold: w, cx: tt(d.cx, 0, l), cy: tt(d.cy, 0, l), sc: tt(d.sc, t.scLetter, l), rot: d.rot.map((s, E) => tt(s, y[E] + (t.adjust ? t.adjust[E] : 0), l)), local: [-Math.sin(c) * g, m * (1 - l), Math.cos(c) * g], p: Dt(p), f: n.f, tear: 0, front: f(o, n.burnOpen || 0), destroy: n.destroy !== void 0, alpha: r };
  return { items: l >= 0.999 ? [{ P: o, st: M }] : a < 0.01 ? [{ P: e, st: d }] : [{ P: e, st: d }, { P: o, st: M }], shadow: l < 0.5 ? { P: e, st: d } : { P: o, st: M }, active: l < 0.5 ? { P: e, st: d } : { P: o, st: M } };
}
function it(e, n, t, f, r, o = 0, a = 0) {
  let i = he(H(n.p)), u = (e.F.ext[0] / 2 + (e.half[0] - e.F.ext[0] / 2) * i) * n.sc * t * 1.1, l = (e.F.ext[1] / 2 + (e.half[1] - e.F.ext[1] / 2) * i) * n.sc * t * 1.1, p = o + f / 2 + n.cx * t, d = a + r / 2 - n.cy * t;
  return { cx: p, cy: d, x0: p - u, x1: p + u, y0: d - l, y1: d + l, w1: e.half[0] * 2 * n.sc * t, h1: e.half[1] * 2 * n.sc * t };
}
function kt(e, n, t, f) {
  let { P: r, st: o } = t.active, a = n.p - (n.pPrev ?? n.p), i = he(H(o.p)), u = (r.F.ext[0] / 2 + (r.half[0] - r.F.ext[0] / 2) * i) * o.sc, l = (r.F.ext[1] / 2 + (r.half[1] - r.F.ext[1] / 2) * i) * o.sc;
  if (a > 5e-4 && n.p > 0.12 && n.p < 0.97) {
    let d = Math.min(8, Math.round(a * 300));
    for (let m = 0; m < d; m++) e.emit({ x: o.cx + (Math.random() - 0.5) * 2 * u, y: o.cy + (Math.random() - 0.5) * 2 * l, z: 0.06 * o.sc, vx: (Math.random() - 0.5) * 0.05 * o.sc, vy: (Math.random() * 0.04 + 0.01) * o.sc, ay: -0.01 * o.sc, r: 0.93, g: 0.9, b: 0.84, a: 0.5, s: (5e-3 + Math.random() * 8e-3) * o.sc, t: 0, life: 1.2 + Math.random() * 0.9 });
  }
  let p = o.front;
  if (p > -0.5 && r.burnPts && o.p > 0.9) {
    let d = n.destroy !== void 0;
    n.acc = (n.acc || 0) + f * (d ? 110 : 9);
    let m = r.burnPts, g = m.length / 3, c = Math.cos(o.rot[2]), y = Math.sin(o.rot[2]);
    for (; n.acc >= 1; ) {
      n.acc -= 1;
      let w = -1;
      for (let k = 0; k < 40; k++) {
        let I = Math.floor(Math.random() * g);
        if (Math.abs(m[I * 3 + 2] - p) < 0.012) {
          w = I;
          break;
        }
      }
      if (w < 0) continue;
      let M = (m[w * 3] - 0.5) * r.w * o.sc, b = (m[w * 3 + 1] - 0.5) * r.h * o.sc, s = o.cx + c * M - y * b, E = o.cy + y * M + c * b;
      e.emit({ x: s, y: E, z: 0.02 * o.sc, vx: (Math.random() - 0.5) * 0.08 * o.sc, vy: (0.06 + Math.random() * 0.1) * o.sc, ay: 0.06 * o.sc, r: 1, g: 0.5 + Math.random() * 0.3, b: 0.12, a: 1, s: (3e-3 + Math.random() * 5e-3) * o.sc, t: 0, life: 0.5 + Math.random() * 0.8, flicker: !0 }), d && Math.random() < 0.45 && e.emit({ x: s, y: E, z: 0.02 * o.sc, vx: (Math.random() - 0.5) * 0.06 * o.sc, vy: -(0.02 + Math.random() * 0.05) * o.sc, ay: -0.05 * o.sc, r: 0.2, g: 0.19, b: 0.18, a: 0.85, s: (8e-3 + Math.random() * 0.012) * o.sc, t: 0, life: 1.4 + Math.random() * 1.1 });
    }
  }
}
function Rt(e, n) {
  let t = /* @__PURE__ */ new Map(), f = [], r = null, o = () => {
    let [l, p] = [...t.values()];
    return Math.hypot(l.x - p.x, l.y - p.y);
  }, a = (l) => {
    let p = n.active();
    if (!p) return;
    let d = n.box();
    if (!(d && l.clientX > d.x0 && l.clientX < d.x1 && l.clientY > d.y0 && l.clientY < d.y1) && !t.size) {
      n.outside(l);
      return;
    }
    if (!t.size && n.tap && n.tap(l)) return;
    t.set(l.pointerId, { x: l.clientX, y: l.clientY });
    try {
      e.setPointerCapture(l.pointerId);
    } catch {
    }
    p.tw = p.tw.filter((c) => c.key !== "p");
    let g = performance.now();
    t.size === 2 ? r = { pinch: !0, d0: o(), p0: p.p, moved: !0, last: p.p, box: d, tLast: g, lastX: l.clientX, lastY: l.clientY, vx: 0, vy: 0 } : r = { pinch: !1, r0: Math.hypot(l.clientX - d.cx, l.clientY - d.cy), p0: p.p, x: l.clientX, y: l.clientY, moved: !1, last: p.p, box: d, tLast: g, lastX: l.clientX, lastY: l.clientY, vx: 0, vy: 0 };
  }, i = (l) => {
    if (!r || !t.has(l.pointerId)) return;
    t.set(l.pointerId, { x: l.clientX, y: l.clientY });
    let p = n.active();
    if (!p) {
      r = null, t.clear();
      return;
    }
    let d = performance.now(), m = d - r.tLast;
    m > 8 && (r.vx = (l.clientX - r.lastX) / m, r.vy = (l.clientY - r.lastY) / m, r.tLast = d, r.lastX = l.clientX, r.lastY = l.clientY);
    let g = 0.42 * Math.min(r.box.w1, r.box.h1);
    if (r.pinch && t.size === 2) p.p = H(r.p0 + (o() - r.d0) / g);
    else if (!r.pinch) {
      if (Math.hypot(l.clientX - r.x, l.clientY - r.y) > 6 && (r.moved = !0), !r.moved) return;
      p.p = H(r.p0 + (Math.hypot(l.clientX - r.box.cx, l.clientY - r.box.cy) - r.r0) / g);
    }
    Math.abs(p.p - r.last) > 0.035 && (se.play("grain"), r.last = p.p), p.dragging = !0, n.redraw();
  }, u = (l) => {
    if (!t.has(l.pointerId)) return;
    if (t.delete(l.pointerId), t.size === 1 && r) {
      let y = [...t.values()][0], w = n.box ? n.box() : r.box;
      r.pinch = !1, r.x = y.x, r.y = y.y, r.r0 = Math.hypot(y.x - (w ? w.cx : r.x), y.y - (w ? w.cy : r.y)), r.p0 = n.active() ? n.active().p : r.p0;
      return;
    }
    if (t.size) return;
    let p = n.active(), d = r && r.moved, m = r ? r.p0 : 0, g = r && r.vx || 0, c = r && r.vy || 0;
    if (r = null, !!p) {
      if (p.dragging = !1, n.flip && m > 0.85 && Math.abs(g) > 0.2 && Math.abs(g) > 1.5 * Math.abs(c)) {
        p.p = 1, n.flip();
        return;
      }
      if (n.outside && c > 0.75) {
        n.outside(l);
        return;
      }
      d && (p.p >= 0.3 ? (se.play("uncrumple", 0.4), pe(p, "p", 1, 0.45 * (1 - p.p) + 0.15, Ye, 0, () => $e(12))) : (se.play("crumple", 0.35), pe(p, "p", 0, 0.35 * p.p + 0.12, Ye, 0, () => $e(18))), n.redraw());
    }
  };
  return [["pointerdown", a], ["pointermove", i], ["pointerup", u], ["pointercancel", u]].forEach(([l, p]) => ae(f, e, l, p)), () => f.splice(0).forEach((l) => l());
}
function st(e, n, t, f, r, o, a) {
  let i = [(n - f / 2) / o, -(t - r / 2) / o, 0.09 * r / o];
  e.lampPos || (e.lampPos = i.slice()), e.lampGoal = i, e.lampOn = a ? 1 : 0, e.lampMoving = !0;
}
function Pt(e, n) {
  if (!e.lampGoal) return !1;
  let t = 1 - Math.exp(-n * 20), f = 1 - Math.exp(-n * 7), r = !1;
  for (let a = 0; a < 3; a++) {
    let i = e.lampGoal[a] - e.lampPos[a];
    Math.abs(i) > 1e-4 && (r = !0), e.lampPos[a] += i * t;
  }
  let o = (e.lampOn || 0) - (e.lamp || 0);
  return Math.abs(o) > 2e-3 && (r = !0), e.lamp = (e.lamp || 0) + o * f, r;
}

// .build/renderer.js
var mn = [260, 130];
function mr(e, n) {
  for (; e < 2 && n < mn[e] * 0.9; ) e++;
  for (; e > 0 && n > mn[e - 1] * 1.1; ) e--;
  return e;
}
var we = {
  persp(e, n, t, f) {
    let r = 1 / Math.tan(e / 2), o = 1 / (t - f);
    return [r / n, 0, 0, 0, 0, r, 0, 0, 0, 0, (f + t) * o, -1, 0, 0, 2 * f * t * o, 0];
  },
  mul(e, n) {
    let t = new Array(16);
    for (let f = 0; f < 4; f++) for (let r = 0; r < 4; r++) {
      let o = 0;
      for (let a = 0; a < 4; a++) o += e[a * 4 + r] * n[f * 4 + a];
      t[f * 4 + r] = o;
    }
    return t;
  },
  T(e, n, t) {
    return [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, e, n, t, 1];
  },
  S(e) {
    return [e, 0, 0, 0, 0, e, 0, 0, 0, 0, e, 0, 0, 0, 0, 1];
  },
  RX(e) {
    let n = Math.cos(e), t = Math.sin(e);
    return [1, 0, 0, 0, 0, n, t, 0, 0, -t, n, 0, 0, 0, 0, 1];
  },
  RY(e) {
    let n = Math.cos(e), t = Math.sin(e);
    return [n, 0, -t, 0, 0, 1, 0, 0, t, 0, n, 0, 0, 0, 0, 1];
  },
  RZ(e) {
    let n = Math.cos(e), t = Math.sin(e);
    return [n, t, 0, 0, -t, n, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];
  }
}, Ce = 30 * Math.PI / 180, _e = 10, Ze = [-0.45, 0.62, 0.65];
function gr(e, n) {
  let t = n.w / 2, f = n.h / 2, r = Math.hypot(t, f);
  if (e === "flat") {
    let i = 0.78 * Math.PI / r, u = 1 / i;
    return { shape: 0, k0: i, squash: 0.3, roll: 0, A0: n.card ? 0.06 : 0.1, Ares: 45e-4, ext: [2.42 * u, 2.42 * u] };
  }
  if (e === "roll") {
    let i = Math.max(0.03, n.w * 0.085);
    return { shape: 1, k0: 0, squash: 1, roll: i, A0: 0.03, Ares: 4e-3, ext: [2.2 * i, n.h] };
  }
  if (e === "twist") {
    let i = 3.3 * Math.PI / n.h;
    return { shape: 2, k0: i, squash: 1, roll: 0.012, A0: 0.03, Ares: 45e-4, ext: [n.w, 2.6 / i] };
  }
  if (e === "quarters") return { shape: 3, k0: 0, squash: 1, roll: 0, A0: 7e-3, Ares: 35e-4, ext: [t * 1.05, f * 1.05] };
  if (e === "half") return { shape: 4, k0: 0, squash: 1, roll: 0, A0: 7e-3, Ares: 35e-4, ext: [t * 1.05, n.h * 1.02] };
  if (e === "thirds") return { shape: 5, k0: 0, squash: 1, roll: 0, A0: 7e-3, Ares: 35e-4, ext: [n.w * 1.02, n.h / 3 * 1.05] };
  if (e === "envelope") return { shape: 6, k0: 0, squash: 1, roll: 0, A0: 5e-3, Ares: 3e-3, ext: [n.w * 1.02, n.body * 1.04] };
  if (e === "accordion") return { shape: 7, k0: 0, squash: 1, roll: 0, A0: 8e-3, Ares: 35e-4, ext: [n.w / 4 * 1.08, n.h * 1.02] };
  if (e === "triangle") return { shape: 8, k0: 0, squash: 1, roll: 0, A0: 8e-3, Ares: 35e-4, ext: [t * 1.08, f * 1.08] };
  let o = 0.95 * Math.PI / r, a = 1 / o;
  return { shape: 0, k0: o, squash: 1, roll: 0, A0: n.card ? 0.07 : 0.12, Ares: 45e-4, ext: [2 * (a + 0.06), 2 * (a + 0.06)] };
}
var br = (e) => e.states.includes("burnt") || e.burnAfterReading ? "burn" : e.states.includes("singed") ? "singed" : null, gn = { corner: [0.3, 0.06], edge: [0.035, 0.01], center: [0.09, 0.03], spots: [0.035, 0.01] };
function Qe(e, n = {}) {
  let t = e.getContext("webgl2", { alpha: !0, premultipliedAlpha: !0, antialias: !0 });
  if (!t) return null;
  let f, r, o, a, i, u, l, p = !1, d = !1, m = (S, v) => {
    let C = (_, x) => {
      let G = t.createShader(_);
      if (t.shaderSource(G, x), t.compileShader(G), !t.getShaderParameter(G, t.COMPILE_STATUS)) throw new Error(t.getShaderInfoLog(G));
      return G;
    }, Y = t.createProgram();
    if (t.attachShader(Y, C(t.VERTEX_SHADER, S)), t.attachShader(Y, C(t.FRAGMENT_SHADER, v)), t.linkProgram(Y), !t.getProgramParameter(Y, t.LINK_STATUS)) throw new Error(t.getProgramInfoLog(Y));
    let O = {}, K = t.getProgramParameter(Y, t.ACTIVE_UNIFORMS);
    for (let _ = 0; _ < K; _++) {
      let x = t.getActiveUniform(Y, _);
      O[x.name] = t.getUniformLocation(Y, x.name);
    }
    return { p: Y, u: O };
  };
  function g() {
    f = m(sn, ln), r = m(fn, un), o = m(pn, dn), a = t.createVertexArray(), t.bindVertexArray(a), i = t.createBuffer(), t.bindBuffer(t.ARRAY_BUFFER, i), t.bufferData(t.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), t.STATIC_DRAW);
    let S = t.getAttribLocation(r.p, "aQ");
    t.enableVertexAttribArray(S), t.vertexAttribPointer(S, 2, t.FLOAT, !1, 0, 0), t.bindVertexArray(null), u = t.createVertexArray(), l = t.createBuffer(), t.bindVertexArray(u), t.bindBuffer(t.ARRAY_BUFFER, l), t.bufferData(t.ARRAY_BUFFER, 420 * 32, t.DYNAMIC_DRAW), [["aP", 3, 0], ["aC", 4, 12], ["aS", 1, 28]].forEach(([v, C, Y]) => {
      let O = t.getAttribLocation(o.p, v);
      t.enableVertexAttribArray(O), t.vertexAttribPointer(O, C, t.FLOAT, !1, 32, Y);
    }), t.bindVertexArray(null);
  }
  g();
  let c = (S) => {
    S.preventDefault(), p = !0;
  }, y = () => {
    p = !1, g(), b = null, s = null, R = null, U = null, fe = null, n.onRestore && n.onRestore();
  };
  e.addEventListener("webglcontextlost", c), e.addEventListener("webglcontextrestored", y);
  function w(S, v, C, Y, O, K, _) {
    let x = [];
    for (let $ = 0; $ <= Y; $++) x.push(S + (v - S) * $ / Y);
    K.forEach(($) => {
      $ > S + 1e-6 && $ < v - 1e-6 && x.push($);
    }), x.sort(($, ue) => $ - ue);
    let G = [];
    for (let $ = 0; $ <= O; $++) G.push(-C + 2 * C * $ / O);
    _.forEach(($) => {
      $ > -C + 1e-6 && $ < C - 1e-6 && !G.some((ue) => Math.abs(ue - $) < 1e-6) && G.push($);
    }), G.sort(($, ue) => $ - ue);
    let j = x.length, Z = G.length, Q = new Float32Array(j * Z * 2), te = 0;
    for (let $ = 0; $ < Z; $++) for (let ue = 0; ue < j; ue++)
      Q[te++] = x[ue], Q[te++] = G[$];
    let ee = new Uint16Array((j - 1) * (Z - 1) * 6);
    te = 0;
    for (let $ = 0; $ < Z - 1; $++) for (let ue = 0; ue < j - 1; ue++) {
      let Ae = $ * j + ue, We = Ae + 1, h = Ae + j, T = h + 1;
      ee[te++] = Ae, ee[te++] = We, ee[te++] = T, ee[te++] = Ae, ee[te++] = T, ee[te++] = h;
    }
    let re = t.createVertexArray();
    t.bindVertexArray(re);
    let oe = t.createBuffer();
    t.bindBuffer(t.ARRAY_BUFFER, oe), t.bufferData(t.ARRAY_BUFFER, Q, t.STATIC_DRAW);
    let me = t.getAttribLocation(f.p, "aXY");
    t.enableVertexAttribArray(me), t.vertexAttribPointer(me, 2, t.FLOAT, !1, 0, 0);
    let Pe = t.createBuffer();
    return t.bindBuffer(t.ELEMENT_ARRAY_BUFFER, Pe), t.bufferData(t.ELEMENT_ARRAY_BUFFER, ee, t.STATIC_DRAW), t.bindVertexArray(null), { vao: re, count: ee.length, bufs: [oe, Pe] };
  }
  function M(S, v) {
    let C = t.createTexture();
    return t.bindTexture(t.TEXTURE_2D, C), v.float ? (t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL, !1), t.texImage2D(t.TEXTURE_2D, 0, t.RG16F, v.w, v.h, 0, t.RG, t.FLOAT, S)) : (t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL, !0), t.texImage2D(t.TEXTURE_2D, 0, t.RGBA, t.RGBA, t.UNSIGNED_BYTE, S), t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL, !1)), v.mip ? (t.generateMipmap(t.TEXTURE_2D), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_MIN_FILTER, t.LINEAR_MIPMAP_LINEAR)) : t.texParameteri(t.TEXTURE_2D, t.TEXTURE_MIN_FILTER, t.LINEAR), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_MAG_FILTER, t.LINEAR), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_WRAP_S, t.CLAMP_TO_EDGE), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_WRAP_T, t.CLAMP_TO_EDGE), C;
  }
  let b = null, s = null, E = (S) => {
    let v = t.createTexture();
    return t.bindTexture(t.TEXTURE_2D, v), t.texImage2D(t.TEXTURE_2D, 0, t.RGBA, 1, 1, 0, t.RGBA, t.UNSIGNED_BYTE, new Uint8Array(S)), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_MIN_FILTER, t.NEAREST), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_MAG_FILTER, t.NEAREST), v;
  }, k = () => b || (b = E([0, 0, 0, 0])), I = () => s || (s = E([255, 0, 0, 255])), L = (S) => {
    S && S !== b && S !== s && t.deleteTexture(S);
  }, R = null, U = null;
  function z() {
    return R || (R = E([240, 240, 240, 255]), U = He("grain").then((S) => {
      !S || d || (t.bindTexture(t.TEXTURE_2D, R), t.texImage2D(t.TEXTURE_2D, 0, t.RGBA, t.RGBA, t.UNSIGNED_BYTE, S), t.generateMipmap(t.TEXTURE_2D), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_MIN_FILTER, t.LINEAR_MIPMAP_LINEAR), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_MAG_FILTER, t.LINEAR), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_WRAP_S, t.REPEAT), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_WRAP_T, t.REPEAT));
    }), R);
  }
  async function A(S) {
    let v = je(S), C = { ...Re[v.type] };
    if (v.color) {
      let q = Ne(v.color);
      q && (C.color = q);
    }
    z();
    let Y = v.type === "envelope" ? A({
      id: v.id + "-letter",
      type: v.letter,
      shape: "thirds",
      text: v.text,
      back: v.back,
      states: v.states.filter((q) => q !== "torn"),
      seed: v.seed + 1,
      hiddenInk: v.hiddenInk,
      burn: v.burn,
      burnAfterReading: v.burnAfterReading,
      stamp: v.stamp,
      ...v.color ? { color: v.color } : {},
      ...v.wearIntensity !== void 0 ? { wearIntensity: v.wearIntensity } : {}
    }) : null;
    await Wt([C.font, "Caveat", "Courier Prime", "Special Elite"]);
    let O = C.w / 2, K = C.h / 2, _ = gr(v.shape, C), x = Math.round(512 * C.w / 0.84), G = Math.round(x * C.h / C.w), j = ve.get("opens." + v.id, 0), Z = ne(v.seed * 7 + 1), Q = C.stub ? O - C.w * C.stub : null, te = C.body ? -K + C.body : 0, ee = Math.max(16, Math.round(Math.sqrt(15e3 * C.w / C.h))), re = Math.max(16, Math.round(ee * C.h / C.w)), oe = [0], me = [0, -C.h / 6 * 1.08, C.h / 6, te];
    v.shape === "accordion" && oe.push(-C.w / 6, C.w / 6);
    let Pe = [1, 2, 4].map((q) => {
      let de = (ut) => q > 1 ? ut.flatMap((Ie) => [Ie - 0.03, Ie, Ie + 0.03]) : ut, ge = Math.max(4, Math.round(ee / q)), be = Math.max(4, Math.round(re / q)), Te = de(oe), Oe = de(me);
      if (Q === null) return [w(-O, O, K, ge, be, Te, Oe)];
      let Xe = Math.min(ge - 1, Math.max(1, Math.round(ge * (Q + O) / C.w)));
      return [w(-O, Q, K, Xe, be, Te, Oe), w(Q, O, K, ge - Xe, be, Te, Oe)];
    }), $ = !(v.back || v.type === "notebook" || v.type === "form" || v.type === "envelope" || v.type === "newspaper" || v.type === "postcard" || v.type === "blueprint" || ["coffee", "water", "prints", "aged", "wine", "ink", "foxing", "faded", "staple", "grease", "dogear", "damp", "clip"].some((q) => v.states.includes(q))), ue = br(v), Ae = !(v.type === "notebook" || v.type === "form" || v.type === "envelope" || v.type === "punchcard" || v.type === "parchment" || v.type === "postcard" || v.states.includes("aged") || v.states.includes("torn") || ue), [We, h, T, P] = await Promise.all([
      Et.run("creases", [{ seed: v.seed, shape: v.shape, w: C.w, h: C.h, card: !!C.card, foldY: te, states: v.states }, x, G]),
      ot(v, C, "front", j),
      $ ? null : ot(v, C, "back", j),
      Ae ? null : Xt(v, C, ue)
    ]), F = an(v, x, G), B = new Float32Array(x * G * 2);
    for (let q = 0; q < x * G; q++)
      B[q * 2] = We[q], B[q * 2 + 1] = F ? F[q] : 0;
    let D = _.shape === 1 || _.shape === 2, V = {
      cfg: v,
      T: C,
      w: C.w,
      h: C.h,
      half: [O, K],
      F: _,
      stubX: Q,
      foldY: te,
      lods: Pe,
      lod: 0,
      openings: j,
      tH: M(B, { float: !0, w: x, h: G }),
      tPF: M(h, { mip: !0 }),
      tPB: $ ? k() : M(T, { mip: !0 }),
      tFx: Ae ? I() : M(P.canvas, {}),
      burnPts: Ae ? null : P.burnPts,
      // which burn field the effects hold: 'burn' (sparks, can burn away), 'singed' (rim only) or 'none' (ensureBurn adds one)
      fxBurn: ue || "none",
      backEmpty: $,
      // estimated texture memory (front and back with mipmaps, effects, creases in RG16F)
      bytes: Math.round(h.width * h.height * 4 * 1.33 * ($ ? 1 : 2) + (Ae ? 0 : P.canvas.width * P.canvas.height * 4) + x * G * 4),
      // folded and elongated papers stay almost facing the camera; crumpled ones may spin freely
      pose: _.shape >= 3 ? [-0.22 + Z() * 0.18, -0.2 + Z() * 0.4, -0.45 + Z() * 0.9] : D ? [-0.15 + Z() * 0.15, -0.15 + Z() * 0.3, -0.6 + Z() * 1.2] : [-0.3 + Z() * 0.25, -0.35 + Z() * 0.7, Z() * 6.28],
      seedA: Z() * 6.28,
      // a singed rim holds its front just under the lowest value of its field: only the scorch band shows
      front0: v.states.includes("burnt") ? gn[v.burn][0] + gn[v.burn][1] * Z() : ue === "singed" ? P.lo - 0.012 : -1,
      burned: ve.get("burned." + v.id, 0),
      redactKey: Math.min(j, 3),
      age: v.states.includes("aged") ? 1 : 0,
      torn: !1
    };
    return V.extent = Math.max(_.ext[0], _.ext[1]), V.hasRedaction = /\[\[/.test(v.text + v.back), Y && (V.letter = await Y), await U, V;
  }
  async function N(S) {
    S.openings = ve.get("opens." + S.cfg.id, 0);
    let v = Math.min(S.openings, 3);
    if (v === S.redactKey) return;
    let C = !S.backEmpty && /\[\[/.test(S.cfg.back || ""), [Y, O] = await Promise.all([ot(S.cfg, S.T, "front", S.openings), C ? ot(S.cfg, S.T, "back", S.openings) : null]);
    L(S.tPF), S.tPF = M(Y, { mip: !0 }), C && (L(S.tPB), S.tPB = O ? M(O, { mip: !0 }) : k()), S.redactKey = v;
  }
  function X(S) {
    return S.fxBurn === "burn" ? Promise.resolve() : (S.burnJob || (S.burnJob = Xt(S.cfg, S.T, "burn").then((v) => {
      if (S.released) return;
      let C = S.tFx;
      C === s && (S.bytes += v.canvas.width * v.canvas.height * 4), S.tFx = M(v.canvas, {}), L(C), S.burnPts = v.burnPts, S.fxBurn = "burn";
    })), S.burnJob);
  }
  async function J(S) {
    await Promise.all([X(S), S.letter && X(S.letter)]);
  }
  function W(S) {
    S.released = !0, [S.tH, S.tPF, S.tPB, S.tFx].forEach(L), S.lods.flat().forEach((v) => {
      t.deleteVertexArray(v.vao), v.bufs.forEach((C) => t.deleteBuffer(C));
    }), S.letter && W(S.letter);
  }
  function Se(S, v, C) {
    return S.lod = mr(S.lod, xe(S, v.p) * v.sc * C);
  }
  function ye(S, v, C, Y) {
    let O = v.f || 0, K = we.mul(we.T(v.cx, v.cy, (v.zoff || 0) * v.sc + 0.12 * v.sc * Math.sin(Math.PI * O)), we.S(v.sc));
    K = we.mul(K, we.RZ(v.rot[2])), K = we.mul(K, we.RX(v.rot[0])), K = we.mul(K, we.RY(v.rot[1] + Math.PI * Be(H(O)))), v.local && (K = we.mul(K, we.T(v.local[0], v.local[1], v.local[2])));
    let _ = f.u;
    t.useProgram(f.p), [[S.tH, "uH"], [S.tPF, "uPrintF"], [S.tPB, "uPrintB"], [S.tFx, "uFx"]].forEach(([ee, re], oe) => {
      t.activeTexture(t.TEXTURE0 + oe), t.bindTexture(t.TEXTURE_2D, ee), t.uniform1i(_[re], oe);
    }), t.activeTexture(t.TEXTURE4), t.bindTexture(t.TEXTURE_2D, z()), t.uniform1i(_.uGrain, 4), t.uniform2f(_.uGrainK, S.w * 5, S.h * 5);
    let x = v.L || Ze;
    t.uniform1i(_.uShape, S.F.shape), t.uniform1f(_.uP, H(v.p)), t.uniform1f(_.uK0, S.F.k0), t.uniform1f(_.uKres, 0.06), t.uniform1f(_.uA0, S.F.A0), t.uniform1f(_.uAres, S.F.Ares), t.uniform1f(_.uSeedA, S.seedA), t.uniform1f(_.uSquash, S.F.squash), t.uniform1f(_.uRoll, S.F.roll || 0.03);
    let G = S.cfg.gsm || S.T.gsm || (S.cfg.thickness ? S.cfg.thickness * 800 : S.T.thickness ? S.T.thickness * 800 : S.cfg.weight || S.T.weight || (S.T.card ? 260 : S.T.carbon ? 42 : S.cfg.type === "receipt" ? 48 : 80)), j = H(G / 80, 0.45, 3.5);
    t.uniform1f(_.uCurl, 0.9 / Math.sqrt(j) * Math.sin(Math.PI * H(O))), t.uniform1f(_.uStubX, S.stubX ?? 0), t.uniform1f(_.uFoldSide, S.T.stub ? -1 : 1), t.uniform1f(_.uFoldBw, (S.T.card ? 0.03 : 0.016) * Math.sqrt(j / (S.T.card ? 3.25 : 1))), t.uniform1f(_.uFoldY, S.foldY || 0), t.uniform1f(_.uFoldDir, v.fold || 1), t.uniform1f(_.uThick, O > 0.5 ? -6e-3 : 6e-3), t.uniform1f(_.uScale, v.sc), t.uniform1f(_.uBump, 1), t.uniform2f(_.uHalf, S.half[0], S.half[1]), t.uniform3f(_.uCam, 0, 0, _e), t.uniform3f(_.uColor, S.T.color[0], S.T.color[1], S.T.color[2]), t.uniform3f(_.uL, x[0], x[1], x[2]), t.uniform1f(_.uAge, S.age);
    let Z = S.cfg.thru !== void 0 ? S.cfg.thru : S.T.thru !== void 0 ? S.T.thru : S.T.card ? 0 : S.T.carbon ? 0.18 : S.cfg.type === "receipt" ? 0.14 : S.cfg.type === "newspaper" ? 0.08 : H(0.035 * (80 / G), 0.015, 0.2);
    t.uniform1f(_.uThru, Z), t.uniform1f(_.uTime, v.time || 0), t.uniform1f(_.uFront, v.front ?? -1), t.uniform1f(_.uDestroy, v.destroy ? 1 : 0), t.uniform1f(_.uInkMax, 24e-4 * v.sc);
    let Q = v.lampPos || [0, 0, 10];
    t.uniform3f(_.uLampPos, Q[0], Q[1], Q[2]), t.uniform1f(_.uLamp, v.lamp || 0), t.uniform1f(_.uLampR, v.lampR || 1), t.uniformMatrix4fv(_.uModel, !1, K), t.uniformMatrix4fv(_.uProj, !1, C), (S.T.card ? [1, 0] : [0]).forEach((ee) => {
      t.uniform1f(_.uEdge, ee), S.lods[Y].forEach((re, oe) => {
        let me = oe === 1;
        me && (S.torn || (v.tear || 0) >= 1) || (t.uniform1f(_.uIsStub, me ? 1 : 0), t.uniform1f(_.uTear, me && v.tear || 0), t.bindVertexArray(re.vao), t.drawElements(t.TRIANGLES, re.count, t.UNSIGNED_SHORT, 0));
      });
    });
  }
  function ce(S, v, C) {
    t.useProgram(r.p), t.disable(t.DEPTH_TEST), t.enable(t.BLEND), t.blendFunc(t.ONE, t.ONE_MINUS_SRC_ALPHA);
    let Y = he(H(v.p)), O = [S.F.ext[0] / 2 * v.sc, S.F.ext[1] / 2 * v.sc], K = [O[0] + (S.half[0] * v.sc - O[0]) * Y, O[1] + (S.half[1] * v.sc - O[1]) * Y], _ = Math.min(Math.min(O[0], O[1]) * (1 - Y) + 0.012 * v.sc * Y, K[0], K[1]), x = (0.04 + 0.08 * v.lift + 0.04 * (1 - Y)) * v.sc, G = v.L || Ze, j = Math.hypot(G[0], G[1]) || 1, Z = (0.05 + 0.1 * v.lift) * v.sc * Math.min(1.6, j / Math.max(0.25, G[2]));
    t.uniform3f(r.u.uC, v.cx - G[0] / j * Z, v.cy - G[1] / j * Z, -0.25 * v.sc), t.uniform2f(r.u.uHS, K[0], K[1]), t.uniform1f(r.u.uR, _), t.uniform1f(r.u.uSoft, x), t.uniform1f(r.u.uA, (0.62 - 0.2 * v.lift) * (v.alpha ?? 1)), t.uniformMatrix4fv(r.u.uProj, !1, C), t.activeTexture(t.TEXTURE0), t.bindTexture(t.TEXTURE_2D, S.tFx), t.uniform1i(r.u.uFx, 0), t.uniform1f(r.u.uOpen, H((v.p - 0.85) / 0.15)), t.uniform1f(r.u.uFront, v.front ?? -1), t.uniform1f(r.u.uFlip, (v.f || 0) > 0.5 ? 1 : 0), t.bindVertexArray(a), t.drawArrays(t.TRIANGLE_STRIP, 0, 4);
  }
  function le(S, v, C, Y = e.width, O = e.height, K = !1) {
    if (d || p) return;
    t.viewport(0, 0, Y, O), t.clearColor(0, 0, 0, 0), t.clear(t.COLOR_BUFFER_BIT | t.DEPTH_BUFFER_BIT);
    let _ = we.mul(we.persp(Ce, Y / O, 0.1, 100), we.T(0, 0, -_e));
    v && (v.st.alpha ?? 1) > 0.01 && ce(v.P, v.st, _), t.disable(t.BLEND), t.enable(t.DEPTH_TEST);
    let x = O / (2 * _e * Math.tan(Ce / 2));
    if (S.forEach((G) => ye(G.P, G.st, _, K ? 0 : Se(G.P, G.st, x))), C && C.n) {
      let G = C.buffer();
      t.useProgram(o.p), t.disable(t.DEPTH_TEST), t.enable(t.BLEND), t.blendFunc(t.ONE, t.ONE_MINUS_SRC_ALPHA), t.uniformMatrix4fv(o.u.uProj, !1, _), t.uniform1f(o.u.uPx, O / (2 * Math.tan(Ce / 2))), t.bindVertexArray(u), t.bindBuffer(t.ARRAY_BUFFER, l), t.bufferSubData(t.ARRAY_BUFFER, 0, G), t.drawArrays(t.POINTS, 0, G.length / 8);
    }
  }
  let fe = null;
  function Le() {
    t.deleteFramebuffer(fe.fb), t.deleteRenderbuffer(fe.rb), t.deleteTexture(fe.t), fe = null;
  }
  function ze(S, v = !1, C = "image/png", Y = 256) {
    if (d || p) return "";
    let O = Y;
    if (!fe || fe.S !== O) {
      fe && Le();
      let te = t.createTexture();
      t.bindTexture(t.TEXTURE_2D, te), t.texImage2D(t.TEXTURE_2D, 0, t.RGBA8, O, O, 0, t.RGBA, t.UNSIGNED_BYTE, null), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_MIN_FILTER, t.LINEAR);
      let ee = t.createRenderbuffer();
      t.bindRenderbuffer(t.RENDERBUFFER, ee), t.renderbufferStorage(t.RENDERBUFFER, t.DEPTH_COMPONENT16, O, O);
      let re = t.createFramebuffer();
      t.bindFramebuffer(t.FRAMEBUFFER, re), t.framebufferTexture2D(t.FRAMEBUFFER, t.COLOR_ATTACHMENT0, t.TEXTURE_2D, te, 0), t.framebufferRenderbuffer(t.FRAMEBUFFER, t.DEPTH_ATTACHMENT, t.RENDERBUFFER, ee), fe = { fb: re, t: te, rb: ee, S: O, c: Ee(O, O) };
    }
    t.bindFramebuffer(t.FRAMEBUFFER, fe.fb);
    let K = O / (2 * _e * Math.tan(Ce / 2)), _ = v ? at(S) : 0, x = 0.9 * O / (xe(S, _) * K), { items: G } = Je(S, { p: _, f: 0, tear: 0, burnOpen: 0 }, { cx: 0, cy: 0, sc: x, scLetter: x, rot: cn(S, _), lift: 0, vhU: 1 });
    le(G, null, null, O, O, !0);
    let j = new Uint8Array(O * O * 4);
    t.readPixels(0, 0, O, O, t.RGBA, t.UNSIGNED_BYTE, j), t.bindFramebuffer(t.FRAMEBUFFER, null);
    let Z = fe.c.getContext("2d"), Q = Z.createImageData(O, O);
    for (let te = 0; te < O; te++) {
      let ee = (O - 1 - te) * O * 4, re = te * O * 4;
      for (let oe = 0; oe < O * 4; oe += 4) {
        let me = j[ee + oe + 3], Pe = me ? 255 / me : 0;
        Q.data[re + oe] = Math.min(255, j[ee + oe] * Pe), Q.data[re + oe + 1] = Math.min(255, j[ee + oe + 1] * Pe), Q.data[re + oe + 2] = Math.min(255, j[ee + oe + 2] * Pe), Q.data[re + oe + 3] = me;
      }
    }
    return Z.putImageData(Q, 0, 0), fe.c.toDataURL(C, 0.9);
  }
  function Ue() {
    if (d) return;
    d = !0, e.removeEventListener("webglcontextlost", c), e.removeEventListener("webglcontextrestored", y), [f, r, o].forEach((v) => t.deleteProgram(v.p)), t.deleteVertexArray(a), t.deleteBuffer(i), t.deleteVertexArray(u), t.deleteBuffer(l), [b, s, R].forEach((v) => {
      v && t.deleteTexture(v);
    }), fe && Le();
    let S = t.getExtension("WEBGL_lose_context");
    S && S.loseContext();
  }
  return { gl: t, build: A, refreshPrint: N, release: W, draw: le, snapshot: ze, ensureBurn: J, isLost: () => p, destroy: Ue };
}

// .build/particles.js
function At(e = 420) {
  let n = [], t = new Float32Array(e * 8);
  return {
    emit(f) {
      n.length < e && n.push(f);
    },
    step(f) {
      for (let r = n.length - 1; r >= 0; r--) {
        let o = n[r];
        if (o.t += f, o.t >= o.life) {
          n.splice(r, 1);
          continue;
        }
        o.vx += (o.ax || 0) * f, o.vy += (o.ay || 0) * f, o.x += o.vx * f, o.y += o.vy * f;
      }
    },
    get n() {
      return n.length;
    },
    // a single reused Float32Array: nothing is allocated per frame
    buffer() {
      for (let f = 0; f < n.length; f++) {
        let r = n[f], o = r.t / r.life, a = f * 8, i = r.a * Math.pow(Math.sin(Math.PI * Math.min(1, o)), 0.6);
        r.flicker && (i *= 0.55 + 0.45 * Math.sin(r.t * 28 + f)), t[a] = r.x, t[a + 1] = r.y, t[a + 2] = r.z, t[a + 3] = r.r, t[a + 4] = r.g, t[a + 5] = r.b, t[a + 6] = i, t[a + 7] = r.s;
      }
      return t.subarray(0, n.length * 8);
    },
    clear() {
      n.length = 0;
    }
  };
}

// .build/scene.js
var bn = {
  flip: "[ flip ]",
  tear: "[ tear stub ]",
  close: "[ close ]",
  hint: "drag to unfold",
  open: "Crumpled paper: open",
  back: "Back:"
}, lt = /* @__PURE__ */ (() => {
  let e = { labels: bn, remember: !1, motion: "auto", flashlight: !0, maxBuilt: 3 }, n = !1, t, f = !1, r, o, a, i, u, l, p, d, m, g = null, c = null, y = [], w = /* @__PURE__ */ new WeakMap(), M = [], b = At(), s = null, E = 0, k = (h) => h.replace(/\[\[[^\]\n]+\]\]/g, "redacted").replace(/~~[^~\n]+~~\{([^}\n]+)\}/g, "$1").replace(/~~([^~\n]+)~~/g, "$1").replace(/^# /gm, ""), I = 0.16, L = 0.9, R = 0.42, U = 1.5, z = 1;
  function A() {
    if (r) return;
    n = Ge(e.motion);
    let h = document.createElement("style");
    h.textContent = ":root{--crumple-backdrop:rgba(6,5,4,.8);--crumple-ui-bg:rgba(14,13,12,.7);--crumple-ui-fg:#ebe5d6;--crumple-ui-border:rgba(235,229,214,.4);--crumple-ui-font:12px/1 'Courier Prime',ui-monospace,monospace;--crumple-accent:#f5c266}.crumple-scene{position:fixed;inset:0;width:100vw;height:100vh;z-index:2147483640;pointer-events:none;display:none;transition:opacity .3s ease;touch-action:none}.crumple-backdrop{position:fixed;inset:0;z-index:2147483630;background:transparent;pointer-events:none;transition:background .7s ease}.crumple-backdrop.on{background:var(--crumple-backdrop)}.crumple-bar{position:fixed;z-index:2147483645;right:18px;top:16px;display:none;gap:8px}.crumple-bar.on{display:flex}.crumple-bar button,.crumple-fallback button{background:var(--crumple-ui-bg);border:1px solid var(--crumple-ui-border);color:var(--crumple-ui-fg);font:var(--crumple-ui-font);letter-spacing:.18em;padding:9px 12px;cursor:pointer}.crumple-bar button[hidden]{display:none}.crumple-hint{position:fixed;z-index:2147483645;left:50%;bottom:8vh;transform:translateX(-50%);font:var(--crumple-ui-font);font-size:13px;letter-spacing:.2em;color:var(--crumple-ui-fg);background:var(--crumple-ui-bg);padding:8px 14px;opacity:0;transition:opacity .5s;pointer-events:none}.crumple-hint.on{opacity:1}.crumple-trigger{display:inline-block;width:96px;height:96px;padding:0;border:0;background:none;cursor:pointer;-webkit-tap-highlight-color:transparent}.crumple-trigger img{width:100%;height:100%;display:block;filter:drop-shadow(2px 7px 6px rgba(0,0,0,.6))}.crumple-trigger:hover img,.crumple-trigger:focus-visible img{animation:crumple-wiggle .75s ease}.crumple-trigger:focus-visible{outline:2px solid var(--crumple-accent);outline-offset:4px;border-radius:50%}.crumple-trigger.active{visibility:hidden}.crumple-trigger.recrumple img{animation:crumple-squeeze .9s ease}@keyframes crumple-wiggle{0%{transform:none}22%{transform:rotate(-8deg) translateY(-4px)}50%{transform:rotate(6deg) translateY(-1px)}78%{transform:rotate(-2deg)}100%{transform:none}}@keyframes crumple-squeeze{0%{transform:scale(1.15)}30%{transform:scale(.7) rotate(-20deg)}60%{transform:scale(1.05) rotate(10deg)}100%{transform:none}}.crumple-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}.crumple-fallback{position:fixed;inset:0;z-index:2147483646;display:none;align-items:center;justify-content:center;background:var(--crumple-backdrop);padding:24px}.crumple-fallback.on{display:flex}.crumple-fallback .sheet{max-width:min(520px,90vw);max-height:86vh;overflow:auto;padding:36px 34px;box-shadow:0 18px 40px rgba(0,0,0,.6);white-space:pre-line;font-size:19px;line-height:1.6;color:#2a2219}.crumple-fallback .sheet img{display:block;max-width:100%;margin:0 auto 16px}.crumple-fallback button{position:fixed;right:18px;top:16px}.crumple-fallback del{color:#5b4d3e;text-decoration:line-through;text-decoration-thickness:2px}.crumple-fallback ins{text-decoration:none;color:#1d3a8c;font-family:Caveat,'Comic Sans MS',cursive;font-size:1.12em;padding:0 .12em}.crumple-fallback .crumple-h{display:block;font-weight:700;font-size:1.15em;margin:.2em 0}.crumple-fallback .crumple-redact{display:inline-block;height:.85em;vertical-align:-.08em;background:#1b1713;border-radius:2px;margin:0 .1em}body.crumple-open{overflow:hidden;touch-action:none}@media (prefers-reduced-motion:reduce){.crumple-trigger.recrumple img,.crumple-trigger:hover img{animation:none}}@media print{canvas.crumple-scene,.crumple-backdrop,.crumple-bar,.crumple-hint,.crumple-fallback{display:none !important}.crumple-sr{position:static !important;width:auto !important;height:auto !important;overflow:visible !important;clip:auto !important;white-space:pre-wrap !important;color:#000;font-family:monospace}}", document.head.appendChild(h), g = h;
    let T = e.labels;
    o = document.createElement("div"), o.className = "crumple-backdrop", r = document.createElement("canvas"), r.className = "crumple-scene", r.setAttribute("aria-hidden", "true"), d = document.createElement("div"), d.className = "crumple-sr", d.id = "crumple-content", d.setAttribute("aria-live", "polite"), a = document.createElement("div"), a.className = "crumple-bar", a.setAttribute("role", "dialog"), a.setAttribute("aria-modal", "true"), a.setAttribute("aria-describedby", "crumple-content"), a.tabIndex = -1, i = document.createElement("button"), i.type = "button", i.textContent = T.flip, u = document.createElement("button"), u.type = "button", u.textContent = T.tear, u.hidden = !0, l = document.createElement("button"), l.type = "button", l.textContent = T.close, a.append(d, u, i, l), p = document.createElement("div"), p.className = "crumple-hint", p.textContent = T.hint, m = document.createElement("div"), m.className = "crumple-fallback", m.setAttribute("role", "dialog"), m.setAttribute("aria-modal", "true"), document.body.append(o, r, a, p, m), ae(M, l, "click", () => Ue()), ae(M, i, "click", () => C()), ae(M, u, "click", () => Y()), ae(M, window, "keydown", (P) => {
      if (!(P.ctrlKey || P.metaKey || P.altKey || Ae(P.target))) {
        if (m.classList.contains("on")) {
          P.key === "Escape" ? $() : P.key === "Tab" && ue(P, m);
          return;
        }
        s && (P.key === "Tab" ? ue(P, a) : P.key === "Escape" ? Ue() : (P.key === "f" || P.key === "F") && C());
      }
    }), ae(M, window, "resize", () => {
      s && (X(), le());
    }), ae(M, window, "pointermove", (P) => {
      if (!e.flashlight || !s || s.phase !== "open" || s.dragging || P.pointerType === "touch") return;
      let F = s.boxCache || Se(), B = !!F && P.clientX > F.x0 - 30 && P.clientX < F.x1 + 30 && P.clientY > F.y0 - 30 && P.clientY < F.y1 + 30;
      st(s, P.clientX, P.clientY, r.clientWidth, r.clientHeight, r.clientHeight / (2 * _e * Math.tan(Ce / 2)), B), le();
    }), ae(M, document, "mouseout", (P) => {
      s && !P.relatedTarget && (s.lampOn = 0, le());
    }), ae(M, document, "visibilitychange", () => {
      document.hidden || le();
    }), ae(M, r, "dblclick", () => C()), c = nt(), c && ae(M, c, "change", () => {
      n = Ge(e.motion);
    }), M.push(Rt(r, {
      active: () => s && s.phase === "open" ? s : null,
      box: Se,
      flip: () => C(),
      outside: () => Ue(),
      tap: (P) => {
        let F = ye();
        return F && P.clientX > F.x0 && P.clientX < F.x1 && P.clientY > F.y0 && P.clientY < F.y1 ? (Y(), !0) : !1;
      },
      redraw: () => le()
    }));
  }
  function N() {
    if (f) return t;
    f = !0, A();
    try {
      t = Qe(r, { onRestore: ee });
    } catch {
      t = null;
    }
    return t;
  }
  function X() {
    let h = Math.min(window.devicePixelRatio || 1, 1.75, Math.sqrt(24e5 / Math.max(1, innerWidth * innerHeight))), T = Math.round(innerWidth * h), P = Math.round(innerHeight * h);
    (r.width !== T || r.height !== P) && (r.width = T, r.height = P);
  }
  function J(h) {
    let T = s.P, P = r.clientWidth, F = r.clientHeight, B = F / (2 * _e * Math.tan(Ce / 2)), D = s.from, V = D.left + D.width / 2, q = D.top + D.height / 2, de = (V - P / 2) / B, ge = -(q - F / 2) / B, be = 0.9 * D.width / ((s.ext0 || T.extent) * B), Te = T.cfg.type === "envelope", Oe = Te ? Math.min(0.5 * F / (T.T.body * B), 0.7 * P / (T.w * B)) : Math.min(0.86 * F / (T.h * B), 0.9 * P / (T.w * B)), Xe = T.letter, ut = Xe ? Math.min(0.86 * F / (Xe.h * B), 0.9 * P / (Xe.w * B)) : Oe, Ie = n ? 1 : s.tf, Yt = he(H(Te ? s.p * 2 : s.p)), Tn = Math.hypot(de, ge), Vt = (1 - Ie) * (1 - Ie), Ht = 2 * (1 - Ie) * Ie, En = s.arc || 0.24, Sn = Vt * de + Ht * de * 0.5, It = Vt * ge + Ht * (ge * 0.5 + En * Tn), pt = T.F, Mn = pt.shape === 0 && pt.squash > 0.5 ? 1 : pt.shape === 1 || pt.shape === 2 ? 0.8 : 0.45, wn = n ? 0 : he(Ie) * Mn, kn = [0.55, 1.15, 0.35], Rn = [0, 0, -0.02], Ct = T.pose.map((ke, xt) => (ke + kn[xt] * wn) * (1 - Yt) + Rn[xt] * Yt), _t = be + (Oe - be) * Math.pow(Ie, 1.25), $t = 0.9 * D.width / B, jt = s.pre ?? 1, et = s.bounce ?? 1, dt = s.settle ?? 1;
    if (jt < 1) {
      let ke = Math.sin(Math.PI * jt);
      _t *= 1 + 0.12 * ke, It += ke * 0.16 * $t;
    }
    if (et < 1) {
      let ke = (1 - et) * (1 - et);
      It += Math.abs(Math.sin(2 * Math.PI * et)) * ke * 0.4 * $t, Ct[2] += 0.18 * Math.sin(2 * Math.PI * et) * ke;
    }
    let Ft = dt < 1 ? Math.sin(Math.PI * 2.5 * dt) * (1 - dt) * (1 - dt) : 0, Kt = [0.05 * Ft, 0.022 * Ft, 0];
    for (let ke = 0; ke < 3; ke++) Ct[ke] += Kt[ke];
    return _t *= 1 + 0.01 * Ft, { cx: Sn, cy: It, sc: _t, scLetter: ut, rot: Ct, adjust: Kt, lift: Math.sin(Math.PI * Ie), time: h / 1e3, ppu: B, vw: P, vh: F, vhU: F / B, L: Ze, lampPos: s.lampPos, lamp: s.lamp || 0, lampR: 0.3 * F / B };
  }
  function W(h = performance.now()) {
    let T = J(h);
    return { b: T, scene: Je(s.P, s, T) };
  }
  function Se() {
    if (!s) return null;
    let { b: h, scene: T } = W();
    return it(T.active.P, T.active.st, h.ppu, h.vw, h.vh);
  }
  function ye() {
    if (!s || s.P.stubX === null || s.P.torn || s.p < 0.95 || s.f > 0.01) return null;
    let { b: h, scene: T } = W(), P = T.active.st, F = s.P, B = h.vw / 2 + P.cx * h.ppu, D = h.vh / 2 - P.cy * h.ppu;
    return { x0: B + F.stubX * P.sc * h.ppu, x1: B + F.half[0] * P.sc * h.ppu, y0: D - F.half[1] * P.sc * h.ppu, y1: D + F.half[1] * P.sc * h.ppu };
  }
  function ce(h) {
    if (E = 0, !s || document.hidden || t.isLost() || s.rebuilding) return;
    if (!s.tw.length && !s.dragging && !s.lampMoving && !s.resume && s.tPrev && h - s.tPrev < 32) {
      E = requestAnimationFrame(ce);
      return;
    }
    let T = s.resume ? 1 / 60 : Math.min(0.1, Math.max(0, (h - (s.tPrev || h)) / 1e3));
    s.resume = !1, s.tPrev = h;
    let P = wt(s, h);
    if (!s) return;
    let F = Pt(s, T);
    s.lampMoving = F, s.P.burnPts && s.P.front0 > -0.5 && s.phase === "open" && s.destroy === void 0 && (s.burnOpen = Math.min(0.08, (s.burnOpen || 0) + T * 4e-3));
    let { b: B, scene: D } = W(h);
    s.boxCache = it(D.active.P, D.active.st, B.ppu, B.vw, B.vh), kt(b, s, D, T), b.step(T), t.draw(D.items, D.shadow, b), s.pPrev = s.p;
    let V = D.active.st.front > -0.5 && !!D.active.P.burnPts;
    if (s.ashes && (b.n === 0 || h > s.ashesEnd)) {
      v();
      return;
    }
    (P || s.dragging || F || b.n > 0 || V || s.ashes) && (E = requestAnimationFrame(ce));
  }
  function le() {
    !E && s && (s.resume = !0, E = requestAnimationFrame(ce));
  }
  let fe = (h) => e.remember && !!ve.get("opened." + h, !1);
  function Le(h) {
    if (s || !h.P) return;
    let T = h.P;
    X();
    let P = ve.get("opens." + T.cfg.id, 0) + 1;
    ve.set("opens." + T.cfg.id, P), (T.hasRedaction || T.letter && T.letter.hasRedaction) && requestAnimationFrame(() => {
      s && s.P === T && Promise.all([T.hasRedaction && t.refreshPrint(T), T.letter && T.letter.hasRedaction && t.refreshPrint(T.letter)]).then(le, le);
    });
    let F = h.opened ? at(T) : 0;
    s = { P: T, ent: h, from: h.btn.getBoundingClientRect(), tf: 0, p: F, ext0: xe(T, F), f: 0, tear: 0, tw: [], phase: "opening", dragging: !1, lampPos: null, lampGoal: null, lamp: 0, lampOn: 0, burnOpen: 0 }, b.clear(), h.btn.classList.add("active"), document.body.classList.add("crumple-open"), r.style.display = "block", r.style.pointerEvents = "auto", o.classList.add("on"), a.classList.add("on"), a.setAttribute("aria-label", Re[T.cfg.type].name), l.focus({ preventScroll: !0 }), u.hidden = T.stubX === null || T.torn, d.replaceChildren(), me(T.cfg.text, d), T.cfg.back && (d.append(`

\u2014 ` + e.labels.back + ` \u2014
`), me(T.cfg.back, d));
    let B = T.cfg.open === "drag", D = T.cfg.type === "envelope", V = () => {
      s && (s.phase = "open", B && s.p < 0.5 && p.classList.add("on"));
    };
    if (n)
      r.style.opacity = "0", requestAnimationFrame(() => {
        r.style.opacity = "1";
      }), s.tf = 1, s.phase = "open", B ? p.classList.add("on") : (pe(s, "p", 1, z * (D ? 1.6 : 1), Ye), se.play("uncrumple", z, 0, { type: T.cfg.type, gsm: T.cfg.gsm }));
    else {
      s.pre = 0, s.arc = 0.24;
      let de = I * 0.55, ge = D ? U * 1.85 : U;
      if (pe(s, "pre", 1, I, Me), pe(s, "tf", 1, L, Zt, de, V), !B) {
        let be = () => {
          s && s.phase !== "closing" && (s.settle = 0, pe(s, "settle", 1, 0.9, Me), le());
        };
        pe(s, "p", 1, ge, D ? Ve : ct(T), de + R, be), se.play(D ? "seal" : "uncrumple", ge, de + R, { type: T.cfg.type, gsm: T.cfg.gsm });
      }
    }
    T.front0 > -0.5 && se.play("fire", 2.5, 0.6), e.remember && ve.set("opened." + T.cfg.id, !0), qe(h.btn, "open", { id: T.cfg.id, openings: P }), le();
    let { scene: q } = W();
    t.draw(q.items, q.shadow, b);
  }
  function ze() {
    !s || !s.burnOpen || (s.P.burned = Math.min(0.2, s.P.burned + s.burnOpen), ve.set("burned." + s.P.cfg.id, s.P.burned), s.burnOpen = 0);
  }
  function Ue() {
    if (!s || s.phase === "closing") return;
    if (s.P.cfg.burnAfterReading && s.p > 0.9 && s.phase === "open") {
      S();
      return;
    }
    ze(), s.phase = "closing", s.dragging = !1, s.lampOn = 0, s.from = s.ent.btn.getBoundingClientRect(), o.classList.remove("on"), a.classList.remove("on"), p.classList.remove("on"), r.style.pointerEvents = "none", s.tw = s.tw.filter((B) => B.key !== "settle"), s.settle = 1;
    let h = s.P.cfg.type === "envelope", T = fe(s.P.cfg.id) ? at(s.P) : 0;
    s.tf > 0.999 && (s.ext0 = xe(s.P, T));
    let P = n ? 0.6 : h ? 1.9 : 0.85, F = P * Math.max(0.35, s.p - T);
    if (s.f > 0 && pe(s, "f", 0, 0.45, Be), s.p > T + 0.02 && se.play("crumple", F, 0, { type: s.P.cfg.type, gsm: s.P.cfg.gsm }), pe(s, "p", T, F, h ? Ve : mt(s.P)), n) pe(s, "tf", 1, P, Me, 0, v);
    else {
      s.tf > 0.999 && (s.arc = 0.34);
      let B = () => {
        s && (s.bounce = 0, pe(s, "bounce", 1, 0.36, Me, 0, v));
      };
      pe(s, "tf", 0, 0.78, Qt, F * (h ? 0.8 : 0.5), B);
    }
    qe(s.ent.btn, "close", { id: s.P.cfg.id }), le();
  }
  function S() {
    ze(), s.phase = "closing", s.dragging = !1, a.classList.remove("on"), p.classList.remove("on"), r.style.pointerEvents = "none", s.f > 0 && pe(s, "f", 0, 0.4, Be);
    let h = s.P.letter || s.P;
    s.destroy = Math.max(h.front0 > -0.5 ? h.front0 + h.burned : -0.06, -0.06), se.play("fire", 2.8), pe(s, "destroy", 1.6, n ? 1.2 : 2.6, Me, 0, () => {
      if (!s) return;
      s.ashes = !0, s.ashesEnd = performance.now() + 3e3, o.classList.remove("on");
      let T = s.ent;
      ve.set("destroyed." + T.cfg.id, !0), T.destroyed = !0, qe(T.btn, "burn", { id: T.cfg.id });
    }), le();
  }
  function v() {
    if (!s) return;
    let h = s.ent, T = !!s.ashes;
    s = null, b.clear(), o.classList.remove("on"), document.body?.classList.remove("crumple-open");
    let P = () => {
      !s && r && (r.style.display = "none", r.style.opacity = ""), T ? (h.btn.hidden = !0, h.btn.classList.remove("active")) : (!s || s.ent !== h) && h.btn.classList.remove("active");
    };
    n ? (r.style.opacity = "0", setTimeout(P, 300)) : P(), d.textContent = "", T || h.btn.focus({ preventScroll: !0 }), re(h);
  }
  function C() {
    !s || s.phase === "closing" || s.destroy !== void 0 || (se.play("flip", 1, 0, { type: s.P.cfg.type, gsm: s.P.cfg.gsm }), $e(10), pe(s, "f", s.f < 0.5 ? 1 : 0, 0.8, Me), qe(s.ent.btn, "flip", { id: s.P.cfg.id, back: s.f < 0.5 }), le());
  }
  function Y() {
    !s || s.P.stubX === null || s.P.torn || s.tear > 0 || s.p < 0.95 || s.f > 0.01 || (se.play("tear", 1, 0, { type: s.P.cfg.type, gsm: s.P.cfg.gsm }), $e([15, 20, 15, 20, 30]), qe(s.ent.btn, "tear", { id: s.P.cfg.id }), u.hidden = !0, pe(s, "tear", 1, n ? 0.3 : 1, Me, 0, () => {
      s && (s.P.torn = !0);
    }), le());
  }
  function O(h, T, P = {}) {
    let F = { btn: h, cfg: je(T), P: null, building: null, opts: P, opened: !1, off: [], io: null, gone: !1, madeImg: !1, madeLabel: !1 };
    return document.body ? K(F) : document.addEventListener("DOMContentLoaded", () => K(F), { once: !0 }), F;
  }
  function K(h) {
    let { btn: T, cfg: P, opts: F } = h;
    A();
    let B = w.get(T);
    B && _(B);
    let D = y.find((q) => q.cfg.id === P.id);
    D && (console.warn(`crumple: id "${P.id}" is already attached, the previous paper is detached`), _(D)), y.push(h), w.set(T, h), T.classList.add("crumple-trigger"), T.getAttribute("aria-label") || (T.setAttribute("aria-label", e.labels.open), h.madeLabel = !0), ve.get("destroyed." + P.id, !1) && (T.hidden = !0, h.destroyed = !0), h.opened = fe(P.id), ae(h.off, T, "click", async () => {
      await Q(h) ? Le(h) : Pe(h);
    });
    let V = T.querySelector("img");
    if (F.snapshot) {
      V || (V = document.createElement("img"), V.alt = "", T.appendChild(V), h.madeImg = !0), V.onerror = () => {
        h.opts = {}, V.onerror = null, x(h);
      }, V.src = h.opened && F.snapshotOpened ? F.snapshotOpened : F.snapshot;
      let q = () => {
        G(() => Q(h));
      };
      ["pointerenter", "focus", "touchstart"].forEach((de) => ae(h.off, T, de, q, { once: !0, passive: !0 })), ae(h.off, T, "pointerdown", () => Q(h), { passive: !0 });
    } else x(h);
  }
  function _(h) {
    h.gone = !0, h.off.splice(0).forEach((F) => F()), h.io && h.io.disconnect();
    let T = y.indexOf(h);
    T >= 0 && y.splice(T, 1);
    let P = j.indexOf(h);
    if (P >= 0 && j.splice(P, 1), s && s.ent === h && v(), h.P && (t.release(h.P), h.P = null), w.get(h.btn) === h && w.delete(h.btn), h.btn.classList.remove("crumple-trigger", "active", "recrumple"), h.madeLabel && h.btn.removeAttribute("aria-label"), h.madeImg) {
      let F = h.btn.querySelector("img");
      F && F.remove();
    }
  }
  function x(h) {
    if ("IntersectionObserver" in window) {
      let T = new IntersectionObserver((P) => P.forEach((F) => {
        F.isIntersecting && (T.disconnect(), G(() => Q(h).then(() => re(h))));
      }), { rootMargin: "600px 0px" });
      h.io = T, T.observe(h.btn);
    } else G(() => Q(h).then(() => re(h)));
  }
  let G = (h) => globalThis.requestIdleCallback ? requestIdleCallback(h, { timeout: 700 }) : setTimeout(h, 60), j = [], Z = 0;
  function Q(h) {
    if (h.P) {
      let T = j.indexOf(h);
      return T >= 0 && j.push(j.splice(T, 1)[0]), Promise.resolve(h.P);
    }
    return h.building ? h.building : h.building = te(h);
  }
  async function te(h) {
    let T = Z;
    try {
      if (h.gone || !N() || t.isLost()) return null;
      let P = t, F = await P.build(h.cfg);
      if (T !== Z) return null;
      if (h.gone)
        return P.release(F), null;
      for (h.P = F, j.push(h); j.length > e.maxBuilt; ) {
        let B = j.findIndex((V) => (!s || V !== s.ent) && V !== h);
        if (B < 0) break;
        let D = j.splice(B, 1)[0];
        !D.opts.snapshot && D.P && re(D), D.P && P.release(D.P), D.P = null, D.building = null;
      }
      return h.P;
    } catch (P) {
      return console.warn("crumple: the paper could not be built, the CSS version is shown instead", P), null;
    } finally {
      T === Z && (h.building = null);
    }
  }
  function ee() {
    Z++;
    let h = j.splice(0);
    if (y.forEach((T) => {
      T.P = null, T.building = null;
    }), h.forEach((T) => Q(T).then(() => re(T))), s) {
      let T = s.ent;
      s.rebuilding = !0, Q(T).then((P) => {
        !s || s.ent !== T || (P ? (s.P = P, s.rebuilding = !1, le()) : (s.ashes = !1, v()));
      });
    }
  }
  function re(h) {
    if (h.destroyed || h.gone) return;
    h.opened = fe(h.cfg.id);
    let T = h.btn.querySelector("img");
    if (T || (T = document.createElement("img"), T.alt = "", h.btn.appendChild(T), h.madeImg = !0), h.opts.snapshot) {
      T.src = h.opened && h.opts.snapshotOpened ? h.opts.snapshotOpened : h.opts.snapshot;
      return;
    }
    h.P && t && (T.src = t.snapshot(h.P, h.opened));
  }
  function oe() {
    let h = !1;
    y.forEach((T) => {
      ve.remove("opened." + T.cfg.id), !(!T.opened || T.destroyed) && (h = !0, re(T), T.btn.classList.remove("recrumple"), T.btn.offsetWidth, T.btn.classList.add("recrumple"));
    }), h && se.play("crumple", 0.9);
  }
  function me(h, T) {
    let P = !1;
    h.split(`
`).forEach((F, B) => {
      let D = F.startsWith("# ");
      B && !D && !P && T.append(`
`), P = D;
      let V = D ? F.slice(2) : F, q = D ? document.createElement("span") : T;
      D && (q.className = "crumple-h");
      let de = /~~([^~\n]+)~~(?:\{([^}\n]+)\})?|\[\[([^\]\n]+)\]\]/g, ge = 0, be;
      for (; be = de.exec(V); ) {
        if (be.index > ge && q.append(V.slice(ge, be.index)), be[3] !== void 0) {
          let Te = document.createElement("span");
          Te.className = "crumple-redact", Te.setAttribute("role", "img"), Te.setAttribute("aria-label", "redacted"), Te.style.width = Math.max(3, be[3].length * 0.5) + "em", q.append(Te);
        } else {
          let Te = document.createElement("del");
          if (Te.textContent = be[1], q.append(Te), be[2] !== void 0) {
            let Oe = document.createElement("ins");
            Oe.textContent = be[2], q.append(Oe);
          }
        }
        ge = de.lastIndex;
      }
      ge < V.length && q.append(V.slice(ge)), D && T.append(q);
    });
  }
  function Pe(h) {
    A();
    let T = Re[h.cfg.type], F = (h.cfg.color ? Ne(h.cfg.color) : null) || T.color, B = (q) => Math.round(F[q] * 255), D = document.createElement("div");
    if (D.className = "sheet", D.style.background = `rgb(${B(0)},${B(1)},${B(2)})`, D.style.fontFamily = `"${T.font}", "Courier Prime", monospace`, h.opts.snapshotOpened) {
      let q = document.createElement("img");
      q.src = h.opts.snapshotOpened, q.alt = "", D.appendChild(q);
    }
    me(h.cfg.text, D), h.cfg.back && (D.append(`

\u2014 ` + e.labels.back + ` \u2014
`), me(h.cfg.back, D));
    let V = document.createElement("button");
    V.type = "button", V.textContent = e.labels.close, V.addEventListener("click", $), m.setAttribute("aria-label", T.name), m.replaceChildren(D, V), m.classList.add("on"), document.body?.classList.add("crumple-open"), V.focus(), m.onclick = (q) => {
      q.target === m && $();
    }, m._ent = h, qe(h.btn, "open", { id: h.cfg.id, fallback: !0 });
  }
  function $() {
    m.classList.remove("on"), document.body?.classList.remove("crumple-open"), m._ent && m._ent.btn.focus({ preventScroll: !0 });
  }
  function ue(h, T) {
    let P = [...T.querySelectorAll("button")].filter((V) => !V.hidden);
    if (!P.length) return;
    h.preventDefault();
    let F = P.indexOf(document.activeElement), B = P.length - 1, D = F < 0 ? 0 : h.shiftKey ? F === 0 ? B : F - 1 : F === B ? 0 : F + 1;
    P[D].focus({ preventScroll: !0 });
  }
  let Ae = (h) => !!h && (h.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(h.tagName));
  function We() {
    r && (s = null, cancelAnimationFrame(E), E = 0, y.slice().forEach(_), j.length = 0, M.splice(0).forEach((h) => h()), t && t.destroy(), t = null, f = !1, g.remove(), document.body?.classList.remove("crumple-open"), [o, r, a, p, d, m].forEach((h) => h.remove()), o = r = a = p = d = m = null, b.clear());
  }
  return {
    // options: { labels, remember, motion: 'auto' | 'reduce' | 'full' ('reduced' still works), flashlight, maxBuilt }
    init(h = {}) {
      e = { ...e, ...h, labels: { ...bn, ...h.labels || {} } }, r && (i.textContent = e.labels.flip, u.textContent = e.labels.tear, l.textContent = e.labels.close, p.textContent = e.labels.hint), A(), n = Ge(e.motion), G(() => {
        r && N();
      });
    },
    attach: O,
    // detaches a trigger element, or the paper with that id
    detach(h) {
      let T = typeof h == "string" ? y.find((P) => P.cfg.id === h) : w.get(h);
      T && _(T);
    },
    destroy: We,
    open: (h) => Q(h).then((T) => T ? Le(h) : Pe(h)),
    close: Ue,
    flip: C,
    tear: Y,
    reset: oe,
    get reducedMotion() {
      return n;
    },
    get entries() {
      return y;
    },
    get isOpen() {
      return !!s;
    },
    // debugging/testing: draws a fixed frame (flight, unfold, flip, tear, burn front) of an attached paper
    async frame(h, T, P, F = 0, B = 0, D) {
      let V = y[h];
      await Q(V), D !== void 0 && await t.ensureBurn(V.P), cancelAnimationFrame(E), E = 0, X(), s = { P: V.P, ent: V, from: V.btn.getBoundingClientRect(), tf: T, p: P, f: F, tear: B, tw: [], phase: "open", burnOpen: 0 }, D !== void 0 && (s.destroy = D), r.style.display = "block", o.classList.add("on"), y.forEach((de) => de.btn.classList.toggle("active", de === V));
      let { scene: q } = W();
      t.draw(q.items, q.shadow, null);
    },
    // debugging/testing: lights the flashlight at screen (x, y) and draws
    flashlight(h, T) {
      if (s) {
        st(s, h, T, r.clientWidth, r.clientHeight, r.clientHeight / (2 * _e * Math.tan(Ce / 2)), !0), s.lampPos = s.lampGoal.slice(), s.lamp = 1;
        let { scene: P } = W();
        t.draw(P.items, P.shadow, null);
      }
    },
    get debug() {
      return s ? { phase: s.phase, ashes: !!s.ashes, destroy: s.destroy, n: b.n, raf: E, tw: s.tw.map((h) => h.key), lampPos: s.lampPos, lamp: s.lamp } : null;
    }
  };
})();

// .build/stage.js
var yn = 1.5;
function vn(e, n = {}) {
  let t = { flashlight: !0, drag: !0, fit: 0.8, motion: "auto", ...n }, f, r = !1, o = Ge(t.motion);
  try {
    f = Qe(e, { onRestore: L });
  } catch {
    f = null;
  }
  if (!f) return null;
  let a = (A, N, X, J, W, Se, ye) => pe(A, N, X, o ? J * 0.4 : J, W, Se, ye), i = null, u = 0, l = 0, p = null, d = "", m = null, g = [], c = At(), y = { p: 1, f: 0, tear: 0, tw: [], dragging: !1, lampPos: null, lampGoal: null, lamp: 0, lampOn: 0, burnOpen: 0 };
  function w() {
    let A = Math.min(window.devicePixelRatio || 1, 1.75, Math.sqrt(4e6 / Math.max(1, e.clientWidth * e.clientHeight))), N = Math.round(e.clientWidth * A), X = Math.round(e.clientHeight * A);
    (e.width !== N || e.height !== X) && (e.width = N, e.height = X);
  }
  function M(A) {
    let N = e.clientWidth, X = e.clientHeight, J = X / (2 * _e * Math.tan(Ce / 2)), W = i.cfg.type === "envelope", Se = W ? Math.min(t.fit * 0.69 * X / (i.T.body * J), 0.7 * N / (i.w * J)) : Math.min(t.fit * X / (i.h * J), (t.fit + 0.06) * N / (i.w * J)), ye = i.letter ? Math.min(t.fit * X / (i.letter.h * J), (t.fit + 0.06) * N / (i.letter.w * J)) : Se, ce = he(H(W ? y.p * 2 : y.p)), le = [0, 0, -0.02];
    return { cx: 0, cy: 0, sc: Se, scLetter: ye, rot: i.pose.map((fe, Le) => fe * (1 - ce) + le[Le] * ce), lift: 0, time: A / 1e3, ppu: J, vw: N, vh: X, vhU: X / J, L: Ze, lampPos: y.lampPos, lamp: y.lamp || 0, lampR: 0.3 * X / J };
  }
  let b = (A = performance.now()) => {
    let N = M(A);
    return { b: N, scene: Je(i, y, N) };
  };
  function s(A) {
    if (u = 0, !i || document.hidden || r || f.isLost()) return;
    w();
    let N = y.resume ? 1 / 60 : Math.min(0.05, Math.max(0, (A - (y.tPrev || A)) / 1e3));
    y.resume = !1, y.tPrev = A;
    let X = wt(y, A), J = Pt(y, N), { scene: W } = b(A);
    kt(c, y, W, N), c.step(N), f.draw(W.items, W.shadow, c), y.pPrev = y.p, (X || y.dragging || J || c.n > 0 || W.active.st.front > -0.5 && W.active.P.burnPts) && (u = requestAnimationFrame(s));
  }
  let E = () => {
    !u && !r && (y.resume = !0, u = requestAnimationFrame(s));
  };
  function k() {
    if (!i) return null;
    let { b: A, scene: N } = b(), X = e.getBoundingClientRect();
    return it(N.active.P, N.active.st, A.ppu, A.vw, A.vh, X.left, X.top);
  }
  t.drag && (d = e.style.touchAction, e.style.touchAction = "none", p = Rt(e, { active: () => i ? y : null, box: k, outside: () => {
  }, redraw: E })), ae(g, e, "dblclick", () => z.flip()), t.flashlight && (ae(g, e, "pointermove", (A) => {
    if (!i || y.dragging || A.pointerType === "touch") return;
    let N = k(), X = e.getBoundingClientRect(), J = !!N && A.clientX > N.x0 - 30 && A.clientX < N.x1 + 30 && A.clientY > N.y0 - 30 && A.clientY < N.y1 + 30;
    st(y, A.clientX - X.left, A.clientY - X.top, e.clientWidth, e.clientHeight, e.clientHeight / (2 * _e * Math.tan(Ce / 2)), J), E();
  }), ae(g, e, "pointerleave", () => {
    y.lampOn = 0, E();
  })), ae(g, window, "resize", () => E()), ae(g, document, "visibilitychange", () => {
    document.hidden || E();
  });
  let I = nt();
  I && t.motion === "auto" && ae(g, I, "change", () => {
    o = Ge(t.motion);
  });
  function L() {
    let A = i && i.cfg, N = y.p;
    i = null, A && z.set(A, { progress: N }).catch((X) => console.warn("crumple: rebuild after context restore failed", X));
  }
  function R() {
    r || (r = !0, l++, cancelAnimationFrame(u), u = 0, g.splice(0).forEach((A) => A()), p && p(), t.drag && (e.style.touchAction = d), i && f.release(i), i = null, y.tw = [], c.clear(), f.destroy());
  }
  let U = () => i.cfg.type === "envelope", z = {
    // builds a paper from a config and shows it (resolves with the paper, or null if a newer call replaced it)
    async set(A, { progress: N } = {}) {
      if (r) return null;
      let X = ++l, J = await f.build(A);
      return X !== l || r ? (f.release(J), null) : (i && f.release(i), i = J, y.tear = 0, y.f = 0, i.torn = !1, delete y.destroy, N !== void 0 && (y.tw = [], y.p = H(N)), c.clear(), E(), i);
    },
    crumple() {
      i && (se.play("crumple", 0.9, 0, { type: i.cfg.type, gsm: i.cfg.gsm }), a(y, "p", 0, U() ? 1.9 : 0.9, U() ? Ve : mt(i)), E());
    },
    uncrumple() {
      i && (se.play(U() ? "seal" : "uncrumple", 1.5, 0, { type: i.cfg.type, gsm: i.cfg.gsm }), a(y, "p", 1, U() ? yn * 1.85 : yn, U() ? Ve : ct(i)), E());
    },
    toggle() {
      y.p > 0.5 ? z.crumple() : z.uncrumple();
    },
    // any time, except once the paper burns away; the side it shows is kept through crumple and unfold
    flip() {
      !i || y.destroy !== void 0 || (se.play("flip", 1, 0, { type: i.cfg.type, gsm: i.cfg.gsm }), a(y, "f", y.f < 0.5 ? 1 : 0, 0.8, Me), E());
    },
    tear() {
      !i || i.stubX === null || y.tear > 0 || y.p < 0.95 || (se.play("tear", 1, 0, { type: i.cfg.type, gsm: i.cfg.gsm }), a(y, "tear", 1, 1, Me, 0, () => {
        i.torn = !0;
      }), E());
    },
    restoreStub() {
      i && (y.tear = 0, i.torn = !1, E());
    },
    // resolves once the paper has its burn field (built on demand for any paper); a second call meanwhile does nothing,
    // and a paper replaced by set() meanwhile is not burnt
    async burn() {
      let A = i;
      if (!A || y.destroy !== void 0 || m === A) return;
      m = A;
      try {
        await f.ensureBurn(A);
      } finally {
        m === A && (m = null);
      }
      if (i !== A || y.destroy !== void 0) return;
      let N = A.letter || A;
      se.play("fire", 2.6, 0, { type: i.cfg.type, gsm: i.cfg.gsm }), y.destroy = Math.max(N.front0 > -0.5 ? N.front0 + N.burned : -0.06, -0.06), a(y, "destroy", 1.6, 2.6, Me), E();
    },
    restore() {
      delete y.destroy, c.clear(), i && se.play("uncrumple", 0.8, 0, { type: i.cfg.type, gsm: i.cfg.gsm }), E();
    },
    setProgress(A) {
      y.tw = [], y.p = H(A), E();
    },
    // PNG of the current frame (draws and reads at once, no preserved buffer needed)
    png() {
      if (!i) return "";
      w();
      let { scene: A } = b();
      return f.draw(A.items, A.shadow, null), e.toDataURL("image/png");
    },
    snapshot(A, N, X) {
      return i ? f.snapshot(i, A, N, X) : "";
    },
    get state() {
      return y;
    },
    get paper() {
      return i;
    },
    destroy: R
  };
  return z;
}

// .build/element.js
var ft = class extends (typeof HTMLElement < "u" ? HTMLElement : class {
}) {
  connectedCallback() {
    let n = this.querySelector("button");
    n || (n = document.createElement("button"), n.type = "button", this.appendChild(n), this._madeBtn = !0), this.btn = n;
    let t = this.getAttribute("states"), f = t ? t.split(",").map((l) => l.trim()).filter(Boolean) : void 0, r = {
      id: this.getAttribute("id") || void 0,
      type: this.getAttribute("type") || void 0,
      shape: this.getAttribute("shape") || void 0,
      states: f,
      text: this.getAttribute("text") || (this._madeBtn ? "" : n.textContent || ""),
      back: this.getAttribute("back") || void 0,
      open: this.getAttribute("open") || void 0,
      seed: this.hasAttribute("seed") ? Number(this.getAttribute("seed")) : void 0
    }, o = this.getAttribute("snapshot") || void 0, a = this.getAttribute("snapshot-opened") || void 0, i = o || a ? { snapshot: o, snapshotOpened: a } : void 0, u = () => {
      this.entry || (this._io && (this._io.disconnect(), this._io = null), this.entry = lt.attach(n, r, i));
    };
    n.addEventListener("click", u, { once: !0, capture: !0 }), this._click = [n, u], typeof IntersectionObserver < "u" ? (this._io = new IntersectionObserver((l) => {
      for (let p of l)
        if (p.isIntersecting) {
          u();
          break;
        }
    }, { rootMargin: "200px" }), this._io.observe(this)) : u();
  }
  disconnectedCallback() {
    this._io && (this._io.disconnect(), this._io = null), this._click && (this._click[0].removeEventListener("click", this._click[1], { capture: !0 }), this._click = null), this.btn && lt.detach(this.btn), this._madeBtn && this.btn.parentNode && this.btn.remove(), this.entry = null;
  }
};
typeof customElements < "u" && !customElements.get("crumple-paper") && customElements.define("crumple-paper", ft);

// .build/index.js
var yr = "1.2.0";
//# sourceMappingURL=crumple.cjs.map
