// Power Source website. One file for all pages

// ============================== Photos: change a picture here ==============================
/* Photographs used across the site. Each line is: place on the site, then the file inside assets/.
   To change a picture, add the new file under assets/photos/ and write its name here, e.g. 'photos/hospital.webp'.
   To give a project a real photo, add its line: 'projects/j12':'photos/king-fahad-hospital.webp' (j + project number).
   Remove a line and that place shows its 3D model again. */
const PHOTOS = {
  // Large panels
  "scene/why": "site/hero-power.webp",
  "scene/line": "site/hero-cam.webp",
  "scene/t-lv": "site/mv.webp",
  "scene/t-net": "site/fiber.webp",
  "scene/sv-p": "site/conduit.webp",
  // Product divisions, 1 to 6
  "models/d0": "site/hero-power.webp",
  "models/d1": "site/hero-cam.webp",
  "models/d2": "site/infra.webp",
  "models/d4": "site/av.webp",
  // Product lines
  "mk/electrical": "site/voltage.webp",
  "models/rmu": "site/mv.webp",
  "models/db": "site/voltage.webp",
  "models/lv": "site/lv.webp",
  "models/cable": "site/conduit.webp",
  "models/meter": "site/meters.webp",
  "models/fire": "site/fire-call.webp",
  "models/intr": "site/detect.webp",
  "models/cctv": "site/cctv.webp",
  "models/access": "site/finger.webp",
  "models/turn": "site/turnstile.webp",
  "models/rack": "site/fiber.webp",
  "models/intercom": "site/intercom.webp",
  "models/tv": "site/videowall.webp",
  "models/room": "site/meeting.webp",
  "models/clock": "site/clock.webp",
  "models/pa": "site/pa.webp",
  "models/sound": "site/sound.webp",
  "models/led": "site/led.webp",
  "models/way": "site/sign.webp",
  "models/nurse": "site/nurse.webp",
  "models/park": "site/parking.webp",
  // Milestones
  "models/install": "site/firstfix.webp",
};

// ============================== Moving rows ==============================
// Moving rows of cards. Each row has a list with data-crs and an id, and a set of buttons from ctl(id).
// A row moves one card at a time and never ends: the card that left joins the other side.
// It moves only when the visitor presses a button or drags it.
const crs = (id, items, c = "") => `<ul class="crs ${c}" id="${id}" data-crs>${items.join("")}</ul>`;
const ctl = (id) =>
  `<div class="ctl" data-for="${id}"><button data-roll="${id}:-1" aria-label="${t("السابق", "Previous")}">${i("prev", "ps-icon--dir")}</button><button data-roll="${id}:1" aria-label="${t("التالي", "Next")}">${i("next", "ps-icon--dir")}</button></div>`;
const crsW = (e) => (e.children[1] ? Math.abs(e.children[1].getBoundingClientRect().left - e.children[0].getBoundingClientRect().left) : e.clientWidth);
const crsEnd = (e) => {
  cancelAnimationFrame(e._r);
  e._r = 0;
  e.style.scrollSnapType = "";
};
const crsStep = (e, n) => {
  if (!e || e.children.length < 2 || e.scrollWidth <= e.clientWidth + 2) return;
  if (e._r) {
    e.scrollLeft = e._to;
    crsEnd(e);
  }
  const w = crsW(e),
    s = getComputedStyle(e).direction === "rtl" ? -1 : 1,
    max = e.scrollWidth - e.clientWidth;
  e.style.scrollSnapType = "none";
  let at = Math.abs(e.scrollLeft);
  if (n > 0 && max - at < w - 2) {
    e.append(e.firstElementChild);
    at -= w;
  }
  if (n < 0 && at < w - 2) {
    e.prepend(e.lastElementChild);
    at += w;
  }
  e.scrollLeft = s * at;
  const to = Math.round((at + n * w) / w) * w;
  e._to = s * to;
  if (calm()) {
    e.scrollLeft = s * to;
    crsEnd(e);
    return;
  }
  const t0 = performance.now(),
    run = (q) => {
      const p = Math.min(1, Math.max(0, q - t0) / 550),
        k = 1 - Math.pow(1 - p, 3);
      e.scrollLeft = s * (at + (to - at) * k);
      if (p < 1) e._r = requestAnimationFrame(run);
      else crsEnd(e);
    };
  e._r = requestAnimationFrame(run);
};
const crsFit = () =>
  document
    .querySelectorAll("main [data-crs]")
    .forEach((e) => document.querySelector(`.ctl[data-for="${e.id}"]`)?.classList.toggle("fit", e.scrollWidth <= e.clientWidth + 2));
const crsStart = crsFit;
addEventListener("resize", crsFit);
// Drag with the mouse. Touch already swipes
document.addEventListener("pointerdown", (v) => {
  const e = v.target.closest?.("[data-crs]");
  if (!e) return;
  if (e._r) crsEnd(e);
  if (v.pointerType !== "mouse" || v.button || v.target.closest("button,input")) {
    e._d = v.pointerType === "touch";
    return;
  }
  const x = v.clientX,
    l = e.scrollLeft;
  let on = false;
  const mv = (q) => {
      if (!on && Math.abs(q.clientX - x) < 6) return;
      if (!on) {
        on = e._d = true;
        e.classList.add("drag");
        e.style.scrollSnapType = "none";
      }
      e.scrollLeft = l - (q.clientX - x);
    },
    up = () => {
      removeEventListener("pointermove", mv);
      removeEventListener("pointerup", up);
      removeEventListener("pointercancel", up);
      if (!on) return;
      e._d = false;
      const w = crsW(e),
        s = Math.sign(e.scrollLeft) || 1;
      e.scrollTo({ left: s * Math.round(Math.abs(e.scrollLeft) / w) * w, behavior: calm() ? "auto" : "smooth" });
      setTimeout(() => {
        e.classList.remove("drag");
        e.style.scrollSnapType = "";
      }, 400);
      const no = (c) => {
        c.preventDefault();
        c.stopPropagation();
      };
      addEventListener("click", no, { capture: true, once: true });
      setTimeout(() => removeEventListener("click", no, true), 50);
    };
  addEventListener("pointermove", mv);
  addEventListener("pointerup", up);
  addEventListener("pointercancel", up);
});
for (const n of ["pointerup", "pointercancel"])
  document.addEventListener(n, (v) => {
    if (v.pointerType === "touch") document.querySelectorAll("[data-crs]").forEach((e) => (e._d = false));
  });
document.addEventListener("dragstart", (v) => {
  if (v.target.closest?.("[data-crs]")) v.preventDefault();
});

// Logo walls. Each wall holds two sets of twelve and shows one. It waits while the pointer is over it, while it is out of view and while the tab is hidden
const LW_EVERY = 5200;
let lwT = 0;
const lwGo = (e) => [...e.children].forEach((u) => u.classList.toggle("on"));
const lwRun = () => {
  clearInterval(lwT);
  if (calm() || !$("main [data-lw]")) return;
  lwT = setInterval(
    () =>
      document.querySelectorAll("main [data-lw]").forEach((e) => {
        const r = e.getBoundingClientRect();
        if (!document.hidden && !e.matches(":hover") && r.bottom > 80 && r.top < innerHeight - 80) lwGo(e);
      }),
    LW_EVERY,
  );
};

// ============================== Shop products and prices ==============================
// ---------- Data: names, part numbers, prices and photos come from shop.powersourcesa.com (22 Dec 2026)
const P = [
  [
    "ups-9px",
    "Eaton",
    "9PX6KIRTNG2",
    "PS-PWR-005",
    "ups",
    17250,
    "جهاز UPS إيتون 9PX بقدرة 6000 فولت أمبير أونلاين تحويل مزدوج، رف أو برج 3U مع كرت شبكة",
    "Eaton 9PX 6000VA/6000W Online Double-Conversion Rack/Tower UPS 3U with Network Card",
  ],
  [
    "tx-trihal",
    "Schneider Electric",
    "TRI100012579843F00",
    "PS-PWR-034",
    "tx",
    195000,
    "محول جاف مصبوب بالراتنج شنايدر إلكتريك Trihal بقدرة 1000 كيلو فولت أمبير مع حاوية IP31",
    "Schneider Electric Trihal 1000 kVA Cast-Resin Dry-Type Transformer, IP31 Enclosure, AN/AF",
  ],
  [
    "gen-cummins",
    "Cummins",
    "C110D5",
    "PS-PWR-062",
    "gen",
    97500,
    "مولد ديزل كمنز C110D5 بقدرة 110 ك.ف.أ ثلاثي الأطوار",
    "Cummins C110D5 Diesel Generator Set 100 kVA Prime / 110 kVA Standby",
  ],
  [
    "ac-pdx",
    "Vertiv",
    "PX023",
    "PS-DC-PAC-001",
    "cool",
    0,
    "وحدة تكييف دقيق Vertiv Liebert PDX مدمجة بالتمدد المباشر 23 كيلوواط",
    "Vertiv Liebert PDX 23 kW Compact DX Precision Cooling Unit",
  ],
  [
    "ups-gxt5",
    "Vertiv",
    "GXT5-3000IRT2UXL",
    "PS-PWR-003",
    "ups",
    13349.99,
    "جهاز UPS فيرتيف ليبرت GXT5 بقدرة 3000 فولت أمبير أونلاين تحويل مزدوج، رف أو برج 2U",
    "Vertiv Liebert GXT5 3000VA/3000W 230V Online Double-Conversion Rack/Tower UPS",
  ],
  [
    "ups-smt",
    "APC",
    "SMT3000IC",
    "PS-PWR-002",
    "ups",
    8653.5,
    "جهاز UPS أيه بي سي سمارت 3000 فولت أمبير لاين إنترأكتيف برجي مع شاشة LCD وسمارت كونكت",
    "APC Smart-UPS 3000VA LCD 230V Tower with SmartConnect",
  ],
  [
    "ups-5px",
    "Eaton",
    "5PX1500IRT2UG2",
    "PS-PWR-001",
    "ups",
    4363.51,
    "جهاز UPS إيتون 5PX الجيل الثاني 1500 فولت أمبير لاين إنترأكتيف، رف أو برج 2U",
    "Eaton 5PX G2 1500VA/1500W Line-Interactive Rack/Tower UPS 2U",
  ],
  [
    "tx-iso",
    "Tripp Lite",
    "IS1000HGDV",
    "PS-PWR-032",
    "tx",
    8550,
    "محول عزل تريب لايت بقدرة 1000 واط ثنائي الجهد 115/230 فولت للاستخدام الطبي",
    "Tripp Lite 1000W Hospital-Grade Dual-Voltage 115/230V Isolation Transformer",
  ],
  [
    "gen-fg",
    "FG Wilson",
    "P22-1",
    "PS-PWR-061",
    "gen",
    49500,
    "مولد ديزل إف جي ويلسون P22-1 بقدرة 22 ك.ف.أ بمحرك بيركنز",
    "FG Wilson P22-1 Diesel Generator 20 kVA Prime / 22 kVA Standby, Perkins Engine",
  ],
  [
    "gen-honda",
    "Honda",
    "EU22i",
    "PS-PWR-059",
    "gen",
    8248.5,
    "مولد كهرباء هوندا EU22i إنفرتر يعمل بالبنزين 2.2 ك.ف.أ صامت",
    "Honda EU22i Inverter Petrol Generator 2.2 kVA, Super-Quiet",
  ],
  [
    "sw-9500",
    "Cisco",
    "C9500-24Y4C-A",
    "PS-IT-02-012",
    "net",
    116437.5,
    "سويتش نواة سيسكو Catalyst 9500 بـ 24 منفذ 25G SFP28 و4 منافذ 100G",
    "Cisco Catalyst 9500 Core Switch, 24x 25G SFP28 + 4x 100G, Network Advantage",
  ],
  [
    "sw-9200",
    "Cisco",
    "C9200L-24P-4G-E",
    "PS-IT-02-009",
    "net",
    11126.25,
    "سويتش سيسكو Catalyst 9200L بـ 24 منفذ PoE+ و4 منافذ رفع 1G",
    "Cisco Catalyst 9200L 24-Port PoE+ Switch, 4x 1G Uplinks, Network Essentials",
  ],
  [
    "sw-huawei",
    "Huawei",
    "S5735S-L24P4X-A",
    "PS-IT-02-007",
    "net",
    3967.5,
    "سويتش وصول هواوي S5735S بـ 24 منفذ جيجابت PoE+ و4 منافذ 10G SFP+",
    "Huawei S5735S-L24P4X-A Access Switch, 24x GE PoE+, 4x 10G SFP+",
  ],
  [
    "sw-aruba",
    "HPE Aruba Networking",
    "JL678A",
    "PS-IT-02-008",
    "net",
    7158.75,
    "سويتش أروبا CX 6100 بـ 24 منفذ جيجابت و4 منافذ SFP+",
    "HPE Aruba Networking CX 6100 24G 4SFP+ Switch",
  ],
  [
    "cam-hik",
    "Hikvision",
    "DS-2CD2T47G2-L",
    "PS-CCT-001",
    "cctv",
    947.03,
    "كاميرا هيكفيجن أسطوانية IP بتقنية ColorVu بدقة 4 ميجابكسل",
    "Hikvision DS-2CD2T47G2-L 4MP ColorVu Fixed Bullet IP Camera",
  ],
  [
    "nvr-hik",
    "Hikvision",
    "DS-7616NI-K2/16P",
    "PS-CCT-004",
    "cctv",
    2009.63,
    "مسجل فيديو شبكي هيكفيجن بـ 16 قناة ودقة 4K و16 منفذ PoE",
    "Hikvision DS-7616NI-K2/16P 16-Channel 4K NVR with 16 PoE Ports",
  ],
  [
    "hdd-skyhawk",
    "Seagate",
    "ST8000VX010",
    "PS-CCT-006",
    "cctv",
    1378.28,
    "قرص صلب سيجيت SkyHawk سعة 8 تيرابايت مخصص للمراقبة",
    "Seagate SkyHawk 8TB Surveillance Hard Drive ST8000VX010",
  ],
  [
    "ac-uniflair",
    "Schneider Electric",
    "LDAV3",
    "PS-DC-PAC-003",
    "cool",
    0,
    "وحدة تكييف دقيق Schneider Electric Uniflair مبردة بالهواء، تدفق سفلي، 20 إلى 50 كيلوواط",
    "Schneider Electric Uniflair Air-Cooled DX Precision Cooling Unit, Downflow, 20–50 kW",
  ],
  [
    "ac-datamate",
    "Vertiv",
    "DME027E",
    "PS-DC-PAC-005",
    "cool",
    0,
    "نظام تكييف دقيق منفصل Vertiv Liebert DataMate بقدرة 6.65 كيلوواط",
    "Vertiv Liebert DataMate 6.65 kW Split Precision Cooling System",
  ],
].map(([id, b, c, sku, k, p, ar, en]) => ({ id, b, c, sku, k, p, ar, en }));
const by = (id) => P.find((p) => p.id === id);
// The quote request can also hold a product line from the company profile, saved as "area:item"
const item = (id) => by(id) || line(id);
const C = {
  ups: ["أنظمة UPS", "UPS systems"],
  tx: ["المحولات", "Transformers"],
  gen: ["المولدات", "Generators"],
  net: ["محولات الشبكة", "Network switches"],
  cctv: ["المراقبة", "Surveillance"],
  cool: ["التكييف الدقيق", "Precision cooling"],
};

// ---------- State
const S = { lang: "ar", v: 25, theme: "dark", fav: [], q: {}, c: {}, o: null, ck: "" };
try {
  const s = JSON.parse(localStorage.getItem("ps-shop") || "{}");
  for (const k of ["lang", "theme", "fav", "q", "c", "o", "ck"]) if (s[k] && (k !== "theme" || s.v === 25)) S[k] = s[k];
} catch {}
S.lang = document.documentElement.lang; // the language of the open file
const save = () => {
  try {
    localStorage.setItem("ps-shop", JSON.stringify(S));
  } catch {}
};
let F = { cat: [], brand: [], max: 200000, sort: "", rows: false, q: "" },
  tab = { r1: "ups", r2: "net" },
  info = 0,
  qty = 1;
const $ = (s, r = document) => r.querySelector(s);
const t = (ar, en) => (S.lang === "ar" ? ar : en),
  esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const cn = (k) => t(...C[k]),
  raw = (p) => t(p.ar, p.en),
  // Keep codes such as PoE+ and P22-1 whole and left to right inside Arabic
  nm = (p) =>
    t(
      p.ar.replace(/[A-Za-z0-9]+(?:[-\/.+][A-Za-z0-9]*)+/g, (m) => `<bdi dir="ltr" class="nb">${m}</bdi>`),
      p.en,
    );
const num = (n) => `<span class="ps-num">${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>`;
const money = (n) => t(`${num(n)} ر.س`, `SAR ${num(n)}`);
const count = (n) =>
  t(n === 0 ? "لا منتجات" : n === 1 ? "منتج واحد" : n === 2 ? "منتجان" : n < 11 ? `${n} منتجات` : `${n} منتجاً`, `${n} product${n === 1 ? "" : "s"}`);
const I = {
  phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A15 15 0 0 1 4 5a1 1 0 0 1 1-1z"/>',
  mail: '<path d="M3 6h18v12H3zM3 7l9 6 9-6"/>',
  pin: '<path d="M12 21s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/>',
  heart: '<path d="M12 20S4 15 4 9a4 4 0 0 1 8-1.5A4 4 0 0 1 20 9c0 6-8 11-8 11z"/>',
  quote: '<path d="M6 3h9l4 4v14H6zM9 12h7M9 16h5"/>',
  eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  copy: '<path d="M9 9h11v11H9zM5 15H4V4h11v1"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  next: '<path d="m9 6 6 6-6 6"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  play: '<path d="M8 5v14l11-7z"/>',
  pause: '<path d="M9 5v14M15 5v14"/>',
  prev: '<path d="m15 6-6 6 6 6"/>',
  check: '<path d="m5 12 5 5 9-10"/>',
  clock: '<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>',
  moon: '<path d="M20 14A8 8 0 0 1 10 4a8 8 0 1 0 10 10z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
  grid: '<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z"/>',
  list: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  filter: '<path d="M4 6h16M7 12h10M10 18h4"/>',
  x: '<path d="m6 6 12 12M18 6 6 18"/>',
  home: '<path d="M4 11l8-7 8 7v9h-6v-6h-4v6H4z"/>',
  search: '<circle cx="11" cy="11" r="6"/><path d="m16 16 5 5"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-5 4-7 8-7s8 2 8 7"/>',
  cart: '<path d="M3 4h3l2.5 11H18l2.5-8H7"/><circle cx="9.5" cy="19.5" r="1.5"/><circle cx="16.5" cy="19.5" r="1.5"/>',
  shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',
  build: '<path d="M4 21V8l8-5 8 5v13M9 21v-6h6v6M8 10h2M14 10h2"/>',
  badge: '<circle cx="12" cy="9" r="6"/><path d="m8.5 14-1.5 7 5-3 5 3-1.5-7"/>',
  truck: '<path d="M2 6h12v11H2zM14 10h4l4 4v3h-8z"/><circle cx="6.5" cy="18" r="2"/><circle cx="17.5" cy="18" r="2"/>',
  card: '<path d="M3 6h18v12H3zM3 10h18M7 15h4"/>',
  bank: '<path d="M3 10l9-6 9 6zM5 10v8M10 10v8M14 10v8M19 10v8M3 20h18"/>',
  bolt: '<path d="M13 2 5 14h6l-1 8 8-12h-6z"/>',
  warn: '<path d="M12 4 2.5 20h19zM12 10v5M12 17.5v.5"/>',
  up: '<path d="M12 16V4M7 9l5-5 5 5M4 20h16"/>',
};
const i = (n, d = "") => `<svg class="ps-icon ${d}" viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;
const img = (p, a = "") => `<img src="assets/products/${p}.webp" alt="${a}">`;
const price = (p, s) =>
  p.p
    ? `<div class="ps-price">${money(p.p)}${s ? ` <small>${t("شامل الضريبة", "incl. VAT")}</small>` : ""}</div>`
    : `<div class="ps-price">${t("السعر عند الطلب", "Price on request")}</div>`;

// ---------- Pieces
const card = (p) =>
  `<article class="ps-product"><div class="ps-product__body"><span class="ps-product__brand">${p.b}</span><h3><a href="#/p/${p.id}">${nm(p)}</a></h3>${price(p, 1)}</div><div class="ps-product__media">${img(p.id)}</div><div class="ps-product__buy">${p.p ? `<button class="ps-btn ps-btn--primary" data-cart="${p.id}">${t("أضف للسلة", "Add to cart")}</button><button class="ps-btn ps-btn--icon" data-add="${p.id}" aria-label="${t("أضف لطلب العرض", "Add to quote")}" title="${t("أضف لطلب العرض", "Add to quote")}">${i("quote")}</button>` : `<button class="ps-btn ps-btn--secondary" data-add="${p.id}">${t("أضف لطلب العرض", "Add to quote")}</button>`}<button class="ps-btn ps-btn--icon" data-fav="${p.id}" aria-pressed="${S.fav.includes(p.id)}" aria-label="${t("المفضلة", "Favourite")}" title="${t("المفضلة", "Favourite")}">${i("heart")}</button></div></article>`;
const mini = (p) =>
  `<a class="mini" href="#/p/${p.id}"><span>${img(p.id)}</span><span><small>${p.b}</small><strong>${nm(p)}</strong><b>${p.p ? money(p.p) : t("السعر عند الطلب", "Price on request")}</b></span></a>`;
const tabs = (id, ks) =>
  `<div class="tabs" role="group" aria-label="${t("الفئة", "Category")}">${ks.map((k) => `<button data-tab="${id}:${k}" aria-pressed="${tab[id] === k}">${cn(k)}</button>`).join("")}</div>`;
const railItems = (id) => {
  const a = P.filter((p) => p.k === tab[id]),
    more = P.filter((p) => p.k !== tab[id] && (id === "r1" ? ["ups", "tx", "gen"] : ["net", "cctv", "cool"]).includes(p.k));
  return [...a, ...more].slice(0, 8).map(card).join("");
};
const arws = (id) => ctl(id);
const row = (id, h, ks) =>
  `<section class="sect"><div class="wrap"><div class="sect__h"><h2>${h}</h2>${arws(id)}</div>${tabs(id, ks)}<div class="rail" id="${id}" data-crs tabindex="-1">${railItems(id)}</div></div></section>`;
// Tall cards on the shop front: name and purpose on top, large photo below
const TALL = [
  ["tx-trihal", "Schneider Electric Trihal"],
  ["ups-9px", "Eaton 9PX"],
  ["gen-cummins", "Cummins C110D5"],
  ["ac-pdx", "Vertiv Liebert PDX"],
  ["gen-honda", "Honda EU22i"],
  ["sw-huawei", "Huawei S5735S"],
  ["cam-hik", "Hikvision ColorVu"],
];
const tall = ([id, n]) => {
  const p = by(id);
  return `<article class="tall"><div><span>${cn(p.k)}</span><h3><a href="#/p/${id}"><bdi>${n}</bdi></a></h3><p>${nm(p)}</p></div>${img(id === "ups-9px" ? "ups-9px-l" : id)}</article>`;
};
function shopHome() {
  return `${top2("shop", `<a class="ps-btn ps-btn--primary ps-btn--lg" href="#/store">${t("تصفح المنتجات", "Browse products")}</a><button class="ps-btn ps-btn--secondary ps-btn--lg" data-open>${t("طلب عرض السعر", "Your quote request")}</button>`)}
<section class="sect sect--1"><div class="wrap"><div class="sect__h"><h2>${t("مختارات من المتجر", "Picked from the shop")}</h2>${arws("r0")}</div><div class="talls" id="r0" data-crs tabindex="-1">${TALL.map(tall).join("")}</div></div></section>
${row("r1", t("معدات الطاقة", "Power equipment"), ["ups", "tx", "gen"])}
<div class="wrap">${tile("boq", t("عندك جدول كميات؟", "Have a bill of quantities?"), t("ارفعه كاملاً بصيغة Excel أو CSV، ونرد عليك بعرض سعر واحد لكل البنود.", "Upload the whole file as Excel or CSV and get one quote for every item."), `<button class="ps-btn ps-btn--pale ps-btn--lg" data-say="${t("رفع الملفات يعمل بعد ربط الموقع", "File upload will work once the site is connected")}">${i("up")}${t("ارفع جدول الكميات", "Upload your BOQ")}</button><button class="ps-btn ps-btn--clear ps-btn--lg" data-open>${t("طلب عرض السعر", "Your quote request")}</button>`, "boq")}</div>
${row("r2", t("الشبكات والمراقبة والتبريد", "Networks, surveillance and cooling"), ["net", "cctv", "cool"])}
<section class="wrap brw"><h2 class="h2">${t("علامات نوفرها", "Brands we carry")}</h2><p class="ps-muted">${t("467 منتجاً من 157 علامة في المتجر الحالي.", "467 products from 157 brands on the current shop.")}</p><div class="brands">${[
    ["APC", 39],
    ["Cisco", 19],
    ["Hikvision", 14],
    ["Vertiv", 14],
    ["Schneider Electric", 11],
    ["Eaton", 9],
  ]
    .map(([b, n]) => `<a href="#/brand/${encodeURIComponent(b)}"><b>${b}</b><span class="ps-muted">${count(n)}</span></a>`)
    .join("")}</div></section>`;
}

function results() {
  let r = P.filter(
    (p) => (!F.cat.length || F.cat.includes(p.k)) && (!F.brand.length || F.brand.includes(p.b)) && p.p <= F.max && (!F.fav || S.fav.includes(p.id)),
  );
  if (F.q) {
    const w = F.q.toLowerCase().split(/\s+/);
    r = r.filter((p) => {
      const h = [p.ar, p.en, p.b, p.c, p.sku, ...C[p.k]].join(" ").toLowerCase();
      return w.every((x) => h.includes(x));
    });
  }
  if (F.sort) r = r.slice().sort((a, b) => !a.p - !b.p || (F.sort === "up" ? a.p - b.p : b.p - a.p));
  return r;
}
const title = () =>
  F.fav
    ? t("المفضلة", "Favourites")
    : F.q
      ? t(`نتائج «${esc(F.q)}»`, `Results for “${esc(F.q)}”`)
      : F.cat.length === 1
        ? cn(F.cat[0])
        : F.brand.length === 1
          ? F.brand[0]
          : t("كل المنتجات", "All products");
// The chosen filters in the address. A single category keeps its own short address
const shopUrl = () => {
  const [a, b = ""] = parts(),
    one = a === "store" && F.cat.length === 1;
  if (!LIST.includes(a)) return;
  toUrl(a === "store" ? "store" + (one ? "/" + F.cat[0] : "") : a + (b ? "/" + encodeURIComponent(b) : ""), {
    cat: one ? "" : F.cat.join(","),
    brand: a === "brand" && F.brand.length === 1 && F.brand[0] === b ? "" : F.brand.join(","),
    max: F.max < 200000 ? F.max : "",
    sort: F.sort,
  });
};
function fill() {
  shopUrl();
  const r = results();
  $("#ttl").innerHTML = title();
  $("#cnt").textContent = count(r.length);
  const g = $("#grid");
  g.className = "grid" + (F.rows ? " rows" : "");
  g.innerHTML = r.length
    ? lazy(r.map(card).join(""))
    : `<div class="ps-empty" style="grid-column:1/-1"><svg viewBox="0 0 120 80" aria-hidden="true"><path d="M4 52h36M80 52h36M40 52l34-24"/><circle cx="40" cy="52" r="3"/><circle cx="80" cy="52" r="3"/></svg><b>${F.fav ? t("لم تضف منتجاً إلى المفضلة بعد", "You have no favourites yet") : t("لا يوجد منتج بهذه الشروط", "Nothing matches these filters")}</b><span class="ps-muted">${F.fav ? t("اضغط على القلب في أي منتج لتجده هنا.", "Tap the heart on any product to keep it here.") : t("أرسل لنا رقم القطعة وسنسعّرها لك، أو امسح الفلاتر.", "Send us the part number and we will price it, or clear the filters.")}</span><button class="ps-btn ps-btn--primary" data-go="#/store">${t("اعرض كل المنتجات", "Show all products")}</button></div>`;
}
const chk = (g, v, l, n) =>
  `<label class="ps-check"><input type="checkbox" data-f="${g}" value="${esc(v)}"${F[g].includes(v) ? " checked" : ""}><span>${l}</span><span class="ps-muted ps-num">${n}</span></label>`;
const crumb = (a) =>
  `<div class="crumb"><nav class="wrap ps-crumbs" aria-label="${t("المسار", "Breadcrumb")}"><ol><li><a href="#/">${t("الرئيسية", "Home")}</a></li><li><a href="#/shop">${t("المتجر", "Shop")}</a></li>${a.replace(/(aria-current="page">)(.*?)<\/li>/s, "$1<b>$2</b></li>")}</ol></nav></div>`;
function store() {
  return (
    crumb(`<li aria-current="page">${title()}</li>`) +
    `<div class="wrap list"><aside class="side" id="side"><section><h2>${t("الأقسام", "Categories")}</h2>${Object.keys(C)
      .map((k) => chk("cat", k, cn(k), P.filter((p) => p.k === k).length))
      .join(
        "",
      )}</section><section><h2><label for="mx">${t("أعلى سعر", "Maximum price")}</label></h2><input id="mx" type="range" min="1000" max="200000" step="1000" value="${F.max}"><div id="mxv">${money(F.max)}</div></section><section><h2>${t("العلامات", "Brands")}</h2>${[
      ...new Set(P.map((p) => p.b)),
    ]
      .sort()
      .map((b) => chk("brand", b, b, P.filter((p) => p.b === b).length))
      .join("")}</section></aside>
<div><div class="toolbar"><h1 id="ttl"></h1><span class="ps-muted" id="cnt" role="status"></span><button class="ps-btn ps-btn--secondary fbtn" data-side aria-expanded="false">${i("filter")}${t("الفلاتر", "Filters")}</button><select class="ps-select" id="srt" aria-label="${t("الترتيب", "Sort")}"><option value="">${t("الأكثر صلة", "Most relevant")}</option><option value="up">${t("السعر: من الأقل", "Price: low to high")}</option><option value="down">${t("السعر: من الأعلى", "Price: high to low")}</option></select><button class="sq vw" data-view="0" aria-pressed="${!F.rows}" aria-label="${t("عرض شبكي", "Grid view")}">${i("grid")}</button><button class="sq vw" data-view="1" aria-pressed="${F.rows}" aria-label="${t("عرض كقائمة", "List view")}">${i("list")}</button></div><div class="grid" id="grid"></div></div></div>`
  );
}

const SPEC = (p) =>
  p.id === "ups-9px"
    ? [
        [t("القدرة", "Capacity"), "6 kVA / 6 kW (PF 1.0)"],
        [t("التقنية", "Topology"), t("أونلاين بتحويل مزدوج", "Online double-conversion")],
        [t("الجهد", "Voltage"), "230 V"],
        [t("المخارج", "Outlets"), "6x C13 + 4x C19"],
        [t("التركيب", "Mounting"), t("رف أو برج، 3U", "Rack or tower, 3U")],
        [t("الشاشة", "Display"), t("LCD رسومية", "Graphical LCD")],
        [t("كرت الشبكة", "Network card"), t("مرفق", "Included")],
      ]
    : [
        [t("العلامة", "Brand"), p.b],
        [t("رقم القطعة", "Part number"), p.c],
        [t("القسم", "Category"), cn(p.k)],
      ];
const infoBody = (p) =>
  info === 0
    ? `<table>${SPEC(p)
        .map(([a, b]) => `<tr><th scope="row">${a}</th><td><bdi>${b}</bdi></td></tr>`)
        .join(
          "",
        )}</table>${p.id === "ups-9px" ? "" : `<p class="ps-muted" style="margin-block-start:16px">${t("المواصفات الكاملة غير مسجلة في المتجر الحالي بعد.", "Full specifications are not on the current shop yet.")}</p>`}`
    : info === 1
      ? `<p>${t("لا توجد مستندات لهذا المنتج في المتجر الحالي. اطلبها مع عرض السعر.", "There are no documents for this product on the current shop. Ask for them with your quote.")}</p>`
      : `<p>${p.id === "ups-9px" ? t("ضمان 12 شهراً.", "12-month warranty.") : t("نوضح مدة الضمان في عرض السعر.", "The quote states the warranty period.")}</p>`;
function product(p) {
  const rel = [...P.filter((x) => x.k === p.k && x !== p), ...P.filter((x) => x.k !== p.k)].slice(0, 4);
  return (
    crumb(`<li><a href="#/store/${p.k}">${cn(p.k)}</a></li><li aria-current="page"><span class="ps-code">${p.c}</span></li>`) +
    `<div class="wrap pd"><div class="pd__img">${img(p.id === "ups-9px" ? "ups-9px-l" : p.id, esc(raw(p)))}</div><div><a href="#/brand/${encodeURIComponent(p.b)}">${p.b}</a><h1>${nm(p)}</h1>${price(p, 1)}${p.p ? `<div class="ps-muted">${money(p.p / 1.15)} ${t("قبل الضريبة", "excl. VAT")}</div>` : ""}<dl><dt>${t("رقم القطعة", "Part number")}</dt><dd><span class="ps-code">${p.c}</span></dd><dt>${t("رقم الصنف", "SKU")}</dt><dd><span class="ps-code">${p.sku}</span></dd><dt>${t("التوفر", "Availability")}</dt><dd><span class="ps-status">${p.p ? t("نؤكده بعد الطلب", "Confirmed after you order") : t("بعرض سعر", "By quote")}</span></dd></dl><div class="buy"><div class="ps-stepper" role="group" aria-label="${t("الكمية", "Quantity")}"><button data-qty="-1" aria-label="${t("أنقص", "Decrease")}">−</button><output id="qty">${qty}</output><button data-qty="1" aria-label="${t("زد", "Increase")}">+</button></div>${p.p ? `<button class="ps-btn ps-btn--primary ps-btn--lg" data-cart="${p.id}" data-main>${i("cart")}${t("أضف للسلة", "Add to cart")}</button><button class="ps-btn ps-btn--secondary ps-btn--lg" data-add="${p.id}" data-main>${i("quote")}${t("اطلب عرض سعر", "Get a quote")}</button>` : `<button class="ps-btn ps-btn--primary ps-btn--lg" data-add="${p.id}" data-main>${i("quote")}${t("أضف لطلب العرض", "Add to quote")}</button>`}</div><button class="ps-btn ps-btn--quiet" data-fav="${p.id}" aria-pressed="${S.fav.includes(p.id)}">${i("heart")}${t("المفضلة", "Favourite")}</button><button class="ps-btn ps-btn--quiet" data-copy="${p.c}">${i("copy")}${t("انسخ رقم القطعة", "Copy part number")}</button></div></div>
<div class="wrap info"><div class="tabs" role="tablist">${[t("المواصفات", "Specifications"), t("المستندات", "Documents"), t("الضمان", "Warranty")].map((x, k) => `<button role="tab" id="it${k}" aria-controls="ib" data-info="${k}" aria-selected="${info === k}" tabindex="${info === k ? 0 : -1}">${x}</button>`).join("")}</div><div class="info__b" id="ib" role="tabpanel" aria-labelledby="it${info}">${infoBody(p)}</div></div>
<section class="sect"><div class="wrap"><div class="sect__h"><h2>${t("منتجات قريبة", "Related products")}</h2>${ctl("rel")}</div><div class="rail" id="rel" data-crs>${rel.map(card).join("")}</div></div></section>`
  );
}

const qn = () => Object.keys(S.q).length,
  cn2 = () => Object.values(S.c).reduce((a, b) => a + b, 0),
  sum = () => Object.entries(S.c).reduce((a, [k, n]) => a + (by(k)?.p || 0) * n, 0);
function drawer() {
  const l = Object.entries(S.q).filter(([k]) => item(k));
  $("#dq").innerHTML =
    `<div class="drawer-in"><div class="ps-dialog__body"><div class="dh"><h2 id="dqh">${t("طلب عرض السعر", "Your quote request")}</h2><button class="ps-btn ps-btn--icon" data-close aria-label="${t("أغلق", "Close")}">${i("x")}</button></div>${
      l.length
        ? `<div>${l
            .map(([k, n]) => {
              const p = item(k);
              return `<div class="line"><span>${p.line ? i("bolt") : img(k)}</span><div><strong>${nm(p)}</strong>${p.line ? `<span class="ps-muted">${p.area}</span>` : `<span class="ps-code ps-muted">${p.c}</span>`}<div class="row"><div class="ps-stepper" role="group" aria-label="${t("الكمية", "Quantity")}"><button data-line="${k}:-1" aria-label="${t("أنقص", "Decrease")}">−</button><output>${n}</output><button data-line="${k}:1" aria-label="${t("زد", "Increase")}">+</button></div><button class="ps-btn ps-btn--quiet" data-line="${k}:0">${t("احذف", "Remove")}</button></div></div></div>`;
            })
            .join("")}</div>`
        : `<div class="ps-empty"><b>${t("الطلب فارغ", "Nothing here yet")}</b><span class="ps-muted">${t("أضف المنتجات التي تحتاجها، وسنسعّرها معاً.", "Add the products you need and we will price them together.")}</span></div>`
    }</div><div class="ps-dialog__actions dq__a">${l.length ? `<dl><dt>${t("البنود المسعّرة، شامل الضريبة", "Priced items, VAT included")}</dt><dd>${money(qsum(l))}</dd>${qopen(l) ? `<dt>${t("بنود نسعّرها لك", "Items we will price")}</dt><dd>${qopen(l)}</dd>` : ""}</dl><button class="ps-btn ps-btn--primary ps-btn--lg ps-btn--block" data-close data-go="#/quote">${t("أكمل طلب العرض", "Continue your quote request")}</button>` : `<button class="ps-btn ps-btn--primary ps-btn--block" data-close data-go="#/store">${t("تصفح المنتجات", "Browse products")}</button>`}</div></div>`;
}
function badges() {
  document.querySelectorAll("[data-n]").forEach((b) => {
    const n = { q: qn, c: cn2, f: () => S.fav.length }[b.dataset.n]();
    b.textContent = n;
    b.hidden = !n;
  });
  document.querySelectorAll("[data-sum]").forEach((b) => (b.innerHTML = sum() ? money(sum()) : t("السلة", "Cart")));
}

// ============================== Moving lines behind the tops ==============================
// The moving ground of the inner tops: three-phase current drawn as lines, no pictures and no models.
// They keep to the free band below the words.
// Each phase is a ribbon of fine lines, a third of a cycle apart. Every slide has its own form, and the lines flow from one form to the next.
// Colours come from --w1, --w2, --w3 in top.css, so they follow the light and the dark mode
const WV = {
  phase: { a: 1, f: 1.5, s: 1, q: 0, e: 0, o: 0.5 }, // three phases, a third of a cycle apart
  one: { a: 0.62, f: 1.1, s: 0.1, q: 0, e: 0, o: 1 }, // the three run together as one
  data: { a: 0.6, f: 2.6, s: 0.8, q: 0.94, e: 0, o: 0.22 }, // square signal of low-current systems
  surge: { a: 1.25, f: 3.1, s: 1, q: 0, e: 1, o: 0.5 }, // load gathered in the middle
  calm: { a: 0.42, f: 0.8, s: 1.35, q: 0, e: 0, o: 1.5 },
}; // long quiet waves
const wave = (() => {
  let raf = 0,
    io,
    T = 0,
    last = 0,
    cur = null,
    to = null,
    cv,
    g,
    col,
    W = 0,
    H = 0,
    top = 0,
    low = 0,
    seen = true;
  const N = 13,
    TAU = Math.PI * 2,
    still = () => matchMedia("(prefers-reduced-motion:reduce)").matches;
  const size = () => {
    const r = cv.getBoundingClientRect(),
      q = (s) => cv.parentNode.querySelector(s).getBoundingClientRect(),
      d = Math.min(devicePixelRatio || 1, 1.5);
    W = r.width;
    H = r.height;
    top = q(".tp__n0").top - r.top;
    low = q(".tp__n1").top - r.top;
    cv.width = W * d;
    cv.height = H * d;
    g.setTransform(d, 0, 0, d, 0, 0);
  };
  const draw = () => {
    g.clearRect(0, 0, W, H);
    const narrow = W < 720,
      mid = (top + low) / 2,
      amp = Math.min(H * (narrow ? 0.1 : 0.15) * cur.a, ((low - top) * 0.4) / (1 + 0.15 * cur.e)),
      f = cur.f * (narrow ? 0.55 : 1),
      step = narrow ? 6 : 9,
      rtl = document.documentElement.dir === "rtl" ? -1 : 1;
    for (let p = 2; p >= 0; p--) {
      g.strokeStyle = col[p];
      for (let n = 0; n < N; n++) {
        const k = n / (N - 1);
        g.globalAlpha = n === 0 ? 1 : 0.5 * (1 - k) + 0.07;
        g.lineWidth = n === 0 ? 2 : 1;
        g.beginPath();
        for (let x = -step; x <= W + step; x += step) {
          const u = x / W,
            b = Math.sin(u * f * TAU - rtl * T * 0.55 + (p * cur.s * TAU) / 3 + k * cur.o),
            sq = Math.tanh(b * 7),
            v = b + (sq - b) * cur.q,
            c = (u - 0.5) * 3.1,
            env = 1 + (Math.exp(-c * c) * 1.15 - 1) * cur.e,
            sway = Math.sin(u * TAU * 0.5 + T * 0.18 + p) * 0.16;
          const y = mid - (v * (1 - k * 0.62) + sway + k * 0.16) * amp * env;
          x < 0 ? g.moveTo(x, y) : g.lineTo(x, y);
        }
        g.stroke();
      }
    }
    g.globalAlpha = 1;
  };
  const loop = (n) => {
    raf = 0;
    if (!cv?.isConnected) return;
    const d = Math.min(0.05, (n - last) / 1000 || 0);
    last = n;
    T += d;
    const e = 1 - Math.exp(-d * 2.4);
    for (const k in to) cur[k] += (to[k] - cur[k]) * e;
    draw();
    if (seen && !still()) raf = requestAnimationFrame(loop);
  };
  const run = () => {
    if (!raf && cv?.isConnected) {
      last = performance.now();
      raf = requestAnimationFrame(loop);
    }
  };
  const ro = new ResizeObserver(() => {
    if (cv?.isConnected) {
      size();
      draw();
    }
  });
  return {
    to(k) {
      to = WV[k] || WV.phase;
      if (!cur || still()) cur = { ...to };
      if (cv?.isConnected && still()) draw();
    },
    mount(c, k) {
      cancelAnimationFrame(raf);
      raf = 0;
      io?.disconnect();
      cv = c;
      if (!c) return;
      g = c.getContext("2d");
      const s = getComputedStyle(c);
      col = ["--w1", "--w2", "--w3"].map((x) => {
        g.strokeStyle = s.getPropertyValue(x).trim();
        return g.strokeStyle;
      });
      this.to(k);
      size();
      draw();
      seen = true;
      io = new IntersectionObserver(([x]) => {
        seen = x.isIntersecting;
        if (seen && !still()) run();
      });
      io.observe(c);
      ro.disconnect();
      ro.observe(c);
    },
  };
})();

// ============================== Company pages: words and data ==============================
// Company pages: home, services, projects, products, contact.
// Text and figures come from the 2026 company profile. Photos come from powersourcesa.com.

// ---------- Data
const V = { spec: ["حسب المواصفات واعتماد الاستشاري", "Per specification and consultant approval"], proj: ["يُختار حسب المشروع", "Selected per project"] };
// [Arabic, English, Arabic note, English note, brand or V key]
const AREAS = [
  {
    ar: "الطاقة والكهرباء",
    en: "Power & Electrical",
    dar: "مسار الكهرباء كاملاً، من مفاتيح الجهد المتوسط إلى آخر دائرة في المبنى.",
    den: "The full electrical path, from medium-voltage switching to the final circuit.",
    brands: "Ormazabal, Bahra Cables, Raychem, AVE, Polight",
    shop: ["ups", "tx", "gen"],
    items: [
      [
        "لوحات الجهد المتوسط ووحدات RMU",
        "MV switchgear & RMUs",
        "وحدات حلقية لشبكات التوزيع الثانوية",
        "Ring main units for secondary distribution networks",
        "Ormazabal",
      ],
      [
        "لوحات الجهد المنخفض والتوزيع الرئيسية",
        "LV switchgear & MDBs",
        "لوحات التوزيع الرئيسية ومفاتيح الجهد المنخفض",
        "Main distribution switchboards and LV switchgear",
        "spec",
      ],
      ["لوحات التوزيع الفرعية والنهائية", "Sub-main & final DBs", "لوحات SMDB ولوحات التوزيع النهائية", "SMDBs and final distribution boards", "spec"],
      [
        "كابلات القوى والتحكم",
        "Power & control cables",
        "كابلات قوى للجهد المنخفض والمتوسط وكابلات تحكم",
        "LV/MV power cables and control cables",
        "Bahra Cables",
      ],
      ["الوصلات والنهايات", "Joints & terminations", "وصلات ونهايات كابلات الجهد المتوسط والمنخفض", "MV/LV cable joints and terminations", "Raychem"],
      [
        "الأفياش والمفاتيح ومواد التأسيس",
        "Wiring devices & first-fix",
        "مفاتيح ومقابس وتحكم KNX ومواد التأسيس",
        "Switches, sockets, KNX controls and first-fix materials",
        "AVE",
      ],
      [
        "الإنارة والتحكم DALI",
        "Lighting & DALI control",
        "وحدات إنارة وتحكم DALI قابل للعنونة",
        "Lighting fixtures and addressable DALI control",
        "Polight, AVE",
      ],
      ["القياس والمراقبة", "Metering & monitoring", "قياس الطاقة والمرافق ومراقبة SCADA", "Utility and energy metering, SCADA monitoring", "proj"],
    ],
  },
  {
    ar: "السلامة والأمن",
    en: "Life Safety & Security",
    dar: "أنظمة كشف وإنذار وحماية مصممة وفق الكود ومواصفات الاستشاري.",
    den: "Detection, alarm and protection systems engineered to code and to the consultant’s specification.",
    brands: "Honeywell (Morley-IAS, Farenhyt, Fire-Lite), Norden, Hanwha Vision, Hikvision, Tyco",
    shop: ["cctv"],
    items: [
      ["إنذار الحريق والإخلاء الصوتي", "Fire alarm & voice evacuation"],
      ["إنذار الاقتحام", "Intrusion alarm"],
      ["المراقبة بالكاميرات", "CCTV & video surveillance"],
      ["التحكم في الدخول", "Access control"],
      ["البوابات الدوارة والتحكم في المداخل", "Turnstiles & entrance control"],
    ],
  },
  {
    ar: "الشبكات والاتصالات",
    en: "ICT & Communications",
    dar: "العمود الرقمي للمنشأة: تمديدات مهيكلة وشبكات واتصالات موحدة.",
    den: "The digital backbone of a facility: structured cabling, active networks and unified communications.",
    brands: "Cisco, Huawei, HPE Aruba, Alcatel-Lucent Enterprise, Avaya, Corning, Belden, IKUSI",
    shop: ["net"],
    items: [
      ["شبكات البيانات والتمديدات المهيكلة", "Data networking & structured cabling"],
      ["الأمن السيبراني", "Cyber security"],
      ["الخدمات السحابية", "Cloud services"],
      ["الهاتف عبر الشبكة", "IP telephony"],
      ["الاتصال الداخلي", "Intercom"],
      ["التلفزيون المركزي وIPTV", "SMATV/MATV & IPTV"],
    ],
  },
  {
    ar: "المباني الذكية",
    en: "Building Intelligence",
    dar: "مراقبة وتشغيل مركزي للتكييف والإنارة والأمن والطاقة من مكان واحد.",
    den: "Central monitoring and automation of HVAC, lighting, security and energy from one place.",
    brands: "Honeywell, KMC Controls, AVE (KNX), Sapling",
    shop: [],
    items: [
      ["إدارة المباني BMS", "Building management (BMS)"],
      ["KNX وأتمتة المنازل", "KNX & home automation"],
      ["إدارة غرف الضيوف", "Guest room management"],
      ["الساعة المركزية", "Master clock"],
      ["SCADA والقياس", "SCADA & metering"],
    ],
  },
  {
    ar: "الصوتيات والمرئيات",
    en: "Audio-Visual & Displays",
    dar: "صوت وشاشات وتنظيم للزوار، من إعلانات الطوارئ إلى إرشاد المراجعين.",
    den: "Sound, display and visitor-flow systems, from emergency announcements to hospital wayfinding.",
    brands: "Honeywell (Variodyn, X-618), Tutondo, IKUSI",
    shop: [],
    items: [
      ["النداء العام", "Public address"],
      ["أنظمة الصوت", "Sound systems"],
      ["شاشات LED والشاشات الذكية", "LED & smart displays"],
      ["اللوحات الإرشادية", "Wayfinding"],
      ["إدارة الطوابير", "Queue management"],
      ["حجز القاعات", "Room booking"],
    ],
  },
  {
    ar: "الرعاية الصحية والمرافق",
    en: "Healthcare & Facility Systems",
    dar: "أنظمة متخصصة تدعم رعاية المرضى وتشغيل المنشآت اليومي.",
    den: "Specialised systems that support patient care and the day-to-day running of complex facilities.",
    brands: "proj",
    shop: [],
    items: [
      ["استدعاء التمريض", "Nurse call"],
      ["إدارة المواقف", "Parking management"],
      ["قياس المرافق", "Utility metering"],
    ],
  },
];
const br = (b) => (V[b] ? t(...V[b]) : b);
const line = (id) => {
  const [a, n] = String(id).split(":"),
    A = AREAS[a],
    x = A?.items[n];
  return x && { id, line: true, ar: x[0], en: x[1], area: t(A.ar, A.en) };
};

const SECT = {
  gov: ["جهات حكومية", "Government"],
  health: ["الصحة", "Healthcare"],
  edu: ["التعليم", "Education"],
  com: ["تجاري ومالي", "Commercial & finance"],
  trans: ["النقل", "Transport"],
  ind: ["الصناعة", "Industrial"],
  dest: ["الوجهات الكبرى", "Destinations"],
  sport: ["الرياضة", "Sports"],
  holy: ["المشاعر والحرم", "Holy sites"],
  res: ["سكني", "Residential"],
};
// [no., sector, 1 = ongoing, Arabic, English, Arabic client, English client]
const J = [
  [1, "gov", 1, "الهيئة السعودية للسياحة", "Saudi Tourism Authority", "الهيئة السعودية للسياحة", "Saudi Tourism Authority"],
  [
    2,
    "trans",
    1,
    "مبنى الجهات الحكومية بميناء الملك عبدالعزيز، الدمام",
    "Building for Government Agencies at King Abdulaziz Port, Dammam",
    "الهيئة العامة للموانئ",
    "Saudi Ports Authority",
  ],
  [3, "health", 1, "مشروع مستشفى السلام", "Alsalam Hospital Project", "تجمع المدينة المنورة الصحي", "Al Madinah Health Cluster"],
  [
    4,
    "sport",
    1,
    "استكمال أعمال إنشاء نادي الشرق الرياضي، الدلم",
    "Completion of Construction Works for Alsharq Sport Club, Dilam",
    "وزارة الرياضة",
    "Ministry of Sport",
  ],
  [5, "dest", 0, "مشروع الدرعية", "Al Diriyah Project", "الدرعية", "Al Diriyah"],
  [6, "dest", 1, "مشروع مسك", "Misk Project", "مسك", "Misk"],
  [7, "dest", 0, "مشروع البحر الأحمر", "Red Sea Project", "البحر الأحمر", "Red Sea"],
  [8, "health", 0, "مستشفى المواساة", "Al Mouwasat Hospital", "المواساة", "Al Mouwasat"],
  [9, "ind", 0, "مصنع نادك", "Nadic Manufacturer", "نادك", "Nadic"],
  [10, "edu", 0, "جامعة نايف", "Naif University", "جامعة نايف", "Naif University"],
  [11, "sport", 0, "مشروع نادي الصقور", "Al Soqur Club Project", "الصقور", "Al Soqur"],
  [12, "health", 0, "مستشفى الملك فهد", "King Fahad Hospital", "مستشفى الملك فهد", "King Fahad Hospital"],
  [13, "gov", 0, "أمانة الجوف: أعمال التيار المنخفض", "Al-Jouf Municipality: light current works", "أمانة الجوف", "Al-Jouf Municipality"],
  [14, "gov", 0, "إمارة الجوف: إنذار الحريق وMATV", "Emirate of Al-Jouf: fire alarm system & MATV", "إمارة الجوف", "Emirate of Al-Jouf"],
  [
    15,
    "res",
    0,
    "مجمع الأمير خالد الفيصل: أعمال التيار المنخفض",
    "Prince Khaled Al-Faisal Compound: light current works",
    "مجمع الأمير خالد الفيصل",
    "Prince Khaled Al-Faisal Compound",
  ],
  [
    16,
    "gov",
    0,
    "مبنى التحقيق والادعاء، عرعر: أعمال التيار المنخفض",
    "Investigation & Prosecution Building, Arar: light current works",
    "وزارة العدل",
    "Ministry of Justice",
  ],
  [17, "ind", 0, "مستودع أفالون", "Avalon Warehouse", "أفالون", "Avalon"],
  [18, "gov", 0, "الضيافة العسكرية، جازان: أعمال التيار المنخفض", "Military Hospitality, Jizan: light current works", "وزارة الدفاع", "Ministry of Defense"],
  [
    19,
    "gov",
    0,
    "فرع وزارة السياحة، حائل: أعمال التيار المنخفض",
    "Branch of the Ministry of Tourism, Hail: light current works",
    "وزارة السياحة",
    "Ministry of Tourism",
  ],
  [
    20,
    "ind",
    0,
    "محطة رفع المياه، مدينة سدير الصناعية: التيار المنخفض وSCADA",
    "Water Lifting Station, Sudair Industrial City: light current & SCADA",
    "مصنع سدير",
    "Sudair Factory",
  ],
  [21, "com", 0, "النوفاتيل جازان: الإنارة والتحكم", "El Novatel Jizan: lighting & control", "النوفاتيل جازان", "El Novatel Jizan"],
  [22, "com", 0, "مكتب جادا، مركز الملك عبدالله المالي: أعمال التيار المنخفض", "JADA Office, KAFD: light current works", "مركز الملك عبدالله المالي", "KAFD"],
  [
    23,
    "health",
    0,
    "العيادات الخارجية بمستشفى الملك فهد، المدينة المنورة: أعمال التيار المنخفض",
    "Outpatient Clinics, King Fahad Hospital, Madinah: light current works",
    "وزارة الصحة",
    "Ministry of Health",
  ],
  [24, "res", 0, "مشروع إسكان ضاحية الملك عبدالله", "King Abdullah Suburb Housing Project", "ضاحية الملك عبدالله", "King Abdullah Suburb"],
  [25, "edu", 0, "جامعة نجران: نظام إنذار الحريق", "Najran University: fire alarm system", "جامعة نجران", "Najran University"],
  [26, "com", 0, "شركة بوابات المركبات: أعمال التيار المنخفض", "Vehicle Gate Company affiliate: light current works", "سالم البابقي", "Salim Al Babgi"],
  [27, "health", 0, "أعمال الكهرباء لمستشفى 100 سرير (مشروع 42)", "Electricity works for a 100-bed hospital (Project 42)", "وزارة الصحة", "Ministry of Health"],
  [28, "dest", 0, "أعمال موقع DS-MV-01، معسكر نيوم 2", "DS-MV-01 Site Work, NEOM Camp 2", "نيوم", "NEOM"],
  [
    29,
    "gov",
    0,
    "استبدال أنظمة الحريق والإطفاء الذاتي، كلية الملك عبدالله للدفاع الجوي",
    "Fire & self-extinguishing system replacement, King Abdullah College for Air Defense",
    "كلية الملك عبدالله للدفاع الجوي",
    "King Abdullah College for Air Defense",
  ],
  [
    30,
    "edu",
    0,
    "متطلبات الدفاع المدني والأمن والسلامة، جامعة نايف",
    "Civil defense, security & safety requirements, Naif University",
    "جامعة نايف",
    "Naif University",
  ],
  [
    31,
    "gov",
    0,
    "وسائل الأمن والسلامة لمكاتب الأحوال المدنية، الدمام والقطيف والخبر",
    "Security & safety means for Civil Status offices, Dammam, Qatif and Khobar",
    "مكاتب الأحوال المدنية",
    "Civil Status Offices",
  ],
  [
    32,
    "trans",
    0,
    "صيانة نظام الهاتف والشبكة الخاصة، مطار جازان",
    "Maintenance of telephone system & private network, Jizan Airport",
    "مطار جازان",
    "Jizan Airport",
  ],
  [33, "health", 0, "الأعمال الكهروميكانيكية، مستشفى ينبع", "Electromechanical works, Yanbu Hospital", "مستشفى ينبع", "Yanbu Hospital"],
  [34, "health", 0, "تطوير مبنى لمركز لقاحات كوفيد-19", "Building development for a COVID-19 vaccine centre", "وزارة الصحة", "Ministry of Health"],
  [35, "edu", 0, "أعمال BMS وإنذار الحريق، جامعة المعرفة", "BMS & fire alarm works, Almarifa University", "جامعة المعرفة", "Almarifa University"],
  [
    36,
    "edu",
    0,
    "تطوير الخدمات الرقمية، جامعة نايف العربية للعلوم الأمنية",
    "Development of Digital Services, Naif Arab University for Security Sciences",
    "جامعة نايف العربية للعلوم الأمنية",
    "Naif Arab University for Security Sciences",
  ],
  [
    37,
    "health",
    0,
    "أعمال التيار المنخفض لمستشفى 100 سرير، قاعدة الملك عبدالعزيز الجوية",
    "Light current works for a 100-bed hospital, King Abdulaziz Air Base",
    "شركة خالد الصالح وشركة الجزر السعودية للمقاولات",
    "Khalid Al-Saleh Co. & Saudi Islands Co. for Contracting",
  ],
  [38, "ind", 0, "تأهيل وتطوير مصنع SAK", "Rehabilitation and Development of SAK Factory", "شركة SAK", "SAK Company"],
  [39, "com", 0, "أعمال تجهيز فرع العثيم، مدينة السيل", "Preparation Works for Al-Othaim Branch, Al-Sail City", "مجموعة العثيم", "Al-Othaim Group"],
  [
    40,
    "trans",
    0,
    "تطوير الأنظمة المتخصصة لمرافق الطيران المدني",
    "Development of Specialized Systems for Civil Aviation Facilities",
    "الهيئة العامة للطيران المدني",
    "General Authority of Civil Aviation",
  ],
  [41, "com", 0, "الأنظمة المتخصصة لفرع العثيم، بيشة", "Specialized Systems for Al-Othaim Branch, Bisha", "مجموعة العثيم", "Al-Othaim Group"],
  [42, "com", 0, "الأنظمة المتخصصة لفرع العثيم، الأحساء", "Specialized Systems for Al-Othaim Branch, Al-Ahsa", "مجموعة العثيم", "Al-Othaim Group"],
  [
    43,
    "trans",
    0,
    "الأنظمة المتخصصة لتوسعة الخدمات القائمة، مطار رفحاء",
    "Specialized Systems for Expansion of Existing Services, Rafha Airport",
    "الهيئة العامة للطيران المدني",
    "General Authority of Civil Aviation",
  ],
  [
    44,
    "health",
    0,
    "الأنظمة المتخصصة للقسم المركزي، مستشفى صامطة",
    "Specialized Systems for the Central Section, Samtah Hospital",
    "مديرية الشؤون الصحية بجازان",
    "Health Affairs Directorate, Jazan",
  ],
  [
    45,
    "trans",
    0,
    "الأنظمة المتخصصة للعمليات الدولية، مطار الأمير عبدالمحسن بن عبدالعزيز",
    "Specialized Systems for International Operations, Prince Abdulmohsen bin Abdulaziz Airport",
    "الهيئة العامة للطيران المدني",
    "General Authority of Civil Aviation",
  ],
  [
    46,
    "gov",
    0,
    "أعمال الصيانة، قصر الأمير محمد بن عبدالعزيز",
    "Maintenance Works, Prince Mohammed bin Abdulaziz Palace",
    "إدارة تشغيل وصيانة القصر",
    "Palace O&M Administration",
  ],
  [
    47,
    "edu",
    0,
    "الأنظمة المتخصصة وأعمال التطوير، جامعة المعرفة",
    "Specialized Systems & Development Works, Knowledge University",
    "جامعة المعرفة",
    "Knowledge University",
  ],
  [48, "edu", 0, "جامعة الملك سعود", "King Saud University", "جامعة الملك سعود", "King Saud University"],
  [49, "sport", 1, "أعمال تقنية المعلومات، نادي الأرض الرياضي، التوقية", "IT Works, Al-Ardh Sports Club, Al-Tawqiyah", "وزارة الرياضة", "Ministry of Sport"],
  [
    50,
    "ind",
    1,
    "أعمال تقنية المعلومات، مصنع القصدة والكريمة، المدينة الصناعية الثانية بالدمام",
    "IT Works, Al-Qasdah & Al-Karimah Factory, Second Industrial City, Dammam",
    "أفكار للاستثمار",
    "Afkar Investment",
  ],
  [
    51,
    "gov",
    0,
    "أعمال الأكاديمية والحضانة، مقر صندوق التنمية الصناعية",
    "Academy & Nursery Works, Industrial Development Fund HQ",
    "صندوق التنمية الصناعية السعودي",
    "Saudi Industrial Development Fund",
  ],
  [
    52,
    "holy",
    1,
    "كبائن الترجمة الشرفية، المسجد النبوي",
    "Honorary Translation Booths, the Prophet’s Mosque",
    "الرئاسة العامة لشؤون الحرمين",
    "General Presidency for the Two Holy Mosques",
  ],
  [
    53,
    "holy",
    1,
    "أعمال تقنية المعلومات بالمبنى الجنوبي، المسجد النبوي",
    "IT Works, Southern Building, the Prophet’s Mosque",
    "الرئاسة العامة لشؤون الحرمين",
    "General Presidency for the Two Holy Mosques",
  ],
  [
    54,
    "holy",
    1,
    "أعمال تقنية المعلومات بمكتبة كتاب الزوار، المسجد النبوي",
    "IT Works, Visitors’ Book Library, the Prophet’s Mosque",
    "الرئاسة العامة لشؤون الحرمين",
    "General Presidency for the Two Holy Mosques",
  ],
  [
    55,
    "gov",
    1,
    "أعمال البنية التحتية لتقنية المعلومات، بريدة",
    "IT Infrastructure Works, Buraidah City",
    "صندوق الاستثمارات العامة",
    "General Investment Fund",
  ],
  [
    56,
    "com",
    1,
    "أعمال متخصصة، مختبرات الرياض الجديدة، المركز المالي",
    "Specialized Works, New Riyadh Laboratories, Financial Center",
    "بنك الرياض",
    "Riyadh Bank",
  ],
].map(([n, s, o, ar, en, car, cen]) => ({ n, s, o, ar, en, car, cen }));

const SRV = [
  [
    "consult",
    "الاستشارة",
    "Consult",
    "ندرس الأحمال وظروف الموقع ومواصفات الاستشاري قبل اقتراح أي حل.",
    "We study load requirements, site conditions and the consultant’s specification before proposing a solution.",
  ],
  [
    "design",
    "التصميم",
    "Design",
    "مخططات أحادية الخط ومخططات تنفيذية وتقديمات مواد جاهزة لاعتماد الاستشاري.",
    "Single-line diagrams, shop drawings and material submittals prepared for consultant approval.",
  ],
  [
    "supply",
    "التوريد",
    "Supply",
    "لوحات وكابلات وملحقات من قنوات المصنّعين المعتمدة.",
    "Switchgear, boards, cables and accessories through authorised manufacturer channels.",
  ],
  [
    "install",
    "التركيب",
    "Install",
    "تركيب اللوحات وسحب الكابلات ووصلها بفرق مدربة وتحت سلامة موقع مرخّصة.",
    "Boards set, cables pulled, jointed and terminated by trained crews under licensed site safety.",
  ],
  [
    "test",
    "الاختبار والتشغيل",
    "Test & commission",
    "نختبر التركيبات ونشغّلها وفق المواصفات، مع تسجيل النتائج.",
    "Installations tested and commissioned to specification, with recorded results.",
  ],
  [
    "support",
    "الدعم",
    "Support",
    "تسليم موثق وتدريب ودعم للضمان وصيانة بعد التشغيل.",
    "Documented handover, training, warranty support and maintenance after energisation.",
  ],
];
// What the client receives at the end of each step, pp. 27, 31 and 43
const RCV = [
  ["عرض فني ومالي مطابق", "A compliant technical and commercial offer"],
  ["ملف فني جاهز لاعتماد الاستشاري", "A technical file ready for consultant approval"],
  ["معدات أصلية بضمان المصنّع", "Genuine equipment with manufacturer warranty"],
  ["تركيبات مكتملة ومخططات «كما نُفّذ»", "Completed installations and as-built drawings"],
  ["سجلات الاختبار والتشغيل", "Testing and commissioning records"],
  ["وثائق التدريب والتسليم ودعم الضمان", "Training and handover documents, warranty support"],
];
const PART = [
  ["Cisco", "شريك: SASE وإدارة الشبكات الآمنة والأمن الأساسي", "Partner: SASE, Secure Network Management & Core Security", 2026],
  ["Alcatel-Lucent Enterprise", "شريك أعمال", "Business Partner", 2026],
  ["Corning", "موزع معتمد", "Authorized Reseller", 2026],
  ["Hanwha Vision", "شريك تكامل أنظمة", "System Integrator Partner", 2021],
  ["IKUSI", "موزع معتمد لأنظمة SMATV وIPTV", "Authorized Distributor, SMATV & IPTV", 2019],
  ["Bahra Cables", "موزع", "Distributor", 2018],
  ["AVE", "مخوّلون ببيع المجموعة كاملة في المملكة", "Authorized to sell the full range in KSA", 2017],
  ["Huawei", "شريك مسجّل", "Registered Partner", ""],
];
// 3D model shown for each product line, in the order of AREAS. d0 to d5 show three models of a division together
const PH = [
  ["rmu", "lv", "db", "cable", "joint", "wiring", "light", "meter"],
  ["fire", "intr", "cctv", "access", "turn"],
  ["rack", "fw", "cloud", "phone", "intercom", "tv"],
  ["bms", "knx", "room", "clock", "scada"],
  ["pa", "sound", "led", "way", "queue", "book"],
  ["nurse", "park", "util"],
];
// A picture is the photograph named in photos.js, or else the 3D model
const pic = (n, m) => (PHOTOS[n] ? `assets/${PHOTOS[n]}` : `assets/${m || n}.webp`);
const isPh = (n) => (PHOTOS[n] ? "ph" : "");
const mdl = (n, a = "") => `<img src="${pic("models/" + n)}" alt="${a}">`;
const STORY = [
  [
    2014,
    "تأسيس الشركة في الرياض لتكامل أنظمة الإمداد الكهربائي لقطاع الطاقة.",
    "Established in Riyadh as an integrator of electrical supply systems for the power sector.",
  ],
  [2015, "صدور السجل التجاري في الرياض كشركة ذات مسؤولية محدودة.", "Commercial registration issued in Riyadh as a limited liability company."],
  [
    2017,
    "اعتماد كمورّد لمواد التأسيس الكهربائية في مدينة سدير (مدن) عبر Jacobs Zate، وتخويل AVE للمجموعة كاملة في المملكة.",
    "Approved first-fix electrical materials vendor for Sudair City (MODON) through Jacobs Zate, and AVE authorisation for its full range in KSA.",
  ],
  [2018, "موزع لكابلات البحرة.", "Appointed distributor for Bahra Cables."],
  [
    "2018–22",
    "اعتماد Saudconsult لتقديمات الأفياش والبيانات في مجمع قصر خاص بجدة.",
    "Wiring-device and data submittals approved by Saudconsult for a private palace compound in Jeddah.",
  ],
  [
    2024,
    "تصنيف الدرجة الثانية، وشهادات ISO 9001 و14001 و45001 التي تغطي مواد الجهد المتوسط والمنخفض.",
    "Grade 2 classification, and ISO 9001, 14001 and 45001 certification covering LV/MV electrical materials.",
  ],
  [2025, "شهادة ISO/IEC 27001:2022 لنظام إدارة أمن المعلومات.", "ISO/IEC 27001:2022 certification of the information security management system."],
  [2026, "56 مشروعاً مرجعياً في 21 مدينة وموقع تطوير، منها 12 قيد التنفيذ.", "56 reference projects in 21 cities and development sites, 12 ongoing."],
];

// ---------- Pieces
const lt = (s) =>
  S.lang === "ar" ? s.replace(/ISO(?:\/IEC)? \d+(?::\d+)?|[A-Za-z0-9]+(?:[-\/.+][A-Za-z0-9]*)+/g, (m) => `<bdi dir="ltr" class="nb">${m}</bdi>`) : s;
// Section heading. The small label names the section only where the heading alone does not
const hd = (h, p = "", l = "", x = "") =>
  `<div class="hd"><div>${l ? `<span class="lb">${l}</span>` : ""}<h2>${h}</h2></div>${p ? `<p>${p}</p>` : ""}${x}</div>`;
// Centred heading, for the services panel and the logo bands
const hc = (h, p = "") => hd(h, p).replace('"hd"', '"hd hd--c"');
const go = (h, x) => `<a class="more" href="${h}">${x}${i("arrow", "ps-icon--dir")}</a>`;
const scene = (n, a = "") => `<img src="${pic("scene/" + n)}" alt="${a}">`;
const status = (j) =>
  j.o
    ? `<span class="ps-status ps-status--on">${t("قيد التنفيذ", "Ongoing")}</span>`
    : `<span class="ps-status ps-status--ok">${t("مكتمل", "Completed")}</span>`;
// One closing call on every page: the drawing desk that receives the specification, one button and the phone number
const callus = () =>
  `<section class="cq"><div class="cq__h"><h2>${t("عندك مشروع؟ ابدأ بنوع العمل.", "Have a project? Start with the type of work.")}</h2><p>${t("اختر، ونفتح لك طلب العرض جاهزاً.", "Choose one and your quote request opens ready.")}</p></div><ul>${Object.entries(
    SCOPE(),
  )
    .map(([k, x]) => `<li><button data-scope="${k}"><b>${x[0]}</b><span>${x[1]}</span>${i("arrow", "ps-icon--dir")}</button></li>`)
    .join(
      "",
    )}</ul><p class="cq__t">${t("أو كلّم المكتب الفني:", "Or call the technical office:")} <a href="tel:+966112774670"><bdi dir="ltr">011 277 4670</bdi></a></p></section>`;

// ---------- Home
const btn = (h, x, c = "primary") => `<a class="ps-btn ps-btn--${c} ps-btn--lg" href="${h}">${x}${i("arrow", "ps-icon--dir")}</a>`;
const calm = () => matchMedia("(prefers-reduced-motion:reduce)").matches;
// Tops of the pages. The headline, its sentence and the two buttons stay still. Only the model beside or under them changes.
// The home page alone has the dark 3D room. The other pages show a model without a background, so they follow the light or dark theme
const TOPS = {
  "": () => ({
    h: t("نُغذّي البنية التحتية، ونهندس الموثوقية", "Powering infrastructure. Engineering reliability."),
    p: t(
      "نصمم ونورّد ونركّب منظومات الكهرباء والتيار المنخفض للمشاريع في المملكة.",
      "We design, supply and install electrical and low-current systems for projects across the Kingdom.",
    ),
    a: ["#/quote", t("اطلب عرض سعر", "Request a quote")],
    b: ["#/projects", t("شاهد المشاريع", "See our projects")],
    n: t("معدات مسار الكهرباء", "Equipment along the power path"),
    L: [t("الجهد المتوسط", "Medium voltage"), t("المحولات", "Transformers"), t("الجهد المنخفض", "Low voltage"), t("الطاقة الاحتياطية", "Backup power")],
  }),
  // Inner pages. S: [form of the lines, tab, heading, line]. The first heading is the title of the page
  products: () => ({
    S: [
      [
        "phase",
        t("كل الأقسام", "All divisions"),
        t("منتجات وأنظمة تغطي المبنى كاملاً", "Products and systems for the whole building"),
        t("ستة أقسام. أضف ما يحتاجه مشروعك إلى طلب عرض واحد.", "Six divisions. Add what your project needs to one quote request."),
      ],
      [
        "surge",
        t("الطاقة والكهرباء", "Power"),
        t("مسار الكهرباء كاملاً", "The full electrical path"),
        t("من مفاتيح الجهد المتوسط إلى آخر دائرة في المبنى.", "From medium-voltage switching to the final circuit."),
      ],
      [
        "data",
        t("التيار المنخفض", "Low current"),
        t("السلامة والشبكات والمباني الذكية", "Safety, networks and smart buildings"),
        t("أنظمة كشف وإنذار، وتمديدات مهيكلة، وتحكم مركزي من مكان واحد.", "Detection and alarm, structured cabling, and central control from one place."),
      ],
    ],
    a: { j: "dvw", x: t("تصفح الأقسام", "Browse the divisions") },
    b: ["#/shop", t("ادخل المتجر", "Enter the shop")],
  }),
  services: () => ({
    S: [
      [
        "one",
        t("عقد واحد", "One contract"),
        t("خدمات كهربائية بعقد واحد وفريق مسؤول واحد", "Services under one contract and one accountable team"),
        t("ست خطوات، من دراسة الأحمال إلى الصيانة بعد التشغيل.", "Six steps, from load study to maintenance after energisation."),
      ],
      [
        "calm",
        t("الدراسة والتصميم", "Design"),
        t("ندرس الأحمال ثم نرسم الحل", "We study the loads, then draw the solution"),
        t("مخططات أحادية الخط ومخططات تنفيذية جاهزة لاعتماد الاستشاري.", "Single-line diagrams and shop drawings prepared for consultant approval."),
      ],
      [
        "phase",
        t("التركيب والتشغيل", "Installation"),
        t("نركّب ونختبر ونسلّم", "We install, test and hand over"),
        t("فرق مدربة، واختبار وفق المواصفات مع تسجيل النتائج.", "Trained crews, and testing to specification with recorded results."),
      ],
    ],
    a: ["#/quote", t("اطلب عرض سعر", "Request a quote")],
  }),
  projects: () => ({
    S: [
      [
        "surge",
        t("كل المشاريع", "All projects"),
        t("56 مشروعاً مرجعياً في 10 قطاعات", "56 reference projects in 10 sectors"),
        t("من المستشفيات والمطارات إلى الجامعات والمصانع، في مدن المملكة.", "From hospitals and airports to universities and factories, across the Kingdom."),
      ],
      [
        "one",
        t("مكتملة", "Completed"),
        t("44 مشروعاً مكتملاً", "44 completed projects"),
        t("منها مشروع الدرعية ومشاريع في الصحة والتعليم والنقل.", "Among them Al Diriyah, with projects in healthcare, education and transport."),
      ],
      [
        "phase",
        t("قيد التنفيذ", "Ongoing"),
        t("12 مشروعاً قيد التنفيذ", "12 ongoing projects"),
        t("منها مشروع مسك ومستشفى السلام في المدينة المنورة.", "Among them Misk and Alsalam Hospital in Madinah."),
      ],
    ],
    a: { f: "o:0", x: t("شاهد المكتملة", "See completed") },
    b: { f: "o:1", x: t("شاهد قيد التنفيذ", "See ongoing") },
  }),
  about: () => ({
    S: [
      [
        "phase",
        t("من نحن", "Who we are"),
        t("شركة سعودية لهندسة الطاقة والكهرباء", "A Saudi power and electrical engineering company"),
        t(
          "من الرياض نفذنا مشاريع في 21 مدينة وموقع تطوير في المملكة منذ 2014.",
          "From Riyadh we have delivered projects in 21 cities and development sites across the Kingdom since 2014.",
        ),
      ],
      [
        "one",
        t("رؤيتنا", "Our vision"),
        t("جهة تكامل أنظمة رائدة في المنطقة", "A premier systems integrator in the region"),
        t("نسعى إلى ذلك في كل مجال نعمل فيه.", "That is our aim across every field we work in."),
      ],
      [
        "calm",
        t("شهاداتنا", "Certificates"),
        t("أربع شهادات ISO سارية", "Four valid ISO certificates"),
        t("الجودة والبيئة والسلامة المهنية وأمن المعلومات.", "Quality, environment, occupational safety and information security."),
      ],
    ],
    a: { j: "a-co", x: t("تعرّف على الشركة", "About the company") },
    b: ["#/projects", t("شاهد المشاريع", "See the projects")],
  }),
  contact: () => ({
    S: [
      [
        "calm",
        t("راسلنا", "Write to us"),
        t("تواصل معنا", "Contact us"),
        t("أخبرنا عن مشروعك، ونرد عليك من المكتب الفني.", "Tell us about your project and our technical office will reply."),
      ],
      [
        "one",
        t("مكتب الرياض", "Riyadh office"),
        t("مكتبنا في الرياض", "Our office is in Riyadh"),
        t("نعمل في مدن المملكة ومواقع التطوير فيها.", "We work in cities and development sites across the Kingdom."),
      ],
    ],
  }),
  quote: () => ({
    S: [
      [
        "one",
        t("طلب العرض", "Your request"),
        t("اطلب عرض سعر", "Request a quotation"),
        t(
          "بنود من الموقع أو جدول كميات جاهز، ونرد عليك بعرض فني ومالي.",
          "Items from the site or your own bill of quantities. We reply with a technical and commercial offer.",
        ),
      ],
      [
        "phase",
        t("نطاق العمل", "Scope"),
        t("توريد فقط أو توريد وتركيب", "Supply only, or supply and install"),
        t("حدد النطاق في النموذج، ونبني العرض عليه.", "Choose the scope in the form and we build the offer on it."),
      ],
    ],
  }),
  shop: () => ({
    S: [
      [
        "phase",
        t("المتجر", "The shop"),
        t("معدات طاقة وشبكات لمشروعك", "Power and network equipment for your project"),
        t("أسعار معلنة شاملة الضريبة، أو طلب عرض سعر للكميات.", "Listed prices with VAT included, or a quote for quantities."),
      ],
      [
        "surge",
        t("الطاقة", "Power"),
        t("طاقة احتياطية ومحولات ومولدات", "Backup power, transformers and generators"),
        t("قارن المواصفات والأسعار قبل الطلب.", "Compare specifications and prices before you order."),
      ],
      [
        "data",
        t("الشبكات", "Networks"),
        t("شبكات ومراقبة وتبريد", "Networks, surveillance and cooling"),
        t("منتجات من علامات معروفة في سلة واحدة.", "Products from known brands in one cart."),
      ],
    ],
  }),
};
let sl = 0,
  room3 = null,
  slow3d = false,
  slt;
const pill = (l, c) =>
  !l
    ? ""
    : l.x
      ? `<button class="ps-btn ps-btn--${c} ps-btn--lg" ${l.j ? `data-jump="${l.j}"` : `data-pf="${l.f}" data-go`}>${l.x}</button>`
      : `<a class="ps-btn ps-btn--${c} ps-btn--lg" href="${l[0]}">${l[1]}</a>`;
// One layout for every inner top: moving lines behind, words in the middle that change by themselves, no buttons for the slides. row = buttons, c = 'tp--s' for the pages that open with a form
let slk;
const keepSl = (k) => {
  if (slk !== k) {
    slk = k;
    sl = 0;
  }
};
const top2 = (k, row = "", c = "") => {
  keepSl(k);
  const S = TOPS[k]().S;
  return `<section class="tp ${c}"><canvas class="tp__w" aria-hidden="true"></canvas><div class="tp__x">${S.map((x, n) => `<div class="tp__t${n === sl ? " on" : " nx"}" data-v data-w="${x[0]}"><h${n ? 2 : 1}>${x[2]}</h${n ? 2 : 1}><p>${x[3]}</p></div>`).join("")}</div>${row ? `<div class="row">${row}</div>` : ""}<span class="tp__n0"></span><span class="tp__n1"></span></section>`;
};
const heroShow = (k = "") => {
  const o = TOPS[k]();
  if (k) return top2(k, pill(o.a, "primary") + pill(o.b, "secondary"));
  keepSl("");
  // The room has a light and a dark look, so the pictures and the live scene follow the mode
  const li = S.theme === "dark" ? "" : "l";
  return `<section class="hx"><div class="hx__c" aria-hidden="true">${o.L.map((_, n) => `<picture data-v${n === sl ? ' class="on"' : ""}><img src="${li ? `assets/scene/pl${n}.webp` : pic("scene/p" + n)}" alt=""></picture>`).join("")}</div>
<div class="hx__t on"><h1>${o.h}</h1><p>${o.p}</p><div class="row">${pill(o.a, "primary")}${pill(o.b, "secondary")}</div></div>
<div class="hx__n" role="group" aria-label="${o.n}">${o.L.map((x, n) => `<button data-sl="${n}" aria-pressed="${n === sl}"><span>${x}</span><i></i></button>`).join("")}</div></section>`;
};
const topEl = () => $("main>:is(.hx,.tp)");
const tick = () => {
  clearTimeout(slt);
  const h = topEl();
  if (!h || !h.querySelector("[data-v]")) return;
  const on = !calm();
  h.classList.toggle("run", on);
  if (on)
    slt = setTimeout(() => {
      if (document.hidden || h.querySelector(":focus-visible") || h.getBoundingClientRect().bottom < 0) tick();
      else slide(sl + 1);
    }, 6500);
};
const slide = (n) => {
  const h = topEl();
  if (!h) return;
  const V = h.querySelectorAll("[data-v]"),
    N = V.length;
  sl = (n + N) % N;
  const was = [...V].findIndex((x) => x.classList.contains("on"));
  V.forEach((x, k) => {
    if (k !== was && k !== sl) x.classList.add("nx");
  });
  void h.offsetWidth;
  V.forEach((x, k) => {
    x.classList.toggle("on", k === sl);
    x.classList.remove("nx");
  });
  if (V[sl].dataset.w) wave.to(V[sl].dataset.w);
  h.querySelectorAll("[data-sl]").forEach((x, k) => x.setAttribute("aria-pressed", k === sl));
  room3?.go(sl);
  h.classList.remove("run");
  void h.offsetWidth;
  tick();
};
// Runs after every page draw. The 3D room loads on the home page only, after the page itself. Phones, data saving, reduced motion and slow devices keep the still pictures
const stage = () => {
  clearTimeout(slt);
  tick();
  svRun();
  wave.mount($("main>.tp>.tp__w"), $("main>.tp .tp__t.on")?.dataset.w);
  if (!$("main>.hx") || slow3d || calm() || innerWidth <= 720 || navigator.connection?.saveData) return;
  const go = () => {
    const h = $("main>.hx>.hx__c");
    if (!h) return;
    try {
      room3 =
        room3 ||
        PS3D.hero(
          () => {
            slow3d = true;
            room3 = null;
            $("main>.hx>.hx__c")?.classList.remove("live");
          },
          PS3D.SETS.power,
          7,
          0,
        );
      room3.mount(h, document.documentElement.dir, sl, S.theme === "dark" ? "dark" : "light");
      h.classList.add("live");
    } catch (e) {
      room3 = null;
    }
  };
  if (window.PS3D) return go();
  if ($("#s3d")) return;
  const x = document.createElement("script");
  x.id = "s3d";
  x.src = "scene3d.js";
  x.onload = go;
  (window.requestIdleCallback || setTimeout)(() => document.body.append(x));
};
// Edge-to-edge panel: heading on top, equipment below
const tile = (im, h, p, l, c = "", a = "") =>
  `<section class="tl2 ${c} ${isPh("scene/" + im)}" data-theme="dark">${scene(im)}<div><h2>${h}</h2><p>${p}</p><div class="row">${l}</div>${a}</div></section>`;
const tl = (h, x) => `<a class="tla" href="${h}">${x}${i("next", "ps-icon--dir")}</a>`;
const FEAT = ["holy", "health", "dest", "trans"];
// Company figures. The buildings light up while the numbers count
const cnt = (n) => `<b><span aria-hidden="true" data-count="${n}">${n}</span><span class="vh">${n}</span></b>`;
// Counts once, when the section comes into view. With reduced motion the final figures simply stand
let cio;
const countUp = () => {
  cio?.disconnect();
  const f = $("main>.imp");
  if (!f || calm()) return;
  const N = [...f.querySelectorAll("[data-count]")],
    put = (e) => {
      N.forEach((x) => (x.textContent = Math.round(x.dataset.count * e)));
      f.style.setProperty("--e", e);
    };
  let armed = false;
  cio = new IntersectionObserver(
    ([x]) => {
      if (!armed && x.isIntersecting) {
        armed = true;
        if (x.intersectionRatio < 0.3) put(0);
      }
      if (armed && x.intersectionRatio >= 0.3) {
        cio.disconnect();
        const s = performance.now(),
          D = 1700,
          run = (n) => {
            const p = Math.min(1, Math.max(0, n - s) / D);
            put(1 - Math.pow(1 - p, 3));
            if (p < 1 && f.isConnected) requestAnimationFrame(run);
          };
        requestAnimationFrame(run);
      }
    },
    { threshold: [0, 0.3] },
  );
  cio.observe(f);
};
// Three figures, each beside the model of one of our projects
const aboutUs = () =>
  `<section class="imp ab" id="about"><div class="ab__t">${hd(t("شركة سعودية لهندسة الطاقة والكهرباء", "A Saudi power and electrical engineering company"))}<p>${t("بدأنا في الرياض عام 2014 لتكامل أنظمة الإمداد الكهربائي لقطاع الطاقة. نخدم اليوم الوزارات والمستشفيات والجامعات والمطارات والمدن الصناعية.", "We began in Riyadh in 2014 as an integrator of electrical supply systems for the power sector. Today we serve ministries, hospitals, universities, airports and industrial cities.")}</p><p>${t("عقد واحد وفريق كهرباء مسؤول واحد، من الاستشارة والتصميم إلى الاختبار والدعم.", "One contract and one accountable electrical team, from consulting and design to testing and support.")}</p>${go("#/about", t("تعرّف على الشركة", "About the company"))}</div><figure>${scene("why")}</figure>${[
    [44, "j38", t("مشروعاً مكتملاً", "completed projects")],
    [12, "j3", t("مشروعاً قيد التنفيذ", "ongoing projects")],
    [21, "j22", t("مدينة وموقعاً داخل المملكة", "cities and sites in the Kingdom")],
  ]
    .map((x) => `<div class="ab__n"><p>${cnt(x[0])}<span>${x[2]}</span></p>${prj(x[1])}</div>`)
    .join("")}</section>`;
// Cards that move on their own: see move.js. x = icon or picture on top, then a title and a line of text
const cutm = (n) => `<img src="assets/cut/${n}.webp" alt="">`;
const svcPanel = () =>
  `<section class="wrap sc">${hd(t("خدماتنا من الفكرة إلى التشغيل", "Our services, from idea to operation"), "", "", ctl("svc"))}${crs(
    "svc",
    SRV.map(
      (x, k) =>
        `<li class="kc"><a class="ov" href="#/services"><span class="ov__m rm">${svImg(SVP[k])}</span>${ovb(t("اعرف المزيد", "Learn more"))}<div class="ov__n"><h3>${t(x[1], x[2])}</h3><p>${t(...RCV[k])}</p></div></a></li>`,
    ),
    "p3",
  )}${go("#/services", t("كل الخدمات", "All services"))}</section>`;
// Projects on the home page. One large stage shows a project of the chosen type and moves on by itself, type after type.
// The models are cut out, so the stage takes the colours of the light or the dark theme. Only "all projects" leaves the page
let hs = "dest",
  hn = 0,
  hsT = 0;
const HSO = ["dest", "health", "holy", "trans", "edu", "gov", "ind", "com", "sport", "res"],
  HS_EVERY = 4500;
const hsL = () => J.filter((j) => j.s === hs);
const hsText = () => {
  const j = hsL()[hn],
    p = placeOf(j.n);
  return `${status(j)}<h3>${lt(t(j.ar, j.en))}</h3><dl><div><dt>${t("العميل", "Client")}</dt><dd>${t(j.car, j.cen)}</dd></div>${p ? `<div><dt>${t("الموقع", "Location")}</dt><dd>${t(p[3], p[4])}</dd></div>` : ""}</dl>`;
};
const hsThumbs = () =>
  hsL()
    .map((j, k) => `<li><button data-hn="${k}" aria-pressed="${k === hn}"><span>${lt(t(j.ar, j.en))}</span></button></li>`)
    .join("");
const homeProjects = () => {
  hn = 0;
  return `<section class="wrap sc" id="h-p">${hd(t("مشاريع بارزة", "Featured projects"), "", "", go("#/projects", t("كل المشاريع", "All projects")))}<div class="hsp" role="group" aria-label="${t("نوع المشروع", "Project type")}">${HSO.map((k) => `<button data-hs="${k}" aria-pressed="${k === hs}">${t(...SECT[k])}<span>${J.filter((j) => j.s === k).length}</span></button>`).join("")}</div>
<div class="pv"><div class="pv__i">${vis(hsL()[0].n)}</div><div class="pv__t"><div class="pv__x">${hsText()}</div><div class="ctl"><button data-hx="-1" aria-label="${t("المشروع السابق", "Previous project")}">${i("prev", "ps-icon--dir")}</button><button data-hx="1" aria-label="${t("المشروع التالي", "Next project")}">${i("next", "ps-icon--dir")}</button></div></div></div>
<ul class="pv__n" id="pvn">${hsThumbs()}</ul></section>`;
};
const hsShow = (k, n, dir = 1) => {
  const re = k !== hs;
  hs = k;
  const N = hsL().length;
  hn = (n + N) % N;
  const im = $(".pv__i"),
    x = $(".pv__x"),
    s = (document.documentElement.dir === "rtl" ? -1 : 1) * dir;
  im.innerHTML = vis(hsL()[hn].n);
  x.innerHTML = hsText();
  if (re) {
    document.querySelectorAll("[data-hs]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.hs === k));
    $("#pvn").innerHTML = hsThumbs();
    const b = $(".hsp [aria-pressed=true]"),
      p = b.parentNode;
    p.scrollLeft += b.getBoundingClientRect().left - p.getBoundingClientRect().left - (p.clientWidth - b.offsetWidth) / 2;
  }
  document.querySelectorAll("[data-hn]").forEach((b, q) => b.setAttribute("aria-pressed", q === hn));
  const b = $(".pv__n [aria-pressed=true]"),
    p = $("#pvn");
  p.scrollLeft += b.getBoundingClientRect().left - p.getBoundingClientRect().left - (p.clientWidth - b.offsetWidth) / 2;
  if (!calm()) {
    im.firstElementChild.animate(
      [
        { opacity: 0, transform: `translateX(${s * 70}px) scale(.96)` },
        { opacity: 1, transform: "none" },
      ],
      { duration: 600, easing: "cubic-bezier(.2,.7,.2,1)" },
    );
    x.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 450 });
  }
  hsRun();
};
const hsNext = (d, wrap) => {
  if (wrap && hn + d >= hsL().length) return hsShow(HSO[(HSO.indexOf(hs) + 1) % HSO.length], 0);
  hsShow(hs, hn + d, d);
};
const hsRun = () => {
  clearTimeout(hsT);
  const e = $("main>#h-p");
  if (!e || calm()) return;
  hsT = setTimeout(() => {
    const r = e.getBoundingClientRect();
    if (document.hidden || r.bottom < 120 || r.top > innerHeight - 120 || e.querySelector(":focus-visible") || $(".has.open,dialog[open]")) hsRun();
    else hsNext(1, true);
  }, HS_EVERY);
};

const siteHome = () => `${heroShow("")}
<section class="tw"><article class="tw__a ov"><div class="ov__m"><img src="${pic("scene/line")}" alt=""></div><div class="ov__c">${pill(["#/services", t("خدماتنا", "Our services")], "primary")}</div><div class="ov__n"><h2>${t("عقد واحد وفريق كهرباء مسؤول واحد", "One contract, one accountable electrical team")}</h2><p>${t("استشارة وتصميم وتوريد وتركيب واختبار ودعم.", "Consulting, design, supply, installation, testing and support.")}</p></div></article>
${[
  ["t-lv", 1, t("الطاقة والكهرباء", "Power and electrical"), t("لوحات وكابلات وإنارة ومواد تأسيس.", "Switchgear, cables, lighting and first-fix materials.")],
  [
    "t-net",
    2,
    t("أنظمة التيار المنخفض", "Low-current systems"),
    t("إنذار حريق ومراقبة وشبكات وإدارة مبانٍ.", "Fire alarm, CCTV, networks and building management."),
  ],
]
  .map(
    (x) =>
      `<a class="ov" href="#/products/${x[1]}"><div class="ov__m"><img src="${pic("scene/" + x[0])}" alt=""></div>${ovb(t("اعرف المزيد", "Learn more"))}<div class="ov__n"><h2>${x[2]}</h2><p>${x[3]}</p></div></a>`,
  )
  .join("")}</section>
${aboutUs()}${svcPanel()}${homeProjects()}${clients()}
<section class="wrap sc shp">${hd(t("من المتجر", "From the shop"), t("معدات أصلية بسعر معلن شامل الضريبة.", "Genuine equipment at a listed price, VAT included."), "", ctl("shr"))}<div class="rail" id="shr" data-crs>${[
  "ups-9px",
  "sw-9200",
  "tx-trihal",
  "cam-hik",
  ...P.map((p) => p.id),
]
  .filter((x, k, a) => a.indexOf(x) === k)
  .slice(0, 8)
  .map((k) => card(by(k)))
  .join("")}</div>${go("#/shop", t("ادخل المتجر", "Enter the shop"))}</section>${callus()}`;

// ---------- Services
// Six steps on one bar. The chosen step fills while its photo and words show below, then the next one starts. A press chooses a step
const SVP = ["consult", "design", "supply", "install", "test", "support"].map((n) => "v-" + n);
// Names that start with v- are pictures of the same room as the home top, one for each mode, drawn in src/scene.js
const svImg = (n, c = "") =>
  /^v-/.test(n)
    ? `<img class="v3" src="assets/scene/v${S.theme === "dark" ? "d" : "l"}${n.slice(1)}.webp" alt=""${c}>`
    : `<img src="assets/site/${n}.webp" alt=""${c}>`;
// Two fields of work: photo, words and the lines of work inside each
const SVF = [
  [
    "v-power",
    1,
    "خدمات الطاقة",
    "Power services",
    "أعمال الجهد المتوسط والمنخفض، توريداً وتركيباً.",
    "MV and LV works, supplied and installed.",
    [
      ["لوحات الجهد المتوسط والمنخفض", "MV and LV switchgear"],
      ["الكابلات", "Cables"],
      ["الوصلات والنهايات", "Joints and terminations"],
      ["مواد التأسيس", "First-fix materials"],
    ],
    "منتجات الكهرباء",
    "Electrical products",
  ],
  [
    "v-program",
    4,
    "البرمجة",
    "Programming",
    "برمجة أنظمة التحكم والمراقبة في المبنى.",
    "Programming for building control and monitoring.",
    [
      ["أنظمة إدارة المباني BMS", "Building management, BMS"],
      ["التحكم الذكي KNX", "KNX control"],
      ["التحكم بالإنارة", "Lighting control"],
      ["المراقبة SCADA", "SCADA monitoring"],
    ],
    "أنظمة المباني الذكية",
    "Building intelligence",
  ],
];
// Details behind the services, one group at a time
const GETS = [
  ["عقد واحد وفريق كهرباء مسؤول واحد", "A single contract and one accountable electrical team"],
  ["مخططات وتقديمات جاهزة لاعتماد الاستشاري", "Drawings and submittals prepared for consultant approval"],
  ["معدات أصلية مدعومة من المصنّع", "Genuine equipment with manufacturer backing"],
  ["تركيبات مختبرة ومشغّلة وموثقة", "Tested, commissioned and documented installations"],
  ["تدريب ودعم بعد التسليم", "Training and after-sales support after handover"],
  ["تنسيق أعمال الكهرباء مع بقية خدمات المبنى", "Electrical scope coordinated with every building service"],
];
const APR = [
  [
    "Jacobs Zate, 2017",
    "مورّد مواد التأسيس الكهربائية، مدينة سدير للصناعة والأعمال (مدن)",
    "First-fix electrical materials vendor, Sudair City for Industry & Business (MODON)",
  ],
  ["Saudconsult, 2018–22", "الأفياش والمفاتيح، قصر الأمير خالد الفيصل، جدة", "Wiring devices, Prince Khaled Al-Faisal Palace, Jeddah"],
  [
    "ISO 9001:2015",
    "النطاق المعتمد يشمل توريد وتركيب مواد الجهد المتوسط والمنخفض.",
    "Certified scope covers supply and installation of LV/MV electrical materials.",
  ],
];
const SVT = () => [
  [t("ما تستلمه", "What you get"), GETS.map((x) => `<li><h3>${t(...x)}</h3></li>`), "power"],
  [t("ما يدعم مشروعك", "What supports your project"), CAP.map((c) => `<li><h3>${t(c[0], c[1])}</h3><p>${t(c[2], c[3])}</p></li>`), "firstfix"],
  [t("كيف نعمل مع كل عميل", "How we work with each client"), MKT.map((c) => `<li><h3>${t(c[0], c[1])}</h3><p>${t(c[2], c[3])}</p></li>`), "meeting"],
  [t("اعتمادات على أعمالنا", "Approvals on our work"), APR.map((c) => `<li><h3><bdi>${c[0]}</bdi></h3><p>${t(c[1], c[2])}</p></li>`), "secure"],
];
let svt = 0;
const svTab = (n) => {
  svt = n;
  document.querySelectorAll("[data-svt]").forEach((x, k) => x.setAttribute("aria-pressed", k === n));
  document.querySelectorAll(".sx__p").forEach((x, k) => x.classList.toggle("on", k === n));
};
let svk = 0,
  svo;
const svGo = (n) => {
  svk = (n + 6) % 6;
  document.querySelectorAll("[data-svs]").forEach((x, k) => {
    x.setAttribute("aria-pressed", k === svk);
    x.classList.toggle("done", k < svk);
  });
  document.querySelectorAll(".sp__p").forEach((x, k) => x.classList.toggle("on", k === svk));
};
// The bar fills with a CSS animation, so holding the pointer over the section or leaving it also holds the time
const svRun = () => {
  svo?.disconnect();
  const e = $("main .sp");
  if (!e) return;
  svGo(svk);
  e.querySelectorAll("[data-svs] i").forEach((x) => (x.onanimationend = () => svGo(svk + 1)));
  svo = new IntersectionObserver((E) => e.classList.toggle("go", E[0].isIntersecting), { threshold: 0.35 });
  svo.observe(e);
};
const services = () =>
  heroShow("services") +
  `
<section class="wrap sp" id="s-all">${hd(t("ست خطوات من الفكرة إلى التشغيل", "Six steps from idea to operation"))}<div class="sp__t" role="group" aria-label="${t("الخطوات", "Steps")}">${SRV.map((x, k) => `<button data-svs="${k}" aria-pressed="${k === svk}"><i aria-hidden="true"></i><b>${k + 1}</b><span>${t(x[1], x[2])}</span></button>`).join("")}</div><div class="sp__b">${SRV.map((x, k) => `<article class="sp__p">${svImg(SVP[k])}<div><h3>${t(x[1], x[2])}</h3><p>${t(x[3], x[4])}</p><p class="sv__r"><small>${t("تستلم", "You receive")}</small>${t(...RCV[k])}</p></div></article>`).join("")}</div></section>
<section class="sf">${SVF.map((f) => `<article>${svImg(f[0], ' loading="lazy"')}<div><h2>${t(f[2], f[3])}</h2><p>${t(f[4], f[5])}</p><ul>${f[6].map((x) => `<li>${t(...x)}</li>`).join("")}</ul>${tl("#/products/" + f[1], t(f[7], f[8]))}</div></article>`).join("")}</section>
<section class="sx">${hd(t("التفاصيل التي تهم مشروعك", "The details your project needs"))}<div class="sx__t" role="group" aria-label="${t("التفاصيل", "Details")}">${SVT()
    .map((x, k) => `<button data-svt="${k}" aria-pressed="${k === svt}">${svImg(x[2])}<b>${x[0]}</b></button>`)
    .join("")}</div><div class="sx__b">${SVT()
    .map((x, k) => `<ul class="sx__p${k === svt ? " on" : ""}" data-c="${x[1].length}">${x[1].join("")}</ul>`)
    .join("")}</div></section>${callus()}`;

// ---------- Projects
let PF = { s: "", o: "", q: "", v: "cards", p: "" },
  more = false,
  CS = 0;
// Picture per project: a 3D model of the kind of building, not the real site. j1 to j56 are projects, k0 to k5 the full records, f0 to f3 the home page
const prj = (n, a = "") => `<img src="${pic("projects/" + n)}" alt=""${a}>`;
// Place on the map, only where the project or its client names it
const PLN = {
  riyadh: [10, 22, 30, 36, 48, 51, 56],
  diriyah: [5],
  dilam: [4],
  sudair: [20],
  buraidah: [55],
  madinah: [3, 23, 52, 53, 54],
  jeddah: [15],
  yanbu: [33, 45],
  redsea: [7],
  neom: [28],
  sail: [39],
  east: [2, 31, 37, 50],
  ahsa: [42],
  hail: [19],
  jouf: [13, 14],
  arar: [16],
  rafha: [43],
  jizan: [18, 21, 32],
  samtah: [44],
  najran: [25],
  bisha: [41],
};
const placeOf = (n) => PLACES.find((p) => PLN[p[0]].includes(n));
// Projects that have a full record in CASE
const PJC = { 51: 0, 4: 1, 11: 3, 25: 4, 15: 5 };
const SPIC = { gov: 14, health: 12, edu: 48, com: 56, trans: 40, ind: 9, dest: 7, sport: 4, holy: 53, res: 15 };
const sectText = (k) => {
  const n = [...FEAT, "com"].indexOf(k);
  return SDESC[k] ? t(...SDESC[k]) : n > -1 ? t(LAND[n][5], LAND[n][6]) : "";
};
// What a project shows. A real photo from photos.js always comes first. Without one: the client's logo, the system we installed there,
// or its city on the map. A building model is kept only where no other project looks like it
const VIS = {
  1: "l:tourism",
  3: "c",
  10: "l:naif",
  11: "l:falcons",
  13: "l:jouf",
  14: "e:cut/fire",
  16: "c",
  18: "l:defense",
  19: "c",
  23: "l:health",
  25: "l:najran",
  26: "e:cut/cctv",
  27: "e:cut/lv",
  29: "e:cut/l-safe",
  30: "e:cut/fire",
  31: "c",
  32: "e:cut/net",
  33: "c",
  34: "l:health",
  35: "e:cut/bms",
  36: "l:naif",
  37: "e:cut/rack",
  39: "c",
  40: "l:gaca",
  41: "c",
  43: "c",
  44: "c",
  45: "l:gaca",
  47: "l:almaarefa",
  48: "c",
  49: "l:sports",
  50: "e:path/rack",
  52: "c",
  54: "c",
  55: "c",
  56: "c",
};
// The part of the Kingdom around the project's city, with the city in the middle and the other cities as small dots
const cityMap = (p) => {
  const [, x, y] = p;
  return `<svg class="vm" viewBox="${x - 190} ${y - 130} 380 285" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${t("الموقع:", "Location:")} ${t(p[3], p[4])}"><use href="#ksa"/>${PLACES.filter(
    (q) => Math.hypot(q[1] - x, q[2] - y) > 26,
  )
    .map((q) => `<circle class="q" cx="${q[1]}" cy="${q[2]}" r="3"/>`)
    .join(
      "",
    )}<circle class="o" cx="${x}" cy="${y}" r="24"/><circle class="r" cx="${x}" cy="${y}" r="9"/><text x="${x}" y="${y + 54}" text-anchor="middle">${t(p[3], p[4])}</text></svg>`;
};
// Until a project has a real photo it shows where it is. Without a known city: the client's logo, the installed system, or a model
const vis = (n) => {
  if (PHOTOS["projects/j" + n]) return prj("j" + n);
  const [k, v] = (VIS[n] || "m").split(":"),
    p = placeOf(n);
  if (p) return cityMap(p);
  if (k === "l") {
    const z = LGZ[v],
      r = z[0] / z[1];
    return `<span class="vl" style="--r:${r.toFixed(2)};--w:${Math.round(Math.min(74, Math.sqrt(2900 * r)))}%">${(v === "naif" ? ["m"] : ["c", "d"]).map((q) => `<img class="${q}" src="assets/logos/${v}-${q}.webp" alt="">`).join("")}</span>`;
  }
  return k === "e" ? `<img src="assets/${v}.webp" alt="">` : prj("j" + n);
};
const caseVis = (k) => {
  const n = Object.keys(PJC).find((n) => PJC[n] === k);
  return n && (placeOf(+n) || PHOTOS["projects/j" + n]) ? vis(+n) : prj("k" + k);
};
const pjs = () =>
  J.filter(
    (j) =>
      (!PF.s || j.s === PF.s) &&
      (PF.o === "" || j.o === +PF.o) &&
      (!PF.q || [j.ar, j.en, j.car, j.cen, ...SECT[j.s], ...(placeOf(j.n) || []).slice(3, 5)].join(" ").toLowerCase().includes(PF.q.toLowerCase())),
  );
const pcount = (n) =>
  t(n === 0 ? "لا مشاريع" : n === 1 ? "مشروع واحد" : n === 2 ? "مشروعان" : n < 11 ? `${n} مشاريع` : `${n} مشروعاً`, `${n} project${n === 1 ? "" : "s"}`);
// Whole card opens the project. In every six, one card is large; b says so
const pjCard = (j, b) => {
  const p = placeOf(j.n);
  return `<article class="pc ov${b ? " pc--" + b : ""}"><div class="pc__i ov__m">${vis(j.n)}</div>${status(j)}${ovb(t("تفاصيل المشروع", "Project details"))}<div class="ov__n"><h3><button data-pj="${j.n}">${lt(t(j.ar, j.en))}</button></h3><p>${t(j.car, j.cen)}</p><p class="pc__p">${t(...SECT[j.s])}${p ? t("، ", ", ") + t(p[3], p[4]) : ""}</p></div></article>`;
};
// Six cards fill three rows: one large and five small, the large one changing sides. The large one goes to a project with a photo or a model of its own. What is left over fills its rows too. On phones an odd small card (pc--o) takes the full width
const strong = (j) => PHOTOS["projects/j" + j.n] || !VIS[j.n];
const pjGrid = (r) => {
  const full = Math.floor(r.length / 6) * 6;
  r = r.slice();
  for (let b = 0; b < full; b += 6) {
    const q = r.slice(b, b + 6).findIndex(strong);
    if (q > 0) r.splice(b, 0, r.splice(b + q, 1)[0]);
  }
  const k = r.length - full,
    w = { 1: ["w"], 2: ["h", "h"], 4: ["h", "h", "h", "h"], 5: ["", "", "", "h", "h"] }[k] || [];
  const c = r.map((_, n) => (n < full ? (n % 12 === 0 ? "a" : n % 12 === 6 ? "z" : "") : w[n - full])),
    sm = c.map((x, n) => (!x || x === "h" ? n : -1)).filter((n) => n > -1),
    o = sm.length % 2 ? sm.at(-1) : -1;
  return r.map((j, n) => pjCard(j, n === o ? (c[n] || "") + " pc--o" : c[n])).join("");
};
const pjTable = (r) =>
  `<table class="pjt"><thead><tr><th scope="col">${t("رقم", "No.")}</th><th scope="col">${t("المشروع", "Project")}</th><th scope="col">${t("العميل", "Client")}</th><th scope="col">${t("القطاع", "Sector")}</th><th scope="col">${t("الحالة", "Status")}</th></tr></thead><tbody>${r.map((j) => `<tr><td class="ps-num">${j.n}</td><th scope="row"><button data-pj="${j.n}">${lt(t(j.ar, j.en))}</button></th><td>${t(j.car, j.cen)}</td><td>${t(...SECT[j.s])}</td><td>${status(j)}</td></tr>`).join("")}</tbody></table>`;
const pjMap = (all) => {
  const at = (k) => all.filter((j) => PLN[k].includes(j.n)),
    on = PLACES.filter((p) => at(p[0]).length).sort((a, b) => at(b[0]).length - at(a[0]).length),
    rest = all.filter((j) => !placeOf(j.n));
  if ((PF.p !== "-" && !on.some((p) => p[0] === PF.p)) || (PF.p === "-" && !rest.length)) PF.p = on.length ? on[0][0] : "-";
  const sel = PLACES.find((p) => p[0] === PF.p),
    r = sel ? at(PF.p) : rest,
    b = (k, x, n) => `<button data-pf="p:${k}" aria-pressed="${k === PF.p}">${x} <span>${n}</span></button>`;
  return `<div class="pm" data-theme="dark"><svg viewBox="-30 -8 740 592" role="img" aria-label="${t("خريطة مواقع المشاريع في المملكة", "Map of project locations in Saudi Arabia")}"><path d="${KSA}"/>${PLACES.map(
    (p) => {
      const n = at(p[0]).length,
        s = p[6] === "s",
        R = n ? 6 + n * 1.6 : 3.5;
      return `<g ${n ? `data-pl="${p[0]}"` : ""} class="${n ? "" : "no "}${p[0] === PF.p ? "on" : ""}"><circle cx="${p[1]}" cy="${p[2]}" r="${R}"/><text x="${p[1] + (s ? R + 6 : -R - 6)}" y="${p[2] + (p[7] || 5)}" text-anchor="${s ? "start" : "end"}" direction="ltr">${t(p[3], p[4])}</text>${n ? `<circle class="hit" cx="${p[1]}" cy="${p[2]}" r="13"/>` : ""}</g>`;
    },
  ).join(
    "",
  )}</svg><div class="pm__p"><h3>${sel ? t(sel[3], sel[4]) : t("مواقع غير محددة في القائمة", "Location not stated in the list")}</h3><ul>${r.map((j) => `<li><button data-pj="${j.n}">${lt(t(j.ar, j.en))}</button><span>${t(j.car, j.cen)}</span>${status(j)}</li>`).join("")}</ul></div><div class="pm__c" role="group" aria-label="${t("المدينة", "City")}">${on.map((p) => b(p[0], t(p[3], p[4]), at(p[0]).length)).join("")}${rest.length ? b("-", t("غير محدد", "Not stated"), rest.length) : ""}</div></div>`;
};
function pfill() {
  toUrl("projects" + (PF.s ? "/" + PF.s : ""), { o: PF.o, q: PF.q, v: PF.v === "cards" ? "" : PF.v, p: PF.v === "map" ? PF.p : "" });
  mark();
  const all = pjs(),
    n = PF.v === "list" ? 16 : 12,
    r = more ? all : all.slice(0, n);
  $("#pjc").textContent = pcount(all.length);
  document.querySelectorAll("#p-r [data-pf]").forEach((b) => {
    const [k, v] = b.dataset.pf.split(":");
    if (k !== "reset") b.setAttribute("aria-pressed", PF[k] === v);
  });
  const x = (k, l) => `<button class="fx" data-pf="${k}:">${l}${i("x")}<span class="vh">${t("إزالة", "Remove")}</span></button>`,
    on = [
      PF.s && x("s", t(...SECT[PF.s])),
      PF.o !== "" && x("o", +PF.o ? t("قيد التنفيذ", "Ongoing") : t("مكتمل", "Completed")),
      PF.q && x("q", `«${esc(PF.q)}»`),
    ].filter(Boolean);
  $("#pjf").innerHTML = on.length
    ? on.join("") + (on.length > 1 ? `<button class="fx fx--c" data-pf="reset">${t("امسح الكل", "Clear all")}</button>` : "")
    : "";
  $("#pjd").textContent = PF.s ? sectText(PF.s) : "";
  $("#pjb").innerHTML = lazy(
    !r.length
      ? `<div class="ps-empty"><b>${t("لا يوجد مشروع بهذه الشروط", "No project matches these filters")}</b><button class="ps-btn ps-btn--primary" data-pf="reset">${t("امسح الفلاتر", "Clear filters")}</button></div>`
      : PF.v === "map"
        ? pjMap(all)
        : (PF.v === "list" ? pjTable(r) : `<div class="pcg">${pjGrid(r)}</div>`) +
          (r.length < all.length
            ? `<div class="pjm"><button class="ps-btn ps-btn--secondary ps-btn--lg" data-more>${t(`اعرض بقية المشاريع (${all.length - r.length})`, `Show the other ${all.length - r.length} projects`)}</button></div>`
            : ""),
  );
}
// Client, consultant, place, year and systems of an approved record
const caseDl = (c) =>
  [
    [t("العميل", "Client"), t(c[5], c[6])],
    [t("الاستشاري", "Consultant"), `<bdi>${c[7]}</bdi>`],
    c[8] && [t("الموقع", "Location"), t(c[8], c[9])],
    [t("سنة الاعتماد", "Approved"), c[11]],
    [
      t("الأنظمة", "Systems"),
      t(c[12], c[13])
        .replace(/\(([^)]+)\)/g, "(<bdi>$1</bdi>)")
        .replace(/ BMS \(<bdi>(\w+)<\/bdi>\)/, ' <bdi dir="ltr">BMS ($1)</bdi>'),
    ],
  ]
    .filter(Boolean)
    .map((d) => `<div><dt>${d[0]}</dt><dd>${d[1]}</dd></div>`)
    .join("");
// All six records lie on top of each other, so the panel keeps its height.
const cases = () =>
  `<section class="wrap g2" id="p-c">${hd(t("مشاريع اعتمدها الاستشاري", "Approved by the consultant"))}<div class="g2__b" id="csb">${CASE.map((c, k) => `<article class="${k === CS ? "on" : ""}"><figure>${caseVis(k)}</figure><div>${status({ o: c[10] })}<h3>${t(c[1], c[2])}</h3><dl>${caseDl(c)}</dl></div></article>`).join("")}</div><div class="g2__t" role="group" aria-label="${t("المشروع", "Project")}">${CASE.map((c, k) => `<button data-cs="${k}" aria-pressed="${k === CS}">${prj("k" + k)}<span>${t(c[1], c[2]).split(/[،,]/)[0]}</span></button>`).join("")}</div></section>`;
const caseGo = (k) => {
  CS = k;
  document.querySelectorAll("#csb>article").forEach((x, n) => x.classList.toggle("on", n === k));
  const r = $(".g2__t");
  [...r.children].forEach((x, n) => x.setAttribute("aria-pressed", n === k));
  if (r.scrollWidth > r.clientWidth + 4) {
    const a = r.children[k].getBoundingClientRect(),
      c = r.getBoundingClientRect();
    r.scrollBy({ left: a.left + a.width / 2 - c.left - c.width / 2, behavior: calm() ? "auto" : "smooth" });
  }
};
// One project in a window. Next and previous walk through the list as it is filtered now
const pjShow = (n) => {
  const L = pjs(),
    k = L.findIndex((j) => j.n === n),
    j = J.find((x) => x.n === n),
    p = placeOf(n),
    c = n in PJC && CASE[PJC[n]],
    D = $("#pjx"),
    b = (m, l, s) =>
      `<button class="pdg__b pdg__b--${s}" data-pj="${L[(k + m + L.length) % L.length].n}" data-by="${s}" aria-label="${l}">${i("arrow", "ps-icon--dir")}</button>`;
  D.innerHTML = `<div class="pdg__i">${vis(n)}<button class="pdg__c" data-close aria-label="${t("إغلاق", "Close")}">${i("x")}</button></div><div class="pdg__x">${status(j)}<h2 id="pjxh">${lt(t(j.ar, j.en))}</h2><dl>${c ? caseDl(c) : `<div><dt>${t("العميل", "Client")}</dt><dd>${t(j.car, j.cen)}</dd></div>${p ? `<div><dt>${t("الموقع", "Location")}</dt><dd>${t(p[3], p[4])}</dd></div>` : ""}`}<div><dt>${t("القطاع", "Sector")}</dt><dd>${t(...SECT[j.s])}</dd></div></dl><div class="pdg__a"><a class="ps-btn ps-btn--primary" href="#/quote">${t("اطلب عرض سعر", "Request a quote")}</a>${L.length > 1 && k > -1 ? `<div>${b(-1, t("المشروع السابق", "Previous project"), "p")}<bdi dir="ltr">${k + 1} / ${L.length}</bdi>${b(1, t("المشروع التالي", "Next project"), "n")}</div>` : ""}</div></div>`;
  if (!D.open) D.showModal();
};
const pfb = (k, v, x, n) => `<button data-pf="${k}:${v}" aria-pressed="${PF[k] === v}">${x}${n === undefined ? "" : ` <span>${n}</span>`}</button>`;
const projects = () =>
  heroShow("projects") +
  `<section class="wrap g1" id="p-r">${hd(t("تصفح كل المشاريع", "Browse all projects"))}<div class="g1__s" role="group" aria-label="${t("القطاع", "Sector")}"><button data-pf="s:" aria-pressed="${!PF.s}"><b>${J.length}</b><span>${t("كل القطاعات", "All sectors")}</span></button>${Object.keys(
    SECT,
  )
    .map(
      (k) =>
        `<button data-pf="s:${k}" aria-pressed="${PF.s === k}">${prj("j" + SPIC[k])}<span>${t(...SECT[k])} <small>${J.filter((j) => j.s === k).length}</small></span></button>`,
    )
    .join(
      "",
    )}</div><div class="g1__t" id="pjt"><input class="ps-input" id="pjq" type="search" value="${esc(PF.q)}" aria-label="${t("ابحث في المشاريع", "Search projects")}" placeholder="${t("المشروع أو العميل أو المدينة", "Project, client or city")}"><div class="seg" role="group" aria-label="${t("الحالة", "Status")}">${pfb("o", "", t("الكل", "All"))}${pfb("o", "1", t("قيد التنفيذ", "Ongoing"))}${pfb("o", "0", t("مكتمل", "Completed"))}</div><div class="seg" role="group" aria-label="${t("طريقة العرض", "View")}">${pfb("v", "cards", i("grid") + t("بطاقات", "Cards"))}${pfb("v", "map", i("pin") + t("خريطة", "Map"))}${pfb("v", "list", i("list") + t("قائمة", "List"))}</div></div><div class="g1__r"><b id="pjc" role="status"></b><div id="pjf"></div><p id="pjd"></p></div><div id="pjb" tabindex="-1"></div></section>${cases()}${facilities()}${clients()}${callus()}<dialog class="ps-dialog pdg" id="pjx" aria-labelledby="pjxh"></dialog>`;

// ---------- Products
// A line shows its photo. Where there is no photo yet, its model stands on a stage that follows the mode
// Picture cards: the name sits on the lower edge of the picture, and ovb() is the button that comes to the middle under the pointer.
// Where the whole card is already a link or a button, ovb() is only its picture for the eye
const ovb = (x) => `<span class="ov__c" aria-hidden="true"><span class="ps-btn ps-btn--primary">${x}</span></span>`;
const lineCard = (a, n) => {
  const x = AREAS[a].items[n],
    id = a + ":" + n,
    h = t(x[0], x[1]),
    m = PH[a][n];
  return `<article class="ln ov" data-m="${m}">${PHOTOS["models/" + m] ? `<div class="ov__m">${mdl(m)}</div>` : `<div class="ov__m cut">${cutm("l-" + m)}</div>`}<div class="ov__c"><button class="ps-btn ps-btn--primary" data-add="${id}" aria-label="${t("أضف للعرض:", "Add to quote:")} ${h}">${t("أضف للعرض", "Add to quote")}</button></div><div class="ov__n"><h3>${lt(h)}</h3>${x[2] ? `<div class="ov__x"><p>${t(x[2], x[3])}</p></div>` : ""}${x[4] ? `<small>${V[x[4]] ? br(x[4]) : `<bdi>${x[4]}</bdi>`}</small>` : ""}</div></article>`;
};
let dvk = 0;
const dvPart = (k) => {
  const A = AREAS[k],
    s = P.filter((p) => A.shop.includes(p.k)).slice(0, 6);
  return `<section class="dv${k === 1 ? " dv--s" : ""}" id="dv${k}" tabindex="-1"><header><div><h2>${t(A.ar, A.en)}</h2><p>${t(A.dar, A.den)}</p><dl><div><dt>${t("العلامات", "Brands")}</dt><dd>${
    V[A.brands]
      ? br(A.brands)
      : k === 1
        ? A.brands
            .split(/, (?![^(]*\))/)
            .map((x) => `<bdi>${x}</bdi>`)
            .join(" ")
        : `<bdi>${A.brands}</bdi>`
  }</dd></div>${APP[k] ? `<div><dt>${t("أماكن الاستخدام", "Typical applications")}</dt><dd>${t(...APP[k])}</dd></div>` : ""}</dl></div>${mdl("d" + k)}</header><div class="lns n${A.items.length}">${A.items.map((_, n) => lineCard(k, n)).join("")}</div>${k ? "" : elec()}${s.length ? `<div class="fs"><div class="sect__h"><h3>${t("متاح للشراء من المتجر", "Available from the shop")}</h3><div class="row">${A.shop.map((c) => go("#/store/" + c, cn(c))).join("")}</div></div><div class="fsg">${s.map(mini).join("")}</div></div>` : ""}</section>`;
};
const products = () =>
  heroShow("products") +
  `<nav class="pdn" aria-label="${t("أقسام المنتجات", "Product divisions")}"><div>${AREAS.map((A, k) => `<button data-div="${k}">${t(A.ar, A.en)}</button>`).join("")}</div></nav><div class="wrap pdl" id="dvw">${dvPart(dvk)}</div>${makers()}${callus()}`;
// Shows one division and names it in the address, so the link can be shared
const div = (k, by) => {
  dvk = k;
  $("#dvw").innerHTML = lazy(dvPart(k));
  if (by) toUrl("products/" + (k + 1));
  spy();
  $("#dvw").scrollIntoView();
  $("#dv" + k).focus({ preventScroll: true });
};

// ---------- Contact
const fld = (id, l, o = {}) =>
  `<div class="ps-field${o.w ? " w" : ""}"><label for="${id}">${l}${o.opt ? ` <span class="ps-muted">${t("(اختياري)", "(optional)")}</span>` : ""}</label>${o.area ? `<textarea class="ps-textarea" id="${id}" rows="5">${esc(o.v || "")}</textarea>` : `<input class="ps-input" id="${id}" type="${o.type || "text"}" value="${esc(o.v || "")}"${o.ltr ? ' dir="ltr"' : ""}${o.ph ? ` placeholder="${o.ph}"` : ""}${o.ac ? ` autocomplete="${o.ac}"` : ""}${o.im ? ` inputmode="${o.im}"` : ""}>`}<span class="ps-error" id="${id}-e" hidden></span></div>`;
const RULE = {
  need: [(v) => v, () => t("هذا الحقل مطلوب", "This field is required")],
  phone: [
    (v) => /^(05\d{8}|\+?9665\d{8}|01\d{8})$/.test(v.replace(/[\s-]/g, "")),
    () => t("اكتب رقماً سعودياً، مثل 05xxxxxxxx", "Enter a Saudi number, such as 05xxxxxxxx"),
  ],
  mail: [(v) => /^\S+@\S+\.\S+$/.test(v), () => t("اكتب البريد كاملاً، مثل name@company.com", "Enter a full email, such as name@company.com")],
  vat: [(v) => !v || /^3\d{13}3$/.test(v), () => t("الرقم الضريبي 15 خانة، يبدأ وينتهي بالرقم 3", "The VAT number has 15 digits and starts and ends with 3")],
};
// Checks fields, shows each error beside its field and moves focus to the first one
const valid = (o) => {
  let first;
  for (const [id, r] of Object.entries(o)) {
    const f = $("#" + id);
    if (!f) continue;
    const v = f.value.trim(),
      k = !v && r !== "vat" ? "need" : r,
      bad = !RULE[k][0](v),
      e = $(`#${id}-e`);
    f.setAttribute("aria-invalid", bad);
    bad ? f.setAttribute("aria-describedby", id + "-e") : f.removeAttribute("aria-describedby");
    e.hidden = !bad;
    e.textContent = bad ? RULE[k][1]() : "";
    if (bad && !first) first = f;
  }
  first?.focus();
  return !first;
};
const contact = () =>
  top2(
    "contact",
    `<a class="ps-btn ps-btn--primary ps-btn--lg" href="tel:+966112774670"><bdi dir="ltr">011 277 4670</bdi></a><a class="ps-btn ps-btn--secondary ps-btn--lg" href="mailto:info@powersourcesa.com"><bdi>info@powersourcesa.com</bdi></a>`,
    "tp--s",
  ) +
  `<section class="wrap ctc"><form id="ctf" novalidate><h2>${t("أرسل رسالة", "Send a message")}</h2><div class="fg">${fld("c-n", t("الاسم", "Name"), { v: K.v["c-n"], ac: "name" })}${fld("c-p", t("الجوال", "Mobile"), { v: K.v["c-p"], ltr: 1, type: "tel", ac: "tel", ph: "05xxxxxxxx" })}${fld("c-e", t("البريد الإلكتروني", "Email"), { v: K.v["c-e"], ltr: 1, type: "email", ac: "email" })}${fld("c-c", t("الشركة", "Company"), { v: K.v["c-c"], opt: 1, ac: "organization" })}${fld("c-m", t("ماذا تحتاج؟", "What do you need?"), { v: K.v["c-m"], area: 1, w: 1 })}</div><button class="ps-btn ps-btn--primary ps-btn--lg">${t("أرسل الرسالة", "Send message")}</button></form><div class="cti">${[
    ["pin", t("العنوان", "Address"), t("مبنى 6857، شارع بحر العرب، حي اليرموك، الرياض", "Building 6857, Bahr Al Arab St, Al Yarmouk, Riyadh")],
    ["phone", t("الهاتف", "Phone"), '<a href="tel:+966112774670"><bdi dir="ltr">011 277 4670</bdi></a>'],
    ["mail", t("بريد الشركة", "Company email"), '<a href="mailto:info@powersourcesa.com">info@powersourcesa.com</a>'],
    [
      "badge",
      t("السجل والتصنيف", "Registration"),
      `${t("السجل التجاري", "CR")} <bdi>1010535894</bdi><br>${t("الرقم الموحد", "Unified No.")} <bdi>7004036351</bdi><br>${t("تصنيف الدرجة الثانية", "Grade 2 classification")}`,
    ],
  ]
    .map(([k, h, x]) => `<div>${i(k)}<h3>${h}</h3><p>${x}</p></div>`)
    .join("")}</div></section>`;

// ============================== About, partners, map ==============================
// Company profile 2026 (Rev 05): the parts shared by the home, about, services, products and projects pages.
// Every figure, name and date below is from the profile. Its page number is noted beside each block.

// ---------- National footprint, p. 8. Outline from Natural Earth (public domain)
const KSA =
  "M81.8 258.6L81 258.6L78.7 256.1L77.4 254.3L76 253.1L69.7 250.6L68.8 249.1L69.8 247.5L70.4 249.1L71.6 249.9L76.8 252.2L82.6 257L83.6 257.4L81.8 258.6ZM248.2 562.7L250.7 562.9L249.7 561.8L249.4 561.3L250.6 559.7L254.1 563L254 566.8L253.8 567.7L252.8 566.8L252.1 566.1L251.9 565.2L250.9 564.2L247.4 564.8L245.3 563.8L242.1 560.5L241.3 558.2L242.6 557.8L244 556.6L244.8 554.8L244 552.9L245.9 553.2L246.9 555.1L247.1 559.6L247.4 560.5L246.8 561.5L248.2 562.7ZM575 484.3L567.2 485.4L559.8 486.5L551.5 487.7L541.3 489.1L533.4 490.2L521.9 491.9L511.5 493.3L501.9 494.7L492.1 496.1L483.9 497.3L478.9 498.7L473.2 501.6L464.2 506.2L455.1 510.9L450.5 513.3L445.6 519.5L443.1 522.6L438.5 528.3L435.1 532.5L431.1 537.6L429.4 542.2L426.6 549.1L424.3 550.9L420.4 553.2L416.9 554.8L411.3 554.6L408.3 550.3L404.9 545.8L403.2 543.9L401.8 543.8L396.3 544.4L389.5 545.1L381.8 544.3L372.7 543.4L364.2 542.7L360 542.1L354.5 539.1L353 538.5L351.5 538.4L345 538.3L338.4 538.2L331.8 539.2L325.6 538.8L319.1 539.3L316.8 540.5L314.3 540.4L312.7 541.4L311.4 541.9L309.6 541L307.6 541.2L304.6 540.5L302.6 538.6L300.9 536.8L299 535.9L296.9 535.3L295 535.3L292.6 536.4L291.2 537.4L287.6 540.7L287.5 541.9L289.1 543.9L288.5 544.8L286.4 546L285.8 549.1L285.5 550.9L285.1 555L286 558.2L287.3 559.4L287.5 560.8L286.7 563.6L284.7 564.5L283.3 567.1L282.4 568.4L280.9 569.8L274.7 574.5L274.4 571.7L272.5 567.7L272.4 564.8L271.4 562L269.8 559.8L266.7 557.5L266.4 554.4L264.1 551.3L261.2 548.8L259.4 544.2L258.2 538.1L250.4 530L240.5 522.6L237.4 518.4L232.5 509.9L230 503.1L223.4 495.3L223.2 492.3L222.1 488.7L220.6 484.6L219.7 481.3L213 467.2L210.9 465L209 461.8L208.6 459.4L208 458L203.4 455.7L198.9 449.7L185.8 440.2L179.4 439.3L174.3 435.9L170.5 431.4L166.5 423.8L159.4 415.5L153.6 403.7L155.4 399.4L155.3 396.4L153.4 391.2L151.4 387.3L150 383.6L151.2 378.2L151.6 372.2L152.7 369L153.6 365.5L152.5 358.5L150.5 354.7L150.7 352.2L148.5 350.9L146.6 348.2L148.5 348.2L145.1 344.4L143.8 342.3L142.5 337.1L140.8 333.2L135.5 324.1L133 318.6L127.2 311.5L120.9 306.3L117.1 303.9L115.2 301.7L111.9 301.6L108.3 298.5L105.9 298.4L102.8 297.9L99.2 291.9L96.1 286.3L90.9 278.9L92.2 276.9L93.7 273.8L93 269.7L92.2 267L90 261.9L82.4 249.2L80.4 247.4L77.3 245.2L75.4 239.7L74.4 234.7L69.2 232.3L60.5 214.5L55.4 208.2L53.3 204L47.5 197L44.6 190.1L38.6 183.7L33.4 172.6L25.6 161.4L22.1 159.5L14 158.7L10.5 157.9L7.3 160.3L7.1 157.2L9.3 152.9L12.4 143.9L13.1 135.9L18 112.3L25 113.5L30.7 114.5L39.1 116L47.8 117.5L52.9 118.4L54.5 118L61.6 112.2L68 106.9L71.7 100.5L75.4 94.3L77 92.9L82.7 91.8L91.6 89.9L100.5 88.1L101 87.5L103.2 82.5L105.8 76.1L106.3 75.4L106.9 74.8L113.3 71.1L117.1 69L111.6 62.6L106.5 56.5L100.7 49.7L95.9 44.4L88.4 36.4L83.7 31.1L92.1 28.7L101.2 26L110.3 23.3L121.4 20L130 17.5L143 13.7L149.2 11.8L150.4 11.3L155.2 6.8L162.5 8L173.5 10L184.1 11.8L195.2 13.9L198.9 15.7L209.6 22.1L216.7 26.3L224.8 31.3L235.1 37.3L242 41.5L251.1 46.9L258 53L267 60.7L276.6 69.2L284.6 75.7L295.7 84.8L306.6 93.6L317.2 102.3L325.8 109.2L336.6 117.9L337.5 118.3L348.3 119.2L363.1 120.6L377.8 121.9L391.1 123.1L396.8 121.9L403.1 122.7L411.6 123.8L416.6 124.5L426.3 125.9L429.2 131.6L430.3 135.5L431.2 139.4L434.1 142.9L440.7 142.8L446.4 142.8L453.6 142.6L459.4 142.6L461.1 146.1L462 149.6L465.4 157.8L470.2 164.2L471.3 166.6L472.1 170.1L471.3 171.4L470.9 172.9L474.5 176.4L480.5 179.4L482.7 180.2L485.3 181.5L483.3 183.5L486.8 188.2L490.8 192.9L495.2 194L501.1 201.2L509.8 205.9L515.2 212L514.7 212.1L513.1 211.5L511.2 210.7L510.6 211.4L510.6 214L511.2 216.9L513.9 219.5L516.4 221.4L517.3 224.9L515.3 232.5L514.7 232.5L513.4 231.8L512 231.7L511.3 232.1L513 237.6L514.5 241.7L516.5 245L518.1 249.9L519.4 251.9L525.2 257.1L526.9 261.3L528.5 269.3L532 273.7L534 277.1L536.6 280L538.3 283.9L540.6 287L541.9 287.8L543.7 288.1L546 288.1L548.8 287.3L551.7 286.6L554.1 288.1L556.4 287.9L556.6 289.3L555.1 291.2L553.1 296.1L555.9 296.9L558.5 297.3L560.5 298.1L561.6 298.1L561.6 299.1L561.7 303.8L562.4 305.5L563.6 307.1L565.4 309.4L567.1 311.8L569 314.1L570.8 316.4L572.5 318.8L574.4 321.2L576.2 323.5L578 325.8L579.7 328.2L581.6 330.5L583.4 332.8L585.1 335.1L587 337.5L588.8 339.8L590.6 342.1L592.3 344.5L593.9 346.4L596.6 346.8L597.5 346.9L600 347.2L603.8 347.7L608.8 348.4L614.7 349.2L621.3 350L628.4 350.9L635.7 351.9L643 352.9L649.9 353.8L656.5 354.7L662.5 355.5L667.5 356.2L671.3 356.7L673.8 357L674.6 357.1L677.2 357.5L677.7 357.3L679.9 354.5L682.3 358.5L684.3 361.8L687 366.4L689.9 371.3L692.8 375.9L694.8 379.4L693.7 382.9L692.5 386.8L691.4 390.7L690.1 394.6L688.9 398.5L687.7 402.4L686.5 406.3L685.4 410.2L684.1 414.1L682.9 417.9L681.7 421.8L680.5 425.7L679.4 429.5L678.2 433.4L676.9 437.3L675.7 441.1L674.5 445L673.1 449.6L669.6 450.8L664 452.8L658.4 454.8L652.7 456.8L647.1 458.9L641.4 460.9L635.9 462.9L630.2 464.8L624.6 466.8L618.9 468.8L613.3 470.8L607.8 472.8L602.1 474.8L596.4 476.8L590.8 478.7L585.3 480.7L579.6 482.7L575 484.3Z";
// [id, x, y, Arabic, English, region, label side: s = after the dot, e = before it]
const PLACES = [
  ["riyadh", 403, 283.6, "الرياض", "Riyadh", "c", "s", -9],
  ["diriyah", 398.1, 281.4, "الدرعية", "Diriyah", "c", "e", -3],
  ["dilam", 417.4, 308.7, "الدلم", "Dilam", "c", "s", 12],
  ["sudair", 366.4, 245.2, "سدير", "Sudair", "c", "s", 2],
  ["buraidah", 313, 224.1, "بريدة", "Buraidah", "c", "e", 4],
  ["madinah", 170.4, 291.5, "المدينة المنورة", "Madinah", "w", "s", 5],
  ["jeddah", 156.7, 397.4, "جدة", "Jeddah", "w", "e", 5],
  ["yanbu", 119.7, 305.1, "ينبع", "Yanbu", "w", "e", 14],
  ["redsea", 88.3, 250.7, "البحر الأحمر", "Red Sea", "w", "s", -4],
  ["neom", 29.4, 162.7, "نيوم", "NEOM", "w", "s", 5],
  ["sail", 196.9, 392.5, "السيل", "Al-Sail", "w", "s", 5],
  ["east", 513.6, 220.5, "المنطقة الشرقية", "Eastern Province", "e", "e", -8],
  ["ahsa", 496.5, 258.7, "الأحساء", "Al-Ahsa", "e", "s", 12],
  ["hail", 238.5, 180.5, "حائل", "Hail", "n", "s", 5],
  ["jouf", 186.4, 91.7, "الجوف", "Al-Jouf", "n", "s", 5],
  ["arar", 216.5, 50.7, "عرعر", "Arar", "n", "s", 5],
  ["rafha", 297.3, 101.9, "رفحاء", "Rafha", "n", "s", 5],
  ["jizan", 266.6, 556.8, "جازان", "Jizan", "s", "e", -2],
  ["samtah", 279.3, 566.7, "صامطة", "Samtah", "s", "s", 14],
  ["najran", 318.3, 536.2, "نجران", "Najran", "s", "s", 5],
  ["bisha", 268.2, 449.5, "بيشة", "Bisha", "s", "s", 5],
];
// ---------- Power path, pp. 11 to 14
// [id, Arabic, English, Arabic note, English note, product line or '', brand, photo, 1 = outside our scope]
const PATH = [
  [
    "grid",
    "شبكة المرافق",
    "Utility network",
    "شبكة الجهد المتوسط التي تصل بالطاقة إلى الموقع.",
    "The medium-voltage network that brings power to the site.",
    "",
    "",
    "pylon",
    1,
  ],
  [
    "cable",
    "كابلات الجهد المتوسط",
    "MV cables",
    "كابلات الجهد المتوسط ووصلاتها ونهاياتها، نوردها ونمددها ونوصلها وفق مواصفات المشروع.",
    "MV cables, joints and terminations, supplied, laid and connected to the project specification.",
    "0:3",
    "Bahra Cables",
    "cable",
  ],
  [
    "rmu",
    "وحدة RMU",
    "Ring main unit",
    "مفاتيح جهد متوسط مدمجة لشبكات التوزيع الثانوية: تبديل حلقي ومغذيات محولات.",
    "Compact MV switchgear for secondary distribution networks: ring switching and transformer feeders.",
    "0:0",
    "Ormazabal",
    "rmu",
  ],
  [
    "tx",
    "المحول",
    "MV/LV interface",
    "نقطة تنسيق مع شركة الكهرباء والمقاولين الآخرين، وليست ضمن نطاق أعمالنا.",
    "A coordination point with the utility and other trades. It is not part of our scope.",
    "",
    "",
    "tx",
    1,
  ],
  [
    "mdb",
    "لوحة التوزيع الرئيسية",
    "LV switchgear, MDB",
    "تستقبل التغذية القادمة بالجهد المنخفض وتوزعها على الدوائر الرئيسية في المبنى.",
    "Receives the incoming LV supply and distributes it to the building’s main circuits.",
    "0:1",
    "spec",
    "lv",
  ],
  [
    "smdb",
    "اللوحة الفرعية SMDB",
    "Sub-main board",
    "توزع الطاقة على الأدوار أو المناطق أو المعدات الكبيرة.",
    "Distributes power to floors, zones or major plant.",
    "0:2",
    "spec",
    "lv",
  ],
  [
    "db",
    "اللوحة النهائية DB",
    "Final board",
    "تغذي الدوائر النهائية: الإنارة والقوى الصغيرة والمعدات.",
    "Feeds the final circuits: lighting, small power and equipment.",
    "0:2",
    "spec",
    "db",
  ],
  [
    "lamp",
    "الإنارة وDALI",
    "Lighting & DALI",
    "وحدات إنارة وتحكم DALI قابل للعنونة، وتحكم KNX بالمشاهد والإشغال.",
    "Lighting fixtures, addressable DALI control, and KNX scene and occupancy control.",
    "0:6",
    "Polight, AVE",
    "light",
  ],
  [
    "sock",
    "الأفياش وKNX",
    "Wiring devices",
    "مفاتيح ومقابس وملحقات وتحكم KNX ومواد التأسيس الكهربائية.",
    "Switches, sockets, accessories, KNX controls and first-fix electrical materials.",
    "0:5",
    "AVE",
    "wiring",
  ],
  [
    "elv",
    "تغذية التيار المنخفض",
    "ELV / ICT power",
    "الطاقة التي تعمل عليها أنظمة السلامة والأمن والشبكات والتحكم في المبنى.",
    "The power that runs the building’s safety, security, network and control systems.",
    "div",
    "",
    "rack",
  ],
  [
    "meter",
    "القياس والمراقبة والتحكم",
    "Monitoring and control",
    "قياس الاستهلاك حسب المبنى أو الدور أو المستأجر، مع SCADA وBMS وDALI وKNX.",
    "Consumption data by building, floor or tenant, with SCADA, BMS, DALI and KNX.",
    "0:7",
    "proj",
    "meter",
  ],
];
let pn = 2;
// One station of the path. Stations the power has already reached are lit
const node = (k) => {
  const n = PATH[k];
  return `<li class="${n[8] ? "off " : ""}${k <= pn ? "lit" : ""}"><button data-node="${k}" aria-pressed="${k === pn}"><span class="pw__p"><img src="assets/path/${n[7]}.webp" alt=""></span><span class="pw__t">${t(n[1], n[2])}${n[8] ? `<span class="vh">${t("خارج نطاق أعمالنا", "Outside our scope")}</span>` : ""}</span></button></li>`;
};
// The picture and text of the chosen station. Pictures have no background, so they follow the light or dark theme
const nodeInfo = () => {
  const n = PATH[pn];
  return `<figure><img src="assets/path/${n[7]}.webp" alt=""></figure><div><div><h3>${t(n[1], n[2])}</h3><p>${t(n[3], n[4])}</p>${n[6] ? `<p class="bnd"><b>${t("العلامة", "Brand")}</b> ${V[n[6]] ? br(n[6]) : `<bdi>${n[6]}</bdi>`}</p>` : ""}</div>${n[5] ? (n[5] === "div" ? `<a class="ps-btn ps-btn--primary" href="#/products/2">${t("أنظمة التيار المنخفض", "Low-current systems")}</a>` : `<button class="ps-btn ps-btn--primary" data-add="${n[5]}">${t("أضف لطلب العرض", "Add to quote")}</button>`) : `<span class="offt">${t("خارج نطاق أعمالنا", "Outside our scope")}</span>`}</div>`;
};
const powerPath = () =>
  `<section class="pw"><div class="wrap">${hd(t("من وحدة الجهد المتوسط إلى آخر دائرة", "From the ring main unit to the final circuit"), t("اختر أي محطة لترى ما نورّده ونركّبه عندها.", "Choose any station to see what we supply and install there."))}<div class="pw__b"><div class="pw__n"><ol>${PATH.map((n, k) => node(k)).join("")}</ol></div><div class="pw__i" id="pwi">${nodeInfo()}</div></div></div></section>`;
// Shows the station the visitor chose
const pwLit = () =>
  document.querySelectorAll(".pw__n li").forEach((e, k) => {
    e.classList.toggle("lit", k <= pn);
    e.firstElementChild.setAttribute("aria-pressed", k === pn);
  });
const pwGo = (k, by) => {
  const o = $("#pwi");
  if (!o) return;
  pn = k;
  pwLit();
  o.setAttribute("aria-live", by ? "polite" : "off");
  o.innerHTML = nodeInfo();
  const r = $(".pw__n"),
    b = r.querySelector(`[data-node="${k}"]`);
  if (r.scrollWidth > r.clientWidth + 4) {
    const a = b.getBoundingClientRect(),
      c = r.getBoundingClientRect();
    r.scrollBy({ left: a.left + a.width / 2 - c.left - c.width / 2, behavior: calm() ? "auto" : "smooth" });
  }
};

// ---------- Logos, pp. 25 and 41
const CLI = [
  ["neom", "نيوم", "NEOM"],
  ["health", "وزارة الصحة", "Ministry of Health"],
  ["defense", "وزارة الدفاع", "Ministry of Defense"],
  ["sports", "وزارة الرياضة", "Ministry of Sport"],
  ["gaca", "الهيئة العامة للطيران المدني", "GACA"],
  ["sidf", "صندوق التنمية الصناعية السعودي", "SIDF"],
  ["tourism", "الهيئة السعودية للسياحة", "Saudi Tourism Authority"],
  ["amaala", "أمالا", "AMAALA"],
  ["interior", "وزارة الداخلية", "Ministry of Interior"],
  ["aramco", "أرامكو السعودية", "Saudi Aramco"],
  ["stc", "stc", "stc"],
  ["water", "شركة المياه الوطنية", "National Water Company"],
  ["modon", "مدن", "MODON"],
  ["riyadh-mun", "أمانة منطقة الرياض", "Riyadh Region Municipality"],
  ["kap-port", "ميناء الملك عبدالعزيز", "King Abdulaziz Port"],
  ["daco", "مطارات الدمام", "Dammam Airports"],
  ["labor", "وزارة العمل والتنمية الاجتماعية", "Ministry of Labor and Social Development"],
  ["military", "المؤسسة العامة للصناعات العسكرية", "Military Industries Corporation"],
  ["naif", "جامعة نايف العربية للعلوم الأمنية", "Naif Arab University"],
  ["najran", "جامعة نجران", "Najran University"],
  ["almaarefa", "جامعة المعرفة", "Almaarefa University"],
  ["falcons", "نادي الصقور السعودي", "Saudi Falcons Club"],
  ["jouf", "أمانة الجوف", "Al-Jouf Municipality"],
  ["altanfeethi", "التنفيذي", "Altanfeethi"],
];
const BRD = [
  ["honeywell", "Honeywell"],
  ["cisco", "Cisco"],
  ["huawei", "Huawei"],
  ["alcatel", "Alcatel-Lucent Enterprise"],
  ["corning", "Corning"],
  ["belden", "Belden"],
  ["hikvision", "Hikvision"],
  ["dahua", "Dahua"],
  ["norden", "Norden"],
  ["kmc", "KMC Controls"],
  ["ikusi", "IKUSI"],
  ["tutondo", "Tutondo"],
  ["televes", "Televes"],
  ["sapling", "Sapling"],
  ["fermax", "Fermax"],
  ["zeta", "Zeta"],
  ["grandstream", "Grandstream"],
  ["ekinex", "Ekinex"],
  ["control4", "Control4"],
  ["tripleplay", "Tripleplay"],
  ["alcad", "Alcad"],
  ["dlink", "D-Link"],
  ["sps", "SPS"],
  ["b3", "B3 International"],
];
// Real size of each logo file, so every logo gets the same visual weight whatever its shape
const LGZ = {
  alcad: [340, 87],
  alcatel: [340, 94],
  almaarefa: [269, 150],
  altanfeethi: [203, 150],
  amaala: [138, 150],
  aramco: [340, 96],
  b3: [118, 150],
  belden: [340, 80],
  cisco: [276, 150],
  control4: [340, 77],
  corning: [340, 55],
  daco: [340, 111],
  dahua: [340, 102],
  defense: [155, 150],
  dlink: [340, 105],
  ekinex: [340, 97],
  falcons: [175, 150],
  fermax: [340, 64],
  gaca: [340, 120],
  grandstream: [325, 150],
  health: [165, 150],
  hikvision: [340, 48],
  honeywell: [340, 67],
  huawei: [147, 150],
  ikusi: [340, 112],
  interior: [150, 150],
  jouf: [129, 150],
  "kap-port": [91, 150],
  kmc: [340, 132],
  labor: [189, 150],
  military: [233, 150],
  modon: [90, 150],
  naif: [340, 128],
  najran: [193, 150],
  neom: [116, 150],
  norden: [340, 62],
  "riyadh-mun": [227, 150],
  sapling: [340, 108],
  sidf: [340, 124],
  sports: [160, 150],
  sps: [253, 150],
  stc: [301, 150],
  televes: [294, 150],
  tourism: [340, 96],
  tripleplay: [340, 58],
  tutondo: [340, 60],
  water: [205, 150],
  zeta: [340, 118],
};
// Each logo has a file for light (-c) and one for dark (-d), in its own colours and without a background. The Naif University logo is too pale in colour, so it uses its one-colour file
const logo = (l) => {
  const z = LGZ[l[0]],
    r = z[0] / z[1],
    h = Math.min(84, Math.sqrt(7600 / r)),
    w = Math.min(168, h * r),
    s = (q) =>
      `<img src="assets/logos/${l[0]}-${l[0] === "naif" ? "m" : q}.webp" class="${q}" width="${z[0]}" height="${z[1]}" alt="${t(l[1], l[2] || l[1])}">`;
  return `<li style="--w:${Math.round(w)}px">${s("c")}${s("d")}</li>`;
};
// Twelve logos at a time, whole and still. The wall turns to the next twelve by itself
const logoRows = (id, L) =>
  `<div class="lw" id="${id}" data-lw>${[L.slice(0, 12), L.slice(12)].map((R, k) => `<ul${k ? "" : ' class="on"'}>${R.map(logo).join("")}</ul>`).join("")}</div>`;
const logoBand = (id, L, h, x, a = "") => `<section class="stripe"${a}>${hd(h, x, "", ctl(id))}<div>${logoRows(id, L)}</div></section>`;
const clients = () =>
  logoBand(
    "cli",
    CLI,
    t("جهات وثقت بنا", "Trusted by institutions"),
    t(
      "جهات حكومية وجامعات ومنشآت صحية وشركات خدمنا مشاريعها.",
      "Government entities, universities, healthcare providers and enterprises whose projects we have served.",
    ),
    ' id="p-k"',
  );

// ---------- Competitive advantages, p. 43
const WHY = [
  ["بدأنا من قطاع الطاقة", "Power-sector heritage", "الهندسة الكهربائية هي نقطة بدايتنا منذ 2014.", "Electrical engineering is where we started in 2014."],
  ["شريك واحد من البداية للنهاية", "One accountable partner", "من التصميم إلى الدعم بفريق واحد.", "One team from design to support."],
  [
    "معدات أصلية من قنوات معتمدة",
    "Genuine, authorised equipment",
    "موزع لكابلات البحرة وشريك معتمد لـ AVE.",
    "Bahra Cables distributor and AVE authorised partner.",
  ],
  ["شهادات تغطي أعمال الكهرباء", "Certified for electrical works", "أربع شهادات ISO سارية.", "Four valid ISO certificates."],
  [
    "خبرة في المنشآت الحرجة",
    "Proven in critical facilities",
    "مستشفيات ومطارات وجامعات ومدن صناعية.",
    "Hospitals, airports, universities and industrial cities.",
  ],
  [
    "شركة سعودية بحضور وطني",
    "Saudi company, national reach",
    "من الجوف إلى جازان، ومن نيوم إلى الشرقية.",
    "From Al-Jouf to Jizan, and NEOM to the Eastern Province.",
  ],
];
// One piece of evidence for each reason, in the same order. All six are stated in the company profile
const WHYN = ["2014", "1", "AVE", "4", "56", "21"];
const why = () =>
  `<section class="wy"><figure><img src="assets/site/hero-power.webp" alt=""><figcaption><h2>${t("لماذا <bdi>Power Source</bdi>", "Why <bdi>Power Source</bdi>")}</h2></figcaption></figure><ul>${WHY.map((w, k) => `<li><b><bdi>${WHYN[k]}</bdi></b><h3>${t(w[0], w[1])}</h3><p>${t(w[2], w[3])}</p></li>`).join("")}</ul></section>`;

// ---------- About page, pp. 4 to 9, 28 to 30, 42, 43
const FACTS = [
  ["الاسم", "Company", "Power Source Co.", "Power Source Co."],
  ["الشكل القانوني", "Legal form", "شركة ذات مسؤولية محدودة", "Limited liability company"],
  ["السجل التجاري", "Commercial registration", "1010535894", "1010535894"],
  ["الرقم الموحد", "Unified number", "7004036351", "7004036351"],
  ["التصنيف", "Classification", "الدرجة الثانية، وزارة البلديات والإسكان", "Grade 2, Ministry of Municipalities and Housing"],
  ["النشاط الأساسي", "Core business", "توزيع الجهد المتوسط والمنخفض والبنية التحتية الكهربائية", "LV/MV power distribution and electrical infrastructure"],
  ["أنظمة الإدارة", "Management systems", "ISO 9001، ISO 14001، ISO 45001، ISO/IEC 27001", "ISO 9001, ISO 14001, ISO 45001, ISO/IEC 27001"],
  ["المقر", "Headquarters", "مبنى 6857، شارع بحر العرب، حي اليرموك، الرياض", "Building 6857, Bahr Al Arab St, Al Yarmouk, Riyadh"],
];
const MIS = [
  ["نخدم تنمية المملكة", "Advance the Kingdom", "حلول طاقة وكهرباء موثوقة للبنية التحتية.", "Reliable power and electrical solutions for infrastructure."],
  ["نتجاوز التوقعات", "Exceed expectations", "إتقان يبني شراكات دائمة.", "Excellence that earns lasting partnerships."],
  ["ندعم كل خطوة", "Support every step", "خدمة سريعة من أول استفسار إلى ما بعد البيع.", "Responsive service from first enquiry to after-sales."],
];
const VAL = [
  ["التميز", "Excellence", "ننفذ وفق المواصفات ونختبر قبل التشغيل.", "We engineer to specification and test before we energise."],
  ["الموثوقية", "Reliability", "طاقة تعمل من اليوم الأول وكل يوم بعده.", "Power that performs on day one and every day after."],
  ["السلامة", "Safety", "أعمال موقع مخططة ومرخّصة وتحت إشراف وفق ISO 45001.", "Planned, supervised and licensed site work under ISO 45001."],
  ["الابتكار", "Innovation", "نتابع كل جديد يقدمه المصنّعون للسوق.", "We stay current with what our manufacturers bring to market."],
  ["الشراكة", "Partnership", "علاقات طويلة مع العملاء والاستشاريين والمصنّعين.", "Long-term relationships with clients, consultants and manufacturers."],
];
const ISO = [
  [
    "ISO 9001:2015",
    "الجودة",
    "Quality",
    "سبتمبر 2027",
    "September 2027",
    "إجراءات موثقة من التقديم إلى التسليم، واعتماد الاستشاري للمواد والمخططات، واختبار وتشغيل وفق المواصفات.",
    "Documented processes from submittal to handover, consultant approval of materials and shop drawings, and testing and commissioning to specification.",
  ],
  [
    "ISO 14001:2015",
    "البيئة",
    "Environment",
    "سبتمبر 2027",
    "September 2027",
    "تحديد الآثار البيئية للتوريد والموقع وضبطها، والتعامل المسؤول مع المواد والمخلفات.",
    "Environmental aspects of supply and site works identified and controlled, with responsible handling of materials and waste.",
  ],
  [
    "ISO 45001:2018",
    "الصحة والسلامة",
    "Health & safety",
    "سبتمبر 2027",
    "September 2027",
    "أعمال كهرباء مخططة وتحت إشراف، بترخيص السلامة من الدفاع المدني وتراخيص الهيئة العليا للأمن الصناعي.",
    "Electrical site work planned and supervised, supported by our Civil Defense safety licence and HCIS activity licences.",
  ],
  [
    "ISO/IEC 27001:2022",
    "أمن المعلومات",
    "Information security",
    "يناير 2028",
    "January 2028",
    "مخططات العملاء وتصاميمهم وبيانات مشاريعهم محمية بنظام إدارة معتمد لأمن المعلومات.",
    "Client drawings, designs and project data protected under a certified information security management system.",
  ],
];
const LIC = [
  ["تصنيف المقاولين، الدرجة الثانية", "Contractor classification, Grade 2", "وزارة البلديات والإسكان", "Ministry of Municipalities and Housing"],
  ["الهيئة السعودية للمقاولين", "Saudi Contractors Authority", "عضو مسجّل", "Registered member"],
  ["الغرفة التجارية", "Chamber of Commerce", "شهادة عضوية", "Membership certificate"],
  ["الزكاة والضريبة", "Zakat, tax and VAT", "شهادة الزكاة والتسجيل في ضريبة القيمة المضافة", "Zakat certificate and VAT registration"],
  ["شهادة السعودة", "Saudization certificate", "وزارة الموارد البشرية", "Ministry of Human Resources"],
  ["الرخصة البلدية (بلدي)", "Municipal licence (Balady)", "رخصة نشاط تجاري", "Commercial activity licence"],
  ["ترخيص السلامة من الدفاع المدني", "Civil Defense safety licence", "سلامة", "Salamah"],
  ["تراخيص أنشطة HCIS", "HCIS activity licences", "الهيئة العليا للأمن الصناعي", "High Commission for Industrial Security"],
  ["شهادة منشآت", "Monsha’at certificate", "الهيئة العامة للمنشآت الصغيرة والمتوسطة", "SME General Authority"],
];
const CONS = [
  [
    "Jacobs Zate",
    "مدينة سدير للصناعة والأعمال (مدن)",
    "Sudair City for Industry & Business (MODON)",
    "مورّد مواد التأسيس الكهربائية",
    "First-fix electrical materials vendor",
    "2017",
    1,
  ],
  [
    "Saudconsult",
    "قصر الأمير خالد الفيصل، جدة، ومكتب التنفيذي، أبها",
    "Prince Khaled Al-Faisal Palace, Jeddah, and Altanfeethi Executive Office, Abha",
    "الأفياش والمفاتيح، والصوت والبيانات، وإنذار الحريق",
    "Wiring devices, sound and data, fire alarm",
    "2018–22",
    1,
  ],
  [
    "Parsons",
    "وجهة أمالا (البحر الأحمر الدولية)",
    "AMAALA Destination (Red Sea Global)",
    "تأهيل مسبق كمورّد لأنظمة التيار المنخفض",
    "Supplier prequalification for ELV systems",
    "2024",
  ],
  [
    "Tanmeiah Engineering Consultancy",
    "مقر نادي الشرق الرياضي، الدلم (وزارة الرياضة)",
    "Al-Sharq Sports Club HQ, Dilam (Ministry of Sport)",
    "النداء العام وإنذار الحريق والكاميرات",
    "PA, fire alarm and CCTV systems",
    "2023",
  ],
  [
    "Ibtikar & Mahara (Prismacircle)",
    "أكاديمية وحضانة صندوق التنمية الصناعية، المركز المالي",
    "SIDF Children’s Academy & Nursery, KAFD",
    "الكاميرات والتحكم في الدخول وBMS",
    "CCTV, access control and BMS",
    "2023",
  ],
  [
    "Khatib & Alami",
    "مشروع مرسية السكني، KAP-1",
    "Murcia housing project, KAP-1",
    "تأهيل مسبق كمورّد لإنذار الحريق",
    "Fire alarm supplier prequalification",
    "2021",
  ],
  [
    "FA Management",
    "جامعة نايف العربية للعلوم الأمنية",
    "Naif Arab University for Security Sciences",
    "إنذار الحريق والتحكم بوحدات مناولة الهواء",
    "Fire alarm and AHU controls",
    "2021",
  ],
  ["Golden Office", "نادي الصقور السعودي", "Saudi Falcons Club", "نظام إدارة المباني", "Building management system", "2021"],
];
const DIR = [
  ["توزيع الطاقة", "Power distribution", "توسع في لوحات الجهد المتوسط والمنخفض.", "Growing in LV/MV switchgear."],
  ["المباني الذكية", "Smart buildings", "تكامل BMS وKNX والإنارة.", "Integrated BMS, KNX and lighting."],
  ["إدارة الطاقة", "Energy management", "قياس ومراقبة وتحكم.", "Metering, monitoring and control."],
  ["شبكات موحدة وآمنة", "Converged, cyber-secure ICT", "شبكات وسحابة وأمن.", "Networking, cloud and security."],
];
const jump = (L) =>
  `<nav class="pdn" aria-label="${t("أقسام الصفحة", "On this page")}"><div>${L.map((l) => `<button data-jump="${l[0]}">${t(l[1], l[2])}</button>`).join("")}</div></nav>`;
// The section links stay in view. The link of the section being read is marked and kept inside the bar
const spy = () => {
  const b = $(".pdn>div"),
    H = $(".head");
  if (!b || !H) return;
  const hb = Math.round(H.getBoundingClientRect().height);
  b.parentNode.style.setProperty("--hb", hb + "px");
  const dock = b.parentNode.getBoundingClientRect().top <= hb + 1;
  b.parentNode.classList.toggle("dock", dock);
  H.classList.toggle("dock", dock);
  const fade = () => b.classList.toggle("more", b.scrollWidth - b.clientWidth - Math.abs(b.scrollLeft) > 4);
  fade();
  if (!b.fade) {
    b.fade = 1;
    b.addEventListener("scroll", fade, { passive: true });
  }
  const L = [...b.children];
  let c = null;
  L.forEach((x) => {
    const e = x.dataset.div ? +x.dataset.div === dvk && x : document.getElementById(x.dataset.jump);
    if (e === x || (e && e.getBoundingClientRect().top < innerHeight * 0.4)) c = x;
  });
  if (b.now === c) return;
  b.now = c;
  L.forEach((x) => (x === c ? x.setAttribute("aria-current", "true") : x.removeAttribute("aria-current")));
  if (typeof mark === "function") mark();
  if (c && b.scrollWidth > b.clientWidth) {
    const r = c.getBoundingClientRect(),
      q = b.getBoundingClientRect();
    b.scrollBy({ left: r.left + r.width / 2 - q.left - q.width / 2, behavior: calm() ? "auto" : "smooth" });
  }
};
const tbl = (H, R) =>
  `<div class="tb"><table><thead><tr>${H.map((h) => `<th scope="col">${h}</th>`).join("")}</tr></thead><tbody>${R.map((r) => `<tr>${r.map((c, k) => (k ? `<td data-l="${H[k]}">${c}</td>` : `<th scope="row">${c}</th>`)).join("")}</tr>`).join("")}</tbody></table></div>`;
// The chosen milestone
let st = 0;
const STP = ["rmu", "design", "install", "cable", "meter", "cert", "rack", "tower"];
const STT = [
  ["التأسيس", "Founded"],
  ["السجل التجاري", "Commercial registration"],
  ["اعتماد مدينة سدير", "Sudair City approval"],
  ["كابلات البحرة", "Bahra Cables"],
  ["اعتماد Saudconsult", "Saudconsult approval"],
  ["التصنيف وشهادات ISO", "Classification and ISO"],
  ["أمن المعلومات", "Information security"],
  ["56 مشروعاً مرجعياً", "56 reference projects"],
];
// The milestones move on by themselves, one every 4.6 seconds. After the visitor chooses one, that one stays longer
const auto = {};
const values = () =>
  `<section class="wrap a3" id="a-va">${hd(t("قيمنا", "Our values"))}<dl>${VAL.map((v, k) => `<div><dt>${t(v[0], v[1])}</dt><dd>${lt(t(v[2], v[3]))}<img src="assets/site/${["firstfix", "mv", "lv", "monitor", "meeting"][k]}.webp" alt=""></dd></div>`).join("")}</dl></section>`;
// Milestones: all the years stand on one line, and the line is lit up to the chosen year
const mstone = (k, by) => {
  const e = $(".a4");
  if (!e) return;
  st = k;
  auto.st = Date.now() + (by ? 14000 : 4600);
  e.querySelectorAll("ol>li").forEach((x, n) => {
    x.classList.toggle("lit", n <= k);
    x.firstElementChild.setAttribute("aria-pressed", n === k);
  });
  e.querySelectorAll("figure img").forEach((x, n) => x.classList.toggle("on", n === k));
  e.querySelectorAll(".a4__t>div").forEach((x, n) => x.classList.toggle("on", n === k));
  const r = e.querySelector(".a4__r"),
    b = e.querySelector(`[data-ms="${k}"]`);
  if (r.scrollWidth > r.clientWidth + 4) {
    const p = b.getBoundingClientRect(),
      c = r.getBoundingClientRect();
    r.scrollBy({ left: p.left + p.width / 2 - c.left - c.width / 2, behavior: calm() ? "auto" : "smooth" });
  }
};
const milestones = () =>
  `<section class="a4" id="a-st"><div>${hd(t("محطاتنا منذ 2014", "Engineered since 2014"))}<div class="a4__r"><ol>${STORY.map((s, k) => `<li${k <= st ? ' class="lit"' : ""}><button data-ms="${k}" aria-pressed="${k === st}"><i aria-hidden="true"></i><b dir="ltr">${s[0]}</b><span>${lt(t(...STT[k]))}</span></button></li>`).join("")}</ol></div><div class="a4__s"><figure aria-hidden="true">${STP.map((n, k) => mdl(n).replace("<img", `<img${k === st ? ' class="on"' : ""}`)).join("")}</figure><div class="a4__t">${STORY.map((s, k) => `<div${k === st ? ' class="on"' : ""}><b dir="ltr">${s[0]}</b><h3>${lt(t(...STT[k]))}</h3><p>${lt(t(s[1], s[2]))}</p></div>`).join("")}</div></div></div></section>`;
setInterval(() => {
  if (calm() || document.hidden || $("dialog[open]") || $(".has.open")) return;
  for (const [q, n, go] of [[".a4", "st", () => mstone((st + 1) % STORY.length)]]) {
    const e = $(q);
    if (!e || Date.now() < (auto[n] || 0)) continue;
    const r = e.getBoundingClientRect();
    if (r.bottom < 240 || r.top > innerHeight - 240 || e.querySelector(":focus-visible")) continue;
    if (!auto[n]) {
      auto[n] = Date.now() + 4600;
      continue;
    }
    go();
  }
}, 300);
// Approved submittal, or supplier prequalification, with its year
const cSt = (c) =>
  `<div class="cn__s"><span class="ps-status ps-status--${/prequal/i.test(c[4]) ? "info" : "ok"}">${/prequal/i.test(c[4]) ? t("تأهيل مسبق", "Prequalified") : t("معتمد", "Approved")}</span><bdi dir="ltr">${c[5]}</bdi></div>`;
// Model shown with each consultant, by the kind of project
const CPIC = ["j20", "j15", "f2", "j4", "k0", "j24", "j10", "k3"];
const about = () =>
  heroShow("about") +
  jump([
    ["a-co", "الشركة", "Company"],
    ["a-vm", "الرؤية والقيم", "Vision and values"],
    ["a-st", "المحطات", "Milestones"],
    ["a-ld", "القيادة", "Leadership"],
    ["a-ct", "الشهادات والتراخيص", "Certificates and licences"],
    ["a-cn", "اعتمادات الاستشاريين", "Consultant approvals"],
  ]) +
  `
<section class="wrap a1" id="a-co"><div class="a1__g"><figure><img src="assets/site/voltage.webp" alt=""><blockquote>${t("طاقة مصممة وفق المواصفات، ومركّبة بشكل صحيح من أول مرة، ومدعومة لسنوات بعد التشغيل.", "Power engineered to specification, installed right the first time and supported long after energisation.")}</blockquote></figure><div class="a1__t"><h2>${t("الشركة في سطور", "Power Source at a glance")}</h2><p>${t("شركة سعودية تأسست في الرياض عام 2014 لتكامل أنظمة الإمداد الكهربائي لقطاع الطاقة.", "A Saudi company, founded in Riyadh in 2014 to integrate electrical supply systems for the power sector.")}</p><p>${t("من الجهد المتوسط إلى آخر دائرة، ومعها أنظمة السلامة والأمن والشبكات وأتمتة المباني.", "From medium voltage to the final circuit, with safety, security, ICT and building automation.")}</p><h3>${t("نخدم", "We serve")}</h3><ul>${[
    ["الوزارات", "Ministries"],
    ["المستشفيات", "Hospitals"],
    ["الجامعات", "Universities"],
    ["المطارات", "Airports"],
    ["المدن الصناعية", "Industrial cities"],
  ]
    .map((x) => `<li>${t(...x)}</li>`)
    .join("")}</ul></div></div><dl>${[4, 5, 6, 7, 0, 1, 2, 3]
    .map((k) => FACTS[k])
    .map((f) => `<div><dt>${t(f[0], f[1])}</dt><dd>${f[2] === f[3] ? `<bdi>${f[2]}</bdi>` : lt(t(f[2], f[3]))}</dd></div>`)
    .join("")}</dl></section>
<section class="wrap a2" id="a-vm"><div class="a2__v"><div><h2>${t("رؤيتنا", "Our vision")}</h2><p>${t("أن نكون جهة تكامل أنظمة رائدة ومقدّرة في المنطقة، في كل مجال نعمل فيه.", "To be acknowledged and esteemed as a premier systems integrator within the region, across our chosen fields of expertise.")}</p></div>${prj("j22")}</div><div class="ms"><figure><img src="assets/site/hero-cam.webp" alt=""></figure><div><h2>${t("رسالتنا", "Our mission")}</h2><ul>${MIS.map((m) => `<li><h3>${t(m[0], m[1])}</h3><p>${t(m[2], m[3])}</p></li>`).join("")}</ul></div></div></section>
${values()}
${milestones()}
<section class="ld" id="a-ld"><div class="wrap">${hd(t("قيادة هندسية", "Led by experience"))}${org()}</div></section>
<section class="wrap ct" id="a-ct">${hc(t("شهادات وتراخيص", "Certified, licensed, qualified"), t("توريد وتركيب مواد الجهد المتوسط والمنخفض، مع أنظمة التحكم والأنظمة المتخصصة.", "Supply and installation of LV/MV electrical materials, with control and specialised systems."))}<ul class="ct__i">${ISO.map((s) => `<li><div class="ct__s"><svg viewBox="0 0 200 200" aria-hidden="true"><circle class="f" cx="100" cy="100" r="82"/><circle class="k" cx="100" cy="100" r="92"/><circle class="l" cx="100" cy="100" r="74"/></svg><h3><small>${s[0].startsWith("ISO/IEC") ? "ISO/IEC" : "ISO"}</small><bdi dir="ltr">${s[0].match(/\d+/)[0]}</bdi></h3></div><b>${t(s[1], s[2])}</b><span>${t("سارية حتى " + s[3], "Valid to " + s[4])}</span></li>`).join("")}</ul><p class="ct__n">${lt(t("شهادات ISO صادرة عن ARS Assessment Private Limited باعتماد UAF، العضو في IAF. النسخ متاحة عند الطلب.", "ISO certificates issued by ARS Assessment Private Limited under UAF accreditation (IAF member). Copies available on request."))}</p><dl class="ct__l">${LIC.map((l, k) => `<div><dt>${k ? lt(t(l[0], l[1])) : `${t("تصنيف المقاولين", "Contractor classification")}<b>${t("الدرجة الثانية", "Grade 2")}</b>`}</dt><dd>${t(l[2], l[3])}</dd></div>`).join("")}</dl></section>
<section class="wrap a6" id="a-cn">${hd(t("معتمدون لدى كبار الاستشاريين", "Approved by leading consultants"), "", "", ctl("cns"))}${crs(
    "cns",
    CONS.map((c, k) => `<li>${prj(CPIC[k])}<div>${cSt(c)}<h3><bdi>${c[0]}</bdi></h3><p>${lt(t(c[1], c[2]))}</p><p><b>${lt(t(c[3], c[4]))}</b></p></div></li>`),
    "p3",
  )}</section>
${why()}
<section class="wrap a8">${hd(t("إلى أين نتجه", "Our direction"))}<ul>${DIR.map((d, k) => `<li>${mdl(["rmu", "bms", "meter", "fw"][k])}<div><h3>${t(d[0], d[1])}</h3><p>${lt(t(d[2], d[3]))}</p></div></li>`).join("")}</ul></section>${callus()}`;

// ---------- Services additions, pp. 27 and 31
const CAP = [
  [
    "المناقصات والتسعير",
    "Tendering & estimation",
    "عروض فنية ومالية مطابقة، ومنها المناقصات الحكومية عبر منصة اعتماد.",
    "Compliant technical and commercial offers, including government tenders through Etimad.",
  ],
  [
    "المكتب الفني",
    "Technical office",
    "تصاميم ومخططات تنفيذية وتقديمات مواد ومخططات «كما نُفّذ».",
    "Designs, shop drawings, material submittals and as-built documentation for consultant approval.",
  ],
  [
    "المشتريات المعتمدة",
    "Authorised procurement",
    "شراء من المصنّع أو موزعه المعتمد، بمنتجات أصلية وضمان المصنّع.",
    "Purchasing through manufacturer and authorised-distributor channels, with genuine products and warranty.",
  ],
  [
    "الخدمات اللوجستية",
    "Logistics",
    "إدارة داخلية تنسق توصيل المواد إلى مواقع المشاريع.",
    "An in-house department coordinating material deliveries to project sites.",
  ],
  [
    "إدارة المشاريع",
    "Project management",
    "مدير حساب مخصص وتقارير تقدم ونقطة مسؤولية واحدة.",
    "Dedicated account management, progress reporting and a single point of responsibility.",
  ],
  [
    "ما بعد البيع والصيانة",
    "After-sales & maintenance",
    "دعم الضمان وعقود صيانة ودعم بعد التسليم.",
    "Warranty support, maintenance and support contracts after handover.",
  ],
  [
    "المتجر الإلكتروني",
    "Online store",
    "كتالوج منتجات وطلب عروض أسعار للمقاولين والمنشآت والأفراد.",
    "Product catalogue and quote requests for contractors, SMEs and individual buyers.",
  ],
  [
    "سرية المعلومات",
    "Secure information handling",
    "بيانات المشاريع وتصاميم العملاء مُدارة ضمن نظام ISO/IEC 27001.",
    "Project data and client designs managed under the ISO/IEC 27001 system.",
  ],
];
const MKT = [
  [
    "المقاولون الرئيسيون والمطورون",
    "Main contractors & developers",
    "توريد وتركيب كهربائي، وعقود من الباطن، وحزم توريد فقط.",
    "Electrical supply and installation, subcontracts and supply-only packages.",
  ],
  ["الجهات الحكومية وشبه الحكومية", "Government & semi-government", "عقود مباشرة ومناقصات اعتماد.", "Direct contracts and Etimad tenders."],
  ["الاستشاريون", "Consultants", "قوائم المورّدين والتأهيل المسبق والتقديمات المعتمدة.", "Vendor lists, prequalification and approved submittals."],
  ["الشركات والمنشآت", "Enterprises & SMEs", "توريد وصيانة وشراء إلكتروني.", "Supply, maintenance and online purchasing."],
];
const DLV = [
  ["مخططات أحادية الخط ومخططات تنفيذية", "Single-line diagrams and shop drawings"],
  ["تقديمات المواد والتقديمات الفنية", "Material and technical submittals"],
  ["سجلات الاختبار والتشغيل", "Testing and commissioning records"],
  ["مخططات «كما نُفّذ»", "As-built documentation"],
  ["وثائق التدريب والتسليم", "Training and handover documentation"],
];

// ---------- Products additions, pp. 12, 18, 19, 22 to 25
const APP = [
  "",
  ["مستشفيات ووزارات ومطارات وجامعات ومنشآت رياضية والمشاعر", "Hospitals, ministries, airports, universities, sports venues and holy sites"],
  ["مجمعات حكومية ومستشفيات ومطارات وبنوك وأعمال التقنية بالمسجد النبوي", "Government campuses, hospitals, airports, banks and the Prophet’s Mosque IT works"],
  ["جامعات ومستشفيات وأندية رياضية وفنادق وقصور ومنشآت صناعية", "Universities, hospitals, sports clubs, hotels, palaces and industrial facilities"],
  ["مطارات ومستشفيات ومكاتب حكومية وبنوك وفروع تجزئة", "Airports, hospitals, government offices, banks and retail branches"],
  ["مستشفيات وعيادات ومجمعات ومشاريع متعددة الاستخدام", "Hospitals, clinics, campuses and mixed-use developments"],
];
const MFR = [
  ["كابلات القوى والتحكم", "LV/MV power & control cables", "Bahra Cables", "موزع", "Distributor", "2018"],
  [
    "الأفياش وKNX والتحكم بالإنارة",
    "Wiring devices, KNX & lighting control",
    "AVE",
    "معتمدون للمجموعة كاملة في المملكة",
    "Authorised, full range in KSA",
    "2017",
  ],
  ["مفاتيح الجهد المتوسط RMU", "MV switchgear (RMUs)", "Ormazabal", "ضمن سجل مشاريعنا", "Project record", ""],
  ["الوصلات والنهايات", "Cable joints & terminations", "Raychem", "ضمن سجل مشاريعنا", "Project record", ""],
  ["وحدات الإنارة", "Lighting fixtures", "Polight", "ضمن سجل مشاريعنا", "Project record", ""],
  ["لوحات MDB وSMDB وDB", "LV switchgear, MDBs, SMDBs & DBs", "", "حسب المواصفات واعتماد الاستشاري", "Per specification and consultant approval", ""],
];
const GEN = [
  [
    "معدات أصلية",
    "Genuine equipment",
    "من المصنّع أو موزعه المعتمد فقط، ولا نورّد من السوق الموازية.",
    "Manufacturer and authorised-distributor channels only, never grey-market stock.",
  ],
  [
    "معتمدة قبل التوريد",
    "Approved before supply",
    "يعتمد استشاري المشروع تقديمات المواد قبل الشراء.",
    "Material submittals approved by the project consultant before procurement.",
  ],
  [
    "مدعومة بعد التسليم",
    "Backed after handover",
    "ضمان المصنّع وتواصل فني مباشر معه طوال عمر التركيب.",
    "Manufacturer warranty and direct technical escalation for the life of the installation.",
  ],
];
const dash = (x) => x || '<span class="ps-muted">—</span>';
const mkLogo = (n) => {
  const l = BRD.find((x) => x[1] === n);
  return l
    ? logo(l)
        .replace(/^<li style="([^"]*)">/, '<div class="mk1__l" style="$1">')
        .replace("</li>", "</div>")
    : `<div class="mk1__l"><bdi>${n}</bdi></div>`;
};
const makers =
  () => `<section class="mfr">${hd(t("مصنّعون موثوقون وقنوات معتمدة", "Proven manufacturers, authorised channels"))}<ul class="mk1" aria-label="${t("شراكاتنا الحالية", "Current partnerships")}">${PART.map((p) => `<li>${mkLogo(p[0])}<div class="mk1__s"><p>${t(p[1], p[2])}</p>${p[3] ? `<b>${t("منذ", "Since")} <bdi>${p[3]}</bdi></b>` : ""}</div></li>`).join("")}</ul>
<div class="mk2"><img src="${pic("mk/electrical")}" alt=""><div><h3>${t("المنتجات الكهربائية", "Electrical products")}</h3><dl>${MFR.map((m) => `<div><dt>${t(m[0], m[1])}</dt><dd>${m[2] ? `<bdi>${m[2]}</bdi>` : ""}<span>${t(m[3], m[4])}</span></dd></div>`).join("")}</dl></div></div>
<div class="mk3"><div class="hd"><div><h3>${t("علامات نعمل بها", "Brands we work with")}</h3></div>${ctl("mkr")}</div>${logoRows("mkr", BRD)}</div>
<ul class="mk4">${GEN.map((m) => `<li><h3>${t(m[0], m[1])}</h3><p>${t(m[2], m[3])}</p></li>`).join("")}</ul></section>`;

// ---------- Projects additions, pp. 34 to 38
const LAND = [
  [
    "fiber",
    "المسجد النبوي",
    "The Prophet’s Mosque",
    "الرئاسة العامة لشؤون الحرمين",
    "General Presidency for the Two Holy Mosques",
    "أعمال تقنية المعلومات للمبنى الجنوبي ومكتبة كتاب الزوار، وكبائن الترجمة الشرفية. قيد التنفيذ.",
    "IT works for the Southern Building and the Visitors’ Book Library, and honorary translation booths. Ongoing.",
  ],
  [
    "nurse",
    "الرعاية الصحية",
    "Healthcare",
    "وزارة الصحة، مستشفى ينبع",
    "Ministry of Health, Yanbu Hospital",
    "تسعة مشاريع مستشفيات وعيادات، منها أعمال كهرباء لمستشفى 100 سرير وأعمال كهروميكانيكية بمستشفى ينبع.",
    "Nine hospital and clinic projects, including electricity works for a 100-bed hospital and electromechanical works at Yanbu Hospital.",
  ],
  [
    "mv",
    "الوجهات الوطنية",
    "National destinations",
    "نيوم، البحر الأحمر، الدرعية، مسك",
    "NEOM, Red Sea, Diriyah, Misk",
    "أعمال موقع DS-MV-01 في معسكر نيوم 2، وأنظمة لمشاريع البحر الأحمر والدرعية ومسك.",
    "DS-MV-01 site work at NEOM Camp 2 and systems for the Red Sea, Diriyah and Misk developments.",
  ],
  [
    "sign",
    "الطيران المدني",
    "Civil aviation",
    "الهيئة العامة للطيران المدني",
    "General Authority of Civil Aviation",
    "أنظمة متخصصة لمرافق الهيئة ومطاري رفحاء والأمير عبدالمحسن بن عبدالعزيز.",
    "Specialised systems for GACA facilities and for Rafha and Prince Abdulmohsen bin Abdulaziz airports.",
  ],
  [
    "videowall",
    "التجزئة والمالية",
    "Retail & finance",
    "مجموعة العثيم، بنك الرياض",
    "Al-Othaim Group, Riyadh Bank",
    "أنظمة متخصصة لفروع العثيم ومختبرات بنك الرياض الجديدة.",
    "Specialised systems for Al-Othaim branches and the new Riyadh Bank laboratories.",
  ],
];
const CASE = [
  [
    "cctv",
    "أكاديمية وحضانة صندوق التنمية الصناعية، المركز المالي",
    "SIDF Children’s Academy & Nursery, KAFD",
    "أنظمة أمن وإدارة مبانٍ للأكاديمية والحضانة في مركز الملك عبدالله المالي.",
    "Security and building-management systems for the academy and nursery at King Abdullah Financial District.",
    "صندوق التنمية الصناعية السعودي",
    "Saudi Industrial Development Fund",
    "Ibtikar & Mahara (Prismacircle)",
    "الرياض",
    "Riyadh",
    0,
    2023,
    "كاميرات (Hanwha)، تحكم في الدخول (Tyco)، BMS (Honeywell)",
    "CCTV (Hanwha), access control (Tyco), BMS (Honeywell)",
  ],
  [
    "pa",
    "مقر نادي الشرق الرياضي، الدلم",
    "Al-Sharq Sports Club Headquarters, Dilam",
    "أنظمة السلامة والنداء العام لاستكمال مقر النادي.",
    "Life-safety and public-address systems for the completion of the club’s headquarters.",
    "وزارة الرياضة",
    "Ministry of Sport",
    "Tanmeiah Engineering Consultancy",
    "الدلم",
    "Dilam",
    1,
    2023,
    "نداء عام (Honeywell Variodyn)، إنذار حريق (Farenhyt)، كاميرات",
    "PA (Honeywell Variodyn), fire alarm (Farenhyt), CCTV",
  ],
  [
    "fire-call",
    "جامعة نايف العربية للعلوم الأمنية",
    "Naif Arab University for Security Sciences",
    "إنذار الحريق والتحكم بوحدات مناولة الهواء لبهو الفندق وتأهيل المبنى D.",
    "Fire alarm works and air-handling-unit controls for the hotel lobby and Block D rehabilitation.",
    "جامعة نايف العربية للعلوم الأمنية",
    "Naif Arab Univ. for Security Sciences",
    "FA Management",
    "الرياض",
    "Riyadh",
    0,
    2021,
    "إنذار حريق (Honeywell Farenhyt)، تحكم AHU (KMC)",
    "Fire alarm (Honeywell Farenhyt), AHU controls (KMC)",
  ],
  [
    "bms",
    "نادي الصقور السعودي",
    "Saudi Falcons Club",
    "نظام إدارة مبانٍ اعتمده استشاري المشروع دون ملاحظات.",
    "Building management system, approved without comment by the project consultant.",
    "نادي الصقور السعودي",
    "Saudi Falcons Club",
    "Golden Office",
    "",
    "",
    0,
    2021,
    "نظام إدارة المباني (KMC Controls)",
    "Building management system (KMC Controls)",
  ],
  [
    "monitor",
    "كلية الآداب والعلوم للبنات، جامعة نجران",
    "Najran University, Female Arts & Science Faculty",
    "نظام إدارة المباني لمجمع الكلية، ضمن أعمال إنذار الحريق والتحكم للجامعة.",
    "Building management system for the faculty complex, part of our fire-alarm and controls work for the university.",
    "جامعة نجران",
    "Najran University",
    "East Center",
    "نجران",
    "Najran",
    0,
    2020,
    "نظام إدارة المباني (KMC Controls)",
    "Building management system (KMC Controls)",
  ],
  [
    "house",
    "قصر الأمير خالد الفيصل، أبحر الشمالية، جدة",
    "Prince Khaled Al-Faisal Palace, North Obhur, Jeddah",
    "حزمة تيار منخفض لمجمع قصر خاص، من التمديدات المهيكلة إلى الصوت والتحكم بالإنارة.",
    "Low-current package for a private palace compound, from structured data cabling to sound and KNX lighting control.",
    "مجمع الأمير خالد الفيصل",
    "Prince Khaled Al-Faisal Compound",
    "Saudconsult",
    "جدة",
    "Jeddah",
    0,
    2018,
    "صوت (Tutondo)، بيانات (Cisco)، تحكم KNX بالإنارة (AVE)",
    "Sound (Tutondo), data (Cisco), KNX lighting control (AVE)",
  ],
];
const FAC = [
  [
    "المدن الصناعية والمرافق",
    "Industrial cities & utilities",
    "مواد التأسيس الكهربائية، وSCADA ومراقبة مرافق الخدمات",
    "First-fix electrical materials, SCADA and monitoring for utility facilities",
    "اعتماد مدن (Jacobs Zate)، محطة رفع المياه بسدير (20)",
    "MODON vendor approval (Jacobs Zate), Sudair water lifting station (20)",
  ],
  [
    "الرعاية الصحية",
    "Healthcare",
    "أعمال كهربائية وكهروميكانيكية",
    "Electrical and electromechanical works",
    "مستشفى 100 سرير (27)، مستشفى ينبع (33)",
    "100-bed hospital (27), Yanbu Hospital (33)",
  ],
  ["الوجهات والتطوير", "Destinations & developments", "أعمال موقع للجهد المتوسط", "MV site works", "معسكر نيوم 2 (28)", "NEOM Camp 2 (28)"],
  ["التجاري والضيافة", "Commercial & hospitality", "الإنارة والتحكم بها", "Lighting and lighting control", "النوفاتيل جازان (21)", "El Novatel Jizan (21)"],
  [
    "السكني والقصور",
    "Residential & palaces",
    "الأفياش والمفاتيح وتحكم KNX بالإنارة",
    "Wiring devices and KNX lighting control",
    "مجمع الأمير خالد الفيصل (15)، ضاحية الملك عبدالله (24)",
    "Prince Khaled Al-Faisal Compound (15), King Abdullah Suburb (24)",
  ],
  [
    "المصانع والمستودعات",
    "Factories & warehouses",
    "أعمال تأهيل وتطوير",
    "Rehabilitation and development works",
    "مصنع SAK (38)، مستودع أفالون (17)",
    "SAK Factory (38), Avalon Warehouse (17)",
  ],
];
const SDESC = {
  gov: [
    "وزارات وإمارات وأمانات ومنشآت دفاعية، من الجوف إلى جازان والمنطقة الشرقية.",
    "Ministries, emirates, municipalities and defence facilities, from Al-Jouf to Jizan and the Eastern Province.",
  ],
  health: [
    "تسعة مشاريع مستشفيات وعيادات، منها أعمال كهرباء لمستشفى 100 سرير وأعمال كهروميكانيكية بمستشفى ينبع.",
    "Nine hospital and clinic projects, including electrical works for a 100-bed hospital and electromechanical works at Yanbu Hospital.",
  ],
  edu: ["جامعات الملك سعود ونايف العربية ونجران والمعرفة.", "King Saud, Naif Arab, Najran, Almarifa and Knowledge universities."],
  trans: [
    "مرافق الطيران المدني ومطارات رفحاء وجازان والأمير عبدالمحسن بن عبدالعزيز، وميناء الملك عبدالعزيز.",
    "GACA facilities and airports at Rafha, Jizan and Prince Abdulmohsen bin Abdulaziz, plus King Abdulaziz Port.",
  ],
  ind: ["مرافق المدن الصناعية ومصانع ومستودعات في سدير والدمام.", "Industrial-city utilities, factories and warehouses in Sudair and Dammam."],
  dest: ["نيوم ومشروع البحر الأحمر والدرعية ومسك.", "NEOM, the Red Sea Project, Diriyah and Misk developments."],
};
const ELEC = [
  [
    "نطاق الجهد المتوسط",
    "Medium-voltage scope",
    [
      [
        "التوريد",
        "Supply",
        "وحدات RMU وكابلات وملحقات من قنوات معتمدة، مع تقديمات المواد للاستشاري.",
        "RMUs, MV cables and accessories through authorised channels, with material submittals for consultant approval.",
      ],
      [
        "التركيب",
        "Installation",
        "تثبيت المفاتيح وتمديد الكابلات ووصلها وإنهاؤها بفرق مدربة.",
        "Setting of switchgear, cable laying, jointing and termination by trained crews.",
      ],
      ["الاختبار والتشغيل", "Testing & commissioning", "وفق مواصفات المشروع مع تسجيل النتائج.", "To the project specification, with recorded results."],
      ["مرجع", "Reference", "أعمال موقع DS-MV-01، معسكر نيوم 2 (المشروع 28، مكتمل)", "DS-MV-01 site work, NEOM Camp 2 (project 28, completed)"],
    ],
  ],
  [
    "لوحات الجهد المنخفض",
    "Low-voltage boards",
    [
      ["MDB", "MDB", "تستقبل التغذية وتوزعها على الدوائر الرئيسية.", "Receives the incoming LV supply and distributes it to the main circuits."],
      ["SMDB", "SMDB", "توزع الطاقة على الأدوار أو المناطق أو المعدات الكبيرة.", "Distributes power to floors, zones or major plant."],
      ["DB", "DB", "تغذي الإنارة والقوى الصغيرة والمعدات.", "Feeds lighting, small power and equipment."],
      ["مراجع", "References", "مستشفى 100 سرير (27)، مستشفى ينبع (33)", "100-bed hospital (27), Yanbu Hospital (33)"],
    ],
  ],
  [
    "إدارة الطاقة",
    "Energy management",
    [
      ["القياس", "Metering", "بيانات استهلاك حسب المبنى أو الدور أو المستأجر.", "Consumption data by building, floor or tenant."],
      [
        "SCADA",
        "SCADA",
        "مراقبة مرافق الخدمات، نُفذت في محطة رفع المياه بسدير.",
        "Supervisory monitoring, delivered at the Sudair Industrial City water lifting station.",
      ],
      ["DALI وKNX", "DALI and KNX", "تحكم بالإنارة حسب الجدول أو الإشغال أو المشهد.", "Scheduled, occupancy-based and scene-based lighting control."],
      ["BMS", "BMS", "مراقبة مركزية للتكييف والإنارة والطاقة.", "Central monitoring of HVAC, lighting and energy."],
    ],
  ],
];
const elec = () =>
  `<div class="el">${ELEC.map((e) => `<section><h3>${t(e[0], e[1])}</h3><dl>${e[2].map((r) => `<div><dt>${lt(t(r[0], r[1]))}</dt><dd>${lt(t(r[2], r[3]))}</dd></div>`).join("")}</dl></section>`).join("")}</div>`;
const facilities = () =>
  `<section class="wrap g3" id="p-f">${hd(t("حلول كهربائية للصناعة والتجارة", "Electrical solutions for industry and commerce"))}<ul>${FAC.map((f, k) => `<li><button data-pf="s:${["ind", "health", "dest", "com", "res", "ind"][k]}" data-go>${prj(["j20", "j27", "j28", "j21", "j15", "j38"][k])}<span><b>${t(f[0], f[1])}</b>${t(f[2], f[3])}</span></button></li>`).join("")}</ul></section>`;

// ============================== Leadership ==============================
/* Leadership organisation chart. Source: company profile, organisation chart Rev 00.
   photo: optional path such as 'assets/people/ceo.webp'. Leave '' and the card shows the drawing of the job (OART). */
const ORG = [
  {
    id: "chair",
    n: ["م. عبدالعالي العجمي", "Eng. Abdulali Al‑Ajmi"],
    r: ["رئيس مجلس الإدارة", "Chairman"],
    d: ["يرأس مجلس الإدارة، ويتبعه الرئيس التنفيذي.", "Chairs the company, with the Chief Executive Officer reporting to the chair."],
    photo: "",
  },
  {
    id: "ceo",
    n: ["م. الجعفري حسن", "Eng. Aljaafary Hasan"],
    r: ["الرئيس التنفيذي", "Chief Executive Officer"],
    d: [
      "تتبعه مباشرة ثلاث إدارات رئيسية، والمالية، والإدارات المساندة.",
      "Three main departments, finance and the support departments report directly to the CEO.",
    ],
    photo: "",
  },
  {
    id: "fin",
    dep: ["المالية والحسابات", "Finance & Accounts"],
    r: ["تتبع الرئيس التنفيذي", "Reports to the CEO"],
    d: ["الإدارة المالية وحسابات الشركة والعلاقة مع البنوك.", "Company finance, accounts and banking."],
    t: [
      ["مدير البنوك", "Banks Manager"],
      ["رئيس الحسابات", "Accounting Chief"],
      ["محاسب أول", "Senior Accountant"],
      ["محاسب مالي أول", "Sr. Financial Accountant"],
    ],
  },
  {
    id: "sales",
    dep: ["المبيعات", "Sales"],
    n: ["م. خالد جوزي", "Eng. Khaled Gozzy"],
    r: ["مدير المبيعات", "Sales Manager"],
    d: ["المبيعات والتنسيق والمشتريات، من الاستفسار إلى الطلب.", "Sales, coordination and purchasing, from enquiry to order."],
    t: [
      ["مندوب مبيعات", "Sales Person"],
      ["منسق مبيعات", "Sales Coordinator"],
      ["مسؤول مشتريات", "Purchasing Officer"],
    ],
    photo: "",
  },
  {
    id: "low",
    dep: ["التيار المنخفض", "Low Current"],
    n: ["م. أحمد مصطفى", "Eng. Ahmed Mostafa"],
    r: ["مدير التيار المنخفض", "Low Current Director"],
    d: [
      "السلامة والأمن والصوتيات وBMS وأنظمة المرافق، مع مهندسي التشغيل والأمن والمكتب الفني.",
      "Safety, security, AV, BMS and facility systems, with operation, security and technical office engineers.",
    ],
    t: [
      ["مهندس تشغيل", "Operation Engineer"],
      ["مهندس أمن", "Security Engineer"],
      ["مهندسا مكتب فني", "Technical Office Engineers (2)"],
    ],
    photo: "",
  },
  {
    id: "ict",
    dep: ["تقنية المعلومات", "ICT"],
    n: ["م. عبدالله فراج", "Eng. Abdullah Farrag"],
    r: ["مدير تقنية المعلومات", "ICT Director"],
    d: ["الشبكات والأمن السيبراني والسحابة والدعم، مع مهندس المكتب الفني.", "Networking, cyber security, cloud and support, with a technical office engineer."],
    t: [["مهندس مكتب فني", "Technical Office Engineer"]],
    photo: "",
  },
  {
    id: "sup",
    dep: ["الإدارات المساندة", "Support departments"],
    r: ["تتبع الرئيس التنفيذي", "Reports to the CEO"],
    d: ["الموارد البشرية والخدمات اللوجستية والمناقصات.", "Human resources, logistics and tendering."],
    t: [
      ["الموارد البشرية", "Human Resources"],
      ["الخدمات اللوجستية", "Logistics"],
      ["المناقصات", "Tendering"],
    ],
  },
];
/* One drawing per job. .a = soft fill, .b = solid fill, the rest is line */
const OART = {
  chair:
    '<path class="a" d="M21 8h22a5 5 0 0 1 5 5l-3 23H19l-3-23a5 5 0 0 1 5-5z"/><path d="M21 8h22a5 5 0 0 1 5 5l-3 23H19l-3-23a5 5 0 0 1 5-5zM24 16h16M25 24h14M10 27v9a5 5 0 0 0 5 5M54 27v9a5 5 0 0 1-5 5M7 27h7M50 27h7M32 44v8M18 57l3-4 11-2 11 2 3 4"/><path class="b" d="M15 37h34v3a5 5 0 0 1-5 5H20a5 5 0 0 1-5-5z"/><circle class="b" cx="18" cy="58" r="2.600"/><circle class="b" cx="32" cy="58" r="2.600"/><circle class="b" cx="46" cy="58" r="2.600"/>',
  ceo: '<path class="a" d="M10 56c0-12 9-18 22-18s22 6 22 18z"/><path d="M10 56c0-12 9-18 22-18s22 6 22 18z"/><circle class="a" cx="32" cy="20" r="11"/><circle cx="32" cy="20" r="11"/><path d="m23 39.500 9 7.500 9-7.500"/><path class="b" d="m32 46-3.500 4 3.500 7 3.500-7z"/>',
  fin: '<path class="a" d="M8 50V34h9v16zM22 50V25h9v25z"/><path d="M8 50V34h9v16M22 50V25h9v25M5 50h29"/><path d="m8 22 9-9 7 5 12-11M28 7h8v8"/><ellipse class="b" cx="47" cy="34" rx="10" ry="4.500"/><path d="M37 34v16c0 2.500 4.500 4.500 10 4.500S57 52.500 57 50V34M37 42c0 2.500 4.500 4.500 10 4.500S57 44.500 57 42"/>',
  sales:
    '<path class="a" d="M13 6h26l10 10v42H13z"/><path d="M39 6H13v52h36V36M39 6l10 10M39 6v10h10M21 24h16M21 32h10"/><path d="M20 49c4-7 6-5 5-1s3 3 6-1"/><path class="b" d="m35 46 2-7 17-17 5 5-17 17z"/>',
  low: '<path class="a" d="M8 14h34v15H8z"/><path d="M8 14h34v15H8zM42 17l9-3v15l-9-3M18 29v8h-8M10 32v10"/><circle class="b" cx="16" cy="21.500" r="3"/><path d="M27 21.500h9"/><path class="a" d="M31 46h24l-4 8H35z"/><path d="M29 46h28l-5 8H34zM39 40c2.500-2 5.500-2 8 0M35 36c5-4 11-4 16 0"/>',
  ict: '<path class="a" d="M8 8h24v14H8zM8 22h24v14H8zM8 36h24v14H8z"/><path d="M8 8h24v42H8zM8 22h24M8 36h24M22 15h5M22 29h5M22 43h5M20 50v7h16"/><circle class="b" cx="14" cy="15" r="2.500"/><circle class="b" cx="14" cy="29" r="2.500"/><circle class="b" cx="14" cy="43" r="2.500"/><path d="M32 29h9M49 17v5M49 36v12M44 57h-8"/><circle cx="49" cy="29" r="7"/><circle class="b" cx="49" cy="12" r="5"/><circle class="b" cx="49" cy="53" r="5"/>',
  sup: '<circle class="a" cx="18" cy="15" r="7"/><circle cx="18" cy="15" r="7"/><path d="M6 34c0-7 5-10 12-10s12 3 12 10"/><path class="a" d="M37 9h20v22H37z"/><path d="M37 9h20v22H37zM42 16h10M42 23h7"/><path class="a" d="M9 40h26v13H9z"/><path d="M9 53V40h26v13M35 44h11l8 7v2M9 53h4M23 53h17M50 53h6v-3l-2-2"/><circle class="b" cx="18" cy="54" r="4"/><circle class="b" cx="45" cy="54" r="4"/>',
};
let og = 0;
/* Photo if there is one, else the drawing of the job. The job leads and the name follows. */
const oFace = (o) => {
  const s = o.photo;
  return `<span class="og__f" aria-hidden="true">${s ? `<img src="${s}" alt="">` : `<svg viewBox="0 0 64 64">${OART[o.id]}</svg>`}</span>`;
};
const oJob = (o) => (o.n ? [t(...o.r), t(...o.n)] : [t(...o.dep), t(...o.r)]);
const oNode = (k) => {
  const o = ORG[k],
    [a, b] = oJob(o);
  return `<button class="og__n" data-og="${k}" aria-pressed="${k === og}">${oFace(o)}<span class="og__x"><b>${a}</b><span>${b}</span></span></button>`;
};
const oInfo = () => {
  const o = ORG[og],
    [a, b] = oJob(o);
  return `${oFace(o)}<div><h3>${a}</h3><p class="og__r">${b}</p><p>${lt(t(...o.d))}</p></div>`;
};
const org = () =>
  `<div class="og" data-on="${og}" style="--k:${og - 2}"><div class="og__s"><ul class="og__p"><li class="og__c"><i class="og__v"></i>${oNode(0)}<ul><li class="og__c"><i class="og__v"></i>${oNode(1)}<ul class="og__d"><li class="og__bus" aria-hidden="true"><i></i></li>${[2, 3, 4, 5, 6].map((k) => `<li class="${k === og ? "on" : ""}"><i class="og__v"></i>${oNode(k)}<ul class="og__t">${ORG[k].t.map((x) => `<li>${lt(t(...x))}</li>`).join("")}</ul></li>`).join("")}</ul></li></ul></li></ul></div><div class="og__i" aria-live="polite">${oInfo()}</div></div>`;
const ogSet = (k) => {
  og = k;
  const b = $(".og");
  b.dataset.on = k;
  b.style.setProperty("--k", k - 2);
  b.querySelectorAll("[data-og]").forEach((x) => x.setAttribute("aria-pressed", +x.dataset.og === k));
  b.querySelectorAll(".og__d>li:not(.og__bus)").forEach((x, n) => x.classList.toggle("on", n + 2 === k));
  const f = $(".og__i");
  f.innerHTML = oInfo();
  if (innerWidth <= 900) f.scrollIntoView({ block: "center", behavior: calm() ? "auto" : "smooth" });
};
/* The chart rises from flat once when first seen, then leans slightly with the pointer */
let oio;
const ogStart = (keep) => {
  oio?.disconnect();
  const s = $(".og__s");
  if (!s || calm()) return;
  if (!keep) {
    s.classList.add("flat");
    oio = new IntersectionObserver(
      (e) => {
        if (e[0].isIntersecting) {
          s.classList.remove("flat");
          oio.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    oio.observe(s);
  }
  if (matchMedia("(pointer:fine)").matches) {
    s.addEventListener("pointermove", (e) => {
      const r = s.getBoundingClientRect();
      s.style.setProperty("--px", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
      s.style.setProperty("--py", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
    });
    s.addEventListener("pointerleave", () => {
      s.style.setProperty("--px", 0);
      s.style.setProperty("--py", 0);
    });
  }
};

// ============================== Cart, checkout, order thank you ==============================
// Cart, checkout, payment and confirmation. Prototype: no order is sent and no card data is ever asked for.
// Details typed at checkout stay in memory only. They are never saved to the browser.
let K = { type: "co", ship: "del", pay: "card", v: {} };
const step = (k, n) =>
  `<div class="ps-stepper" role="group" aria-label="${t("الكمية", "Quantity")}"><button data-cq="${k}:-1" aria-label="${t("أنقص", "Decrease")}">−</button><output>${n}</output><button data-cq="${k}:1" aria-label="${t("زد", "Increase")}">+</button></div>`;
const lines = () => Object.entries(S.c).filter(([k]) => by(k)?.p);
const totals = (s, x = "") =>
  `<dl class="tot"><dt>${t("المجموع قبل الضريبة", "Subtotal excl. VAT")}</dt><dd>${money(s / 1.15)}</dd><dt>${t("ضريبة القيمة المضافة 15%", "VAT 15%")}</dt><dd>${money(s - s / 1.15)}</dd>${x}<dt class="g">${t("الإجمالي", "Total")}</dt><dd class="g">${money(s)}</dd></dl>`;
const steps = (n) =>
  `<div class="stp"><ol class="wrap">${[t("السلة", "Cart"), t("البيانات والتوصيل", "Details and delivery"), t("الدفع", "Payment"), t("التأكيد", "Confirmation")].map((x, k) => `<li class="${k < n ? "is-done" : k === n ? "is-now" : ""}"${k === n ? ' aria-current="step"' : ""}><b>${k < n ? i("check") : k + 1}</b><span>${x}</span></li>`).join("")}</ol></div>`;
const quoteBox = () => {
  const q = Object.entries(S.q).filter(([k]) => item(k));
  return q.length
    ? `<section class="qb"><h2>${t("يحتاج عرض سعر", "Needs a quote")}</h2><p class="ps-muted">${t("خارج الدفع. نسعّرها ونرسل لك العرض.", "Not part of the payment. We price these for you.")}</p><ul>${q.map(([k, n]) => `<li>${nm(item(k))}<b class="ps-num">× ${n}</b></li>`).join("")}</ul><button class="ps-btn ps-btn--secondary" data-open>${t("راجع طلب العرض", "Review quote request")}</button></section>`
    : "";
};
const emptyCart = () =>
  `<div class="wrap" style="padding-block:56px"><div class="ps-empty"><b>${t("السلة فارغة", "Your cart is empty")}</b><span class="ps-muted">${t("أضف منتجاً له سعر معلن لتشتريه مباشرة.", "Add a product with a listed price to buy it now.")}</span><a class="ps-btn ps-btn--primary" href="#/store">${t("تصفح المنتجات", "Browse products")}</a></div>${quoteBox()}</div>`;

function cart() {
  const l = lines(),
    c = crumb(`<li aria-current="page">${t("السلة", "Cart")}</li>`);
  if (!l.length) return c + emptyCart();
  return (
    c +
    steps(0) +
    `<div class="wrap ck"><div><div class="ck__h"><h1>${t("سلة المشتريات", "Shopping cart")}</h1><a class="ps-btn ps-btn--quiet" href="#/store">${t("تابع التسوق", "Continue shopping")}</a></div><table class="ct"><thead><tr><th scope="col">${t("المنتج", "Product")}</th><th scope="col">${t("الكمية", "Quantity")}</th><th scope="col">${t("الإجمالي", "Total")}</th></tr></thead><tbody>${l
      .map(([k, n]) => {
        const p = by(k);
        return `<tr><td><div class="ct__p"><a href="#/p/${k}" tabindex="-1" aria-hidden="true">${img(k)}</a><div><a href="#/p/${k}">${nm(p)}</a><span class="ps-code ps-muted">${p.c}</span><div class="ct__a"><button data-toq="${k}">${t("انقل لطلب العرض", "Move to quote")}</button><button data-cq="${k}:0">${t("احذف", "Remove")}</button></div></div></div></td><td data-l="${t("الكمية", "Quantity")}">${step(k, n)}</td><td data-l="${t("الإجمالي", "Total")}"><b>${money(p.p * n)}</b>${n > 1 ? `<small>${money(p.p)} ${t("للقطعة", "each")}</small>` : ""}</td></tr>`;
      })
      .join(
        "",
      )}</tbody></table></div><div class="ck__s"><aside class="sumb"><h2>${t("إجمالي السلة", "Cart total")}</h2>${totals(sum())}<p class="ps-muted">${t("تكلفة التوصيل نؤكدها قبل الشحن حسب المدينة والوزن.", "We confirm the delivery cost before shipping, based on city and weight.")}</p><a class="ps-btn ps-btn--primary ps-btn--lg ps-btn--block" href="#/checkout">${t("إتمام الطلب", "Go to checkout")}</a><button class="ps-btn ps-btn--quiet ps-btn--block" data-toq="*">${t("حوّل السلة لطلب عرض سعر", "Ask for a quote instead")}</button></aside>${quoteBox()}</div></div>`
  );
}

const opt = (g, v, ic, h, p) =>
  `<label class="opt"><input type="radio" name="${g}" value="${v}"${K[g] === v ? " checked" : ""}>${i(ic)}<span><b>${h}</b><small>${p}</small></span></label>`;
const PAY = () => ({
  card: [
    t("بطاقة مدى أو ائتمان", "mada or credit card"),
    t("تنتقل إلى صفحة بوابة الدفع الآمنة بعد تأكيد الطلب.", "You go to the secure payment gateway after placing the order."),
    "card",
  ],
  bank: [
    t("حوالة بنكية", "Bank transfer"),
    t(
      "نرسل بيانات الحساب مع الفاتورة، ونجهز الطلب بعد وصول الحوالة.",
      "We send the account details with the invoice and prepare the order once the transfer arrives.",
    ),
    "bank",
  ],
  po: [
    t("أمر شراء للشركات", "Company purchase order"),
    t("للعملاء المعتمدين. يراجعه فريق المبيعات قبل التأكيد.", "For approved customers. Our sales team reviews it before confirming."),
    "quote",
  ],
});
const shipF = () =>
  K.ship === "del"
    ? `<div class="fg">${fld("k-city", t("المدينة", "City"), { v: K.v["k-city"], ac: "address-level2" })}${fld("k-dist", t("الحي", "District"), { v: K.v["k-dist"], ac: "address-level3" })}${fld("k-str", t("الشارع ورقم المبنى", "Street and building number"), { v: K.v["k-str"], w: 1, ac: "street-address" })}</div>`
    : `<p class="ps-muted">${t("الاستلام من مقر الشركة: مبنى 6857، شارع بحر العرب، حي اليرموك، الرياض. نتصل بك عندما يجهز الطلب.", "Collect from our office: Building 6857, Bahr Al Arab St, Al Yarmouk, Riyadh. We call you when the order is ready.")}</p>`;
const coF = () =>
  K.type === "co"
    ? fld("k-co", t("اسم الشركة", "Company name"), { v: K.v["k-co"], ac: "organization" }) +
      fld("k-vat", t("الرقم الضريبي", "VAT number"), { v: K.v["k-vat"], opt: 1, ltr: 1, im: "numeric" })
    : "";
function checkout() {
  const l = lines(),
    c = crumb(`<li><a href="#/cart">${t("السلة", "Cart")}</a></li><li aria-current="page">${t("إتمام الطلب", "Checkout")}</li>`);
  if (!l.length) return c + emptyCart();
  const v = K.v;
  return (
    c +
    steps(1) +
    `<form class="wrap ck" id="ckf" novalidate><div><h1>${t("إتمام الطلب", "Checkout")}</h1><fieldset><legend>${t("بيانات الفاتورة", "Billing details")}</legend><div class="seg">${[
      ["co", t("شركة", "Company")],
      ["in", t("فرد", "Individual")],
    ]
      .map(([k, x]) => `<label><input type="radio" name="type" value="${k}"${K.type === k ? " checked" : ""}><span>${x}</span></label>`)
      .join(
        "",
      )}</div><div class="fg">${fld("k-n", t("الاسم الكامل", "Full name"), { v: v["k-n"], ac: "name" })}${fld("k-p", t("الجوال", "Mobile"), { v: v["k-p"], ltr: 1, type: "tel", ac: "tel", ph: "05xxxxxxxx" })}${fld("k-e", t("البريد الإلكتروني", "Email"), { v: v["k-e"], ltr: 1, type: "email", ac: "email", w: 1 })}<div class="fg w" id="cof">${coF()}</div></div></fieldset><fieldset><legend>${t("طريقة الاستلام", "Delivery")}</legend><div class="opts">${opt("ship", "del", "truck", t("توصيل إلى العنوان", "Deliver to my address"), t("التكلفة نؤكدها قبل الشحن", "We confirm the cost before shipping"))}${opt("ship", "pick", "pin", t("استلام من مقر الشركة", "Collect from our office"), t("حي اليرموك، الرياض", "Al Yarmouk, Riyadh"))}</div><div id="shf">${shipF()}</div></fieldset><fieldset><legend>${t("طريقة الدفع", "Payment method")}</legend><div class="opts one">${Object.entries(
      PAY(),
    )
      .map(([k, x]) => opt("pay", k, x[2], x[0], x[1]))
      .join(
        "",
      )}</div></fieldset><div class="ckn">${fld("k-note", t("ملاحظات على الطلب", "Order notes"), { v: v["k-note"], opt: 1, area: 1 })}</div></div><aside class="sumb"><h2>${t("طلبك", "Your order")}</h2><ul class="ol">${l.map(([k, n]) => `<li><span>${nm(by(k))} <b class="ps-num">× ${n}</b></span><span>${money(by(k).p * n)}</span></li>`).join("")}</ul>${totals(sum(), `<dt>${t("التوصيل", "Delivery")}</dt><dd id="shc">${K.ship === "del" ? t("يُؤكَّد لاحقاً", "To be confirmed") : t("استلام من المقر", "Collection")}</dd>`)}<button class="ps-btn ps-btn--primary ps-btn--lg ps-btn--block">${t("تأكيد الطلب", "Place order")}</button><p class="ps-muted">${t("نموذج تصميم: لا يُرسل طلب ولا يُخصم مبلغ.", "Design prototype: no order is sent and nothing is charged.")}</p></aside></form>`
  );
}
function place() {
  S.o = { items: lines(), total: sum(), pay: K.pay, ship: K.ship, st: K.pay === "card" ? "wait" : K.pay };
  S.c = {};
  save();
  badges();
  nav(K.pay === "card" ? "#/pay" : "#/done");
}

const none = (c) =>
  c +
  `<div class="wrap" style="padding-block:56px"><div class="ps-empty"><b>${t("لا يوجد طلب مفتوح", "There is no open order")}</b><a class="ps-btn ps-btn--primary" href="#/store">${t("تصفح المنتجات", "Browse products")}</a></div></div>`;
function pay() {
  const c = crumb(`<li aria-current="page">${t("الدفع", "Payment")}</li>`),
    o = S.o;
  if (!o || o.st === "paid") return none(c);
  return (
    c +
    steps(2) +
    `<div class="wrap gate"><h1>${t("الدفع الآمن", "Secure payment")}</h1>${o.st === "fail" ? `<div class="ps-alert ps-alert--bad" role="alert">${i("warn")}<div><b>${t("رفض البنك العملية، ولم يُخصم أي مبلغ.", "Your bank declined the payment. Nothing was charged.")}</b><br>${t("طلبك محفوظ. جرّب مرة أخرى أو ادفع بحوالة بنكية.", "Your order is saved. Try again or pay by bank transfer.")}</div></div>` : ""}<div class="gate__b"><span>${t("المبلغ المطلوب", "Amount due")}</span><strong>${money(o.total)}</strong><p>${t("هنا تفتح صفحة مزوّد الدفع (مدى وVisa وMastercard وApple Pay) بعد التعاقد معه. لا نطلب رقم بطاقتك في موقعنا، ولذلك لا توجد خانات بطاقة في هذا النموذج.", "The payment provider’s page (mada, Visa, Mastercard, Apple Pay) opens here once a provider is contracted. We never ask for your card number on our site, so this prototype has no card fields.")}</p><div class="row"><button class="ps-btn ps-btn--primary ps-btn--lg" data-paid="paid">${t("جرّب دفعاً ناجحاً", "Try a successful payment")}</button><button class="ps-btn ps-btn--secondary ps-btn--lg" data-paid="fail">${t("جرّب دفعاً مرفوضاً", "Try a declined payment")}</button></div><button class="ps-btn ps-btn--quiet" data-paid="bank">${i("bank")}${t("ادفع بحوالة بنكية بدلاً من ذلك", "Pay by bank transfer instead")}</button></div></div>`
  );
}

// ---------- Thank you page, the same for an order (#/done) and a quote request (#/thanks)
// While LIVE is false in app.js nothing leaves the browser, and the page says so
const demo = () =>
  LIVE
    ? ""
    : `<p class="ty__n" role="note"><b>${t("معاينة للتصميم.", "Design preview.")}</b> ${t("الطلب لا يصل إلى الشركة ولا يُخصم مبلغ حتى يُربط الموقع بالنظام. للطلب الآن اتصل على", "Nothing reaches the company and nothing is charged until the site is connected. To order now, call")} <a href="tel:+966112774670"><bdi dir="ltr">011 277 4670</bdi></a></p>`;
const thanks = (
  o,
) => `<div class="wrap ty"><section class="ty__h"><div><svg class="ty__c" viewBox="0 0 72 72" aria-hidden="true"><circle cx="36" cy="36" r="33"/><path d="m23 37 9 9 18-20"/></svg><h1 tabindex="-1">${t("شكراً لك", "Thank you")}</h1><p class="ty__l">${o.lead}</p><p>${o.text}</p><p class="ty__r">${t(LIVE ? "رقم الطلب" : "رقم تجريبي", LIVE ? "Reference" : "Sample number")} <bdi dir="ltr">${o.no}</bdi></p><div class="row">${o.go}</div></div><figure><img class="l" src="assets/scene/vl-${o.pic}.webp" alt=""><img class="d" src="assets/scene/vd-${o.pic}.webp" alt=""></figure></section>${demo()}
<section class="ty__t"><h2>${t("ماذا يحدث الآن؟", "What happens next?")}</h2><ol class="ps-track">${o.track.map((x, k) => `<li class="${k < o.at ? "is-done" : k === o.at ? "is-now" : ""}"${k === o.at ? ' aria-current="step"' : ""}>${x}</li>`).join("")}</ol></section>
<div class="ty__g"><section class="sumb"><h2>${o.sum}</h2>${o.list}</section><section class="sumb"><h2>${t("بياناتك", "Your details")}</h2><dl class="ty__d">${o.kv
  .filter((x) => x[1])
  .map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`)
  .join("")}</dl></section></div>${o.more || ""}</div>`;
const val = (k) => (K.v[k] ? `<bdi>${esc(K.v[k])}</bdi>` : "");

function done() {
  const c = crumb(`<li aria-current="page">${t("تأكيد الطلب", "Order confirmation")}</li>`),
    o = S.o;
  if (!o || o.st === "wait" || o.st === "fail") return none(c);
  const paid = o.st === "paid";
  return (
    c +
    steps(4) +
    thanks({
      pic: "supply",
      lead: t("استلمنا طلبك", "We have your order"),
      no: "PS-DEMO-0001",
      text: paid
        ? t("تم الدفع. نجهز طلبك ونخبرك عند الشحن.", "Payment received. We are preparing your order and will tell you when it ships.")
        : o.st === "bank"
          ? t("بقي عليك تحويل المبلغ. بيانات الحساب تصلك مع الفاتورة.", "You still need to transfer the amount. The account details arrive with the invoice.")
          : t("يراجع فريق المبيعات أمر الشراء ثم يؤكد لك.", "Our sales team reviews your purchase order and then confirms."),
      go: `<a class="ps-btn ps-btn--primary ps-btn--lg" href="#/shop">${t("تابع التسوق", "Continue shopping")}</a><a class="ps-btn ps-btn--secondary ps-btn--lg" href="#/">${t("الصفحة الرئيسية", "Home page")}</a>`,
      at: paid ? 2 : 1,
      track: [
        t("استلام الطلب", "Order received"),
        o.st === "po" ? t("اعتماد أمر الشراء", "PO approval") : t("الدفع", "Payment"),
        t("التجهيز", "Preparing"),
        o.ship === "del" ? t("الشحن", "Shipped") : t("جاهز للاستلام", "Ready to collect"),
        t("التسليم", "Delivered"),
      ],
      sum: t("ملخص الطلب", "Order summary"),
      list: `<ul class="ol">${o.items.map(([k, q]) => `<li><span>${nm(by(k))} <b class="ps-num">× ${q}</b></span><span>${money(by(k).p * q)}</span></li>`).join("")}</ul>${totals(o.total)}`,
      kv: [
        [t("الاسم", "Name"), val("k-n")],
        [t("الشركة", "Company"), K.type === "co" ? val("k-co") : ""],
        [t("الجوال", "Mobile"), K.v["k-p"] ? `<bdi dir="ltr">${esc(K.v["k-p"])}</bdi>` : ""],
        [t("البريد الإلكتروني", "Email"), val("k-e")],
        [
          t("الاستلام", "Delivery"),
          o.ship === "del"
            ? ["k-city", "k-dist", "k-str"].map(val).filter(Boolean).join(t("، ", ", ")) || t("توصيل إلى العنوان", "Deliver to my address")
            : t("من مقر الشركة، حي اليرموك، الرياض", "Collect from our office, Al Yarmouk, Riyadh"),
        ],
        [t("الدفع", "Payment"), PAY()[o.pay]?.[0]],
      ],
      more: quoteBox(),
    })
  );
}

// ============================== Quote request and quotation ==============================
// Quote request (#/quote) and quotation document (#/offer). Prototype: nothing is sent.
// What the visitor types is kept in this browser tab until it closes (keep() in app.js), so a refresh loses nothing. The document prices listed products and leaves the rest to the sales team.
Object.assign(K, { scope: "sup", need: "plan", qs: null, qi: null, qf: [], qa: "" });
let QF = "";
const SCOPE = () => ({
  sup: [t("توريد فقط", "Supply only"), t("المواد مع أوراق المصنّع", "Materials with manufacturer documents"), "truck"],
  ins: [t("توريد وتركيب", "Supply and install"), t("المواد وفريق التركيب", "Materials and an installation crew"), "build"],
  all: [
    t("توريد وتركيب وتشغيل", "Supply, install and commission"),
    t("مع الاختبار والتشغيل والتسليم الموثق", "With testing, commissioning and handover records"),
    "bolt",
  ],
});
const qlines = (o) => Object.entries(o).filter(([k]) => item(k));
const qsum = (l) => l.reduce((a, [k, n]) => a + (by(k)?.p || 0) * n, 0),
  qopen = (l) => l.filter(([k]) => !by(k)?.p).length;
const qstep = (k, n) =>
  `<div class="ps-stepper" role="group" aria-label="${t("الكمية", "Quantity")}"><button type="button" data-line="${k}:-1" aria-label="${t("أنقص", "Decrease")}">−</button><output>${n}</output><button type="button" data-line="${k}:1" aria-label="${t("زد", "Increase")}">+</button></div>`;
const qrow = ([k, n]) => {
  const p = item(k);
  return `<li class="qr"><span class="qr__i">${p.line ? i("bolt") : img(k)}</span><div><b>${nm(p)}</b><span class="ps-muted">${p.line ? p.area : `<bdi dir="ltr" class="ps-code">${p.c}</bdi>`}</span></div>${qstep(k, n)}<span class="qr__p">${p.p ? money(p.p * n) : `<em>${t("نسعّره لك", "We price it")}</em>`}</span><button type="button" class="qr__x" data-line="${k}:0" aria-label="${t("احذف", "Remove")} ${raw(p)}">${i("x")}</button></li>`;
};
const units = (n) => t(n === 1 ? "بند واحد" : n === 2 ? "بندان" : n < 11 ? `${n} بنود` : `${n} بنداً`, `${n} item${n === 1 ? "" : "s"}`);

// ---------- Request page
const qitems = () => {
  const l = qlines(S.q);
  return l.length
    ? `<ul class="qrs">${l.map(qrow).join("")}</ul>`
    : `<p class="ps-muted">${t("لم تضف بنوداً بعد. ابحث عن بند، أو أرفق جدول الكميات فقط.", "No items yet. Search for one, or just attach your bill of quantities.")}</p>`;
};
const qfind = () => {
  const q = QF.toLowerCase();
  if (!q) return "";
  const L = AREAS.flatMap((A, a) => A.items.map((x, n) => line(a + ":" + n))),
    r = [...P, ...L].filter((p) => [p.ar, p.en, p.b, p.c].join(" ").toLowerCase().includes(q)).slice(0, 5);
  return r.length
    ? r
        .map(
          (p) =>
            `<li><button type="button" data-qadd="${p.id}"><span>${nm(p)}</span><small>${p.p ? money(p.p) : t("نسعّره لك", "We price it")}</small>${i("plus")}</button></li>`,
        )
        .join("")
    : `<li class="ps-muted">${t("لا يوجد بند بهذا الاسم. اكتبه في الملاحظات وسنبحث عنه.", "Nothing matches. Write it in the notes and we will source it.")}</li>`;
};
const qfiles = () =>
  K.qf
    .map(
      (f, n) =>
        `<li>${i("quote")}<bdi>${esc(f)}</bdi><button type="button" data-qf="${n}" aria-label="${t("أزل الملف", "Remove file")} ${esc(f)}">${i("x")}</button></li>`,
    )
    .join("");
const qside = () => {
  const l = qlines(S.q),
    s = qsum(l),
    o = qopen(l);
  return `<h2>${t("ملخص الطلب", "Request summary")}</h2>${s ? totals(s) : ""}<ul class="qk"><li>${i(l.length ? "check" : "plus")}${l.length ? units(l.length) : t("أضف بنداً أو أرفق ملفاً", "Add an item or attach a file")}</li>${o ? `<li>${i("clock")}${t(`${units(o)} يسعّرها فريق المبيعات`, `${units(o)} to be priced by our sales team`)}</li>` : ""}${K.qf.length ? `<li>${i("check")}${t("جدول الكميات مرفق", "Bill of quantities attached")}</li>` : ""}</ul>${s ? `<p class="ps-muted">${t("أسعار المتجر الحالية. سعر المشروع يصلك في العرض.", "Current shop prices. Your project price comes in the quotation.")}</p>` : ""}`;
};
const grp = (n, h, p, x, id = "") =>
  `<section class="qg"${id ? ` id="${id}"` : ""}><header><b>${n}</b><div><h2>${h}</h2><p>${p}</p></div></header>${x}</section>`;
function quote() {
  const v = K.v,
    city = t("المدينة", "City");
  return (
    top2("quote", "", "tp--s") +
    `<form class="wrap ck qp" id="qtf" novalidate><div>
${grp(1, t("ما الذي تحتاجه؟", "What do you need?"), t("أضف البنود والكميات، أو أرفق الجدول والمخططات.", "Add items and quantities, or attach your schedule and drawings."), `<div id="qit">${qitems()}</div><div class="qa"><label for="qfi">${t("أضف بنداً", "Add an item")}</label><div class="qa__f">${i("search")}<input class="ps-input" id="qfi" type="search" autocomplete="off" value="${esc(QF)}" placeholder="${t("اسم المنتج أو رقم القطعة أو نوع النظام", "Product, part number or system type")}"></div><ul id="qfr" aria-live="polite">${qfind()}</ul></div><label class="qu">${i("up")}<span><b>${t("أرفق جدول الكميات أو المخططات", "Attach a bill of quantities or drawings")}</b><small>${t("PDF أو Excel أو DWG", "PDF, Excel or DWG")}</small></span><input type="file" id="qfile" multiple accept=".pdf,.xls,.xlsx,.csv,.dwg,.dxf,.zip"></label><ul class="qf" id="qfl">${qfiles()}</ul><span class="ps-error" id="qit-e" role="alert" hidden></span>`)}
${grp(
  2,
  t("عن المشروع", "About the project"),
  t("هذه التفاصيل تحدد المواصفات ومدة التوريد.", "These details decide the specification and lead time."),
  `<div class="opts tri" role="radiogroup" aria-label="${t("نطاق العمل", "Scope")}">${Object.entries(SCOPE())
    .map(([k, x]) => opt("scope", k, x[2], x[0], x[1]))
    .join(
      "",
    )}</div><div class="fg">${fld("q-prj", t("اسم المشروع", "Project name"), { v: v["q-prj"] })}${fld("k-city", city, { v: v["k-city"], ac: "address-level2" })}<div class="ps-field"><label for="q-sec">${t("نوع المنشأة", "Type of facility")} <span class="ps-muted">${t("(اختياري)", "(optional)")}</span></label><select class="ps-select" id="q-sec"><option value="">${t("اختر", "Choose")}</option>${Object.keys(
    SECT,
  )
    .map((k) => `<option value="${k}"${v["q-sec"] === k ? " selected" : ""}>${t(...SECT[k])}</option>`)
    .join(
      "",
    )}</select></div>${fld("q-date", t("تاريخ التوريد المطلوب", "Required delivery date"), { v: v["q-date"], type: "date", opt: 1 })}${fld("q-ref", t("رقم طلب التسعير لديكم", "Your RFQ number"), { v: v["q-ref"], opt: 1, ltr: 1 })}${fld("q-con", t("الاستشاري", "Consultant"), { v: v["q-con"], opt: 1 })}${fld("q-note", t("ملاحظات ومواصفات خاصة", "Notes and special requirements"), { v: v["q-note"], opt: 1, area: 1, w: 1 })}</div>`,
)}
${grp(3, t("لمن نوجّه العرض؟", "Who is the quotation for?"), t("تظهر هذه البيانات في مستند العرض.", "These details appear on the quotation."), `<div class="fg">${fld("k-co", t("اسم الجهة", "Company or entity"), { v: v["k-co"], ac: "organization" })}${fld("k-vat", t("الرقم الضريبي", "VAT number"), { v: v["k-vat"], opt: 1, ltr: 1, im: "numeric" })}${fld("k-n", t("اسم المسؤول", "Contact name"), { v: v["k-n"], ac: "name" })}${fld("k-p", t("الجوال", "Mobile"), { v: v["k-p"], ltr: 1, type: "tel", ac: "tel", ph: "05xxxxxxxx" })}${fld("k-e", t("البريد الإلكتروني", "Email"), { v: v["k-e"], ltr: 1, type: "email", ac: "email", w: 1 })}</div>`)}
</div><aside class="sumb"><div id="qsd">${qside()}</div><button class="ps-btn ps-btn--primary ps-btn--lg ps-btn--block">${t("أرسل طلب العرض", "Send quote request")}</button><a class="ps-btn ps-btn--quiet ps-btn--block" href="#/offer/sample">${t("شاهد نموذجاً لعرض السعر", "See a sample quotation")}</a></aside></form>`
  );
}
const qdraw = () => {
  if (!$("#qtf")) return;
  $("#qit").innerHTML = qitems();
  $("#qsd").innerHTML = qside();
};
function qsend() {
  const ok = qlines(S.q).length || K.qf.length || $("#q-note").value.trim(),
    e = $("#qit-e");
  e.hidden = !!ok;
  e.textContent = ok
    ? ""
    : t(
        "أضف بنداً واحداً على الأقل، أو أرفق ملفاً، أو اكتب ما تحتاجه في الملاحظات.",
        "Add at least one item, attach a file, or describe what you need in the notes.",
      );
  const good = valid({ "q-prj": "need", "k-city": "need", "k-co": "need", "k-vat": "vat", "k-n": "need", "k-p": "phone", "k-e": "mail" });
  if (!ok) {
    $("#qfi").focus();
    return;
  }
  if (!good) return;
  K.qi = qlines(S.q);
  K.qs = "sent";
  S.q = {};
  save();
  keep();
  nav("#/thanks");
}

// ---------- After sending: the thank you page
function quoteThanks() {
  const c = crumb(`<li><a href="#/quote">${t("طلب عرض السعر", "Quote request")}</a></li><li aria-current="page">${t("تم الإرسال", "Sent")}</li>`);
  if (!K.qs) return none(c);
  const l = (K.qi || []).filter(([k]) => item(k)),
    s = qsum(l);
  return (
    c +
    thanks({
      pic: "design",
      lead: t("استلمنا طلب عرض السعر", "We have your quote request"),
      no: "RFQ-DEMO-0001",
      text: t(
        "يراجعه فريق المبيعات ويسعّر البنود، ثم يصلك العرض لتقبله أو تطلب تعديله.",
        "Our sales team reviews it and prices the items. You then receive the quotation to accept or change.",
      ),
      go: `<a class="ps-btn ps-btn--primary ps-btn--lg" href="#/offer">${t("تابع طلبك", "Follow your request")}</a><a class="ps-btn ps-btn--secondary ps-btn--lg" href="#/shop">${t("عد إلى المتجر", "Back to the shop")}</a>`,
      at: 1,
      track: QST(),
      sum: t("ما طلبته", "What you asked for"),
      list:
        (l.length
          ? `<ul class="ol">${l.map(([k, q]) => `<li><span>${nm(item(k))} <b class="ps-num">× ${q}</b></span><span>${item(k).p ? money(item(k).p * q) : t("يُسعّر", "To be priced")}</span></li>`).join("")}</ul>`
          : "") +
        (K.qf.length ? `<ul class="qf">${K.qf.map((f) => `<li>${i("quote")}<bdi>${esc(f)}</bdi></li>`).join("")}</ul>` : "") +
        (val("q-note") ? `<p>${val("q-note")}</p>` : "") +
        (s ? totals(s) + (qopen(l) ? `<p class="ps-muted">${t("الإجمالي للبنود المسعّرة فقط.", "The total covers priced items only.")}</p>` : "") : ""),
      kv: [
        [t("المشروع", "Project"), val("q-prj")],
        [t("المدينة", "City"), val("k-city")],
        [t("نطاق العمل", "Scope"), SCOPE()[K.scope][0]],
        [t("الجهة", "Company"), val("k-co")],
        [t("المسؤول", "Contact"), val("k-n")],
        [t("الجوال", "Mobile"), K.v["k-p"] ? `<bdi dir="ltr">${esc(K.v["k-p"])}</bdi>` : ""],
        [t("البريد الإلكتروني", "Email"), val("k-e")],
      ],
    })
  );
}

// ---------- Quotation document
const SAMPLE = [
  ["ups-9px", 2],
  ["sw-9200", 4],
  ["tx-trihal", 1],
  ["0:0", 1],
];
const day = (n = 0) => {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return d.toLocaleDateString(t("ar-SA-u-ca-gregory-nu-latn", "en-GB"), { day: "numeric", month: "long", year: "numeric" });
};
const eg = () => `<i class="eg">${t("مثال", "Example")}</i>`;
const QST = () => [
  t("استلمنا الطلب", "Request received"),
  t("قيد التسعير", "Being priced"),
  t("العرض جاهز", "Quotation ready"),
  K.qs === "rev" ? t("تعديل مطلوب", "Changes requested") : t("قرارك", "Your decision"),
];
const offer = () => {
  const sample = parts()[1] === "sample" || !K.qs,
    st = sample ? "ready" : K.qs,
    v = sample ? {} : K.v,
    l = sample ? SAMPLE : K.qi,
    s = qsum(l),
    o = qopen(l),
    sc = SCOPE()[sample ? "all" : K.scope],
    n = { sent: 1, ready: 2, rev: 3, ok: 4 }[st],
    dash = '<span class="ps-muted">' + t("لم يُذكر", "Not given") + "</span>",
    f = (k, d) => (v[k] ? `<bdi>${esc(v[k])}</bdi>` : sample ? d : dash);
  const bar =
    st === "sent"
      ? `<div class="qb1"><div><h1>${t("طلبك قيد التسعير", "Your request is being priced")}</h1><p>${LIVE ? t("يصلك إشعار عندما يسعّره فريق المبيعات.", "We will notify you once our sales team prices it.") : t("هذه معاينة للتصميم. اعرض العرض المسعّر لترى الخطوة التالية.", "This is a design preview. Show the priced quotation to see the next step.")}</p></div><button class="ps-btn ps-btn--primary ps-btn--lg" data-qs="ready">${t("اعرض العرض المسعّر", "Show the priced quotation")}</button></div>`
      : st === "ok"
        ? `<div class="qb1"><div><h1>${t("قبلت العرض", "You accepted the quotation")}</h1><p>${t(`سُجّل القبول في ${K.qa}. الخطوة التالية أمر الشراء ثم الفاتورة الضريبية.`, `Accepted on ${K.qa}. Next comes the purchase order, then the tax invoice.`)}</p></div>${s ? `<button class="ps-btn ps-btn--primary ps-btn--lg" data-qs="buy">${t("حوّل البنود المسعّرة إلى طلب شراء", "Turn priced items into an order")}</button>` : ""}</div>`
        : st === "rev"
          ? `<div class="qb1"><div><h1>${t("طلبت تعديلاً على العرض", "You asked for changes")}</h1><p>${K.qa ? esc(K.qa) : ""}</p></div><button class="ps-btn ps-btn--secondary ps-btn--lg" data-qs="ready">${t("عد إلى العرض", "Back to the quotation")}</button></div>`
          : `<div class="qb1"><div><h1>${sample ? t("نموذج عرض سعر", "Sample quotation") : t("عرض السعر جاهز", "Your quotation is ready")}</h1><p>${sample ? t("هكذا يصلك العرض: بنود مسعّرة، وما يشمله وما لا يشمله، والشروط، ومكان القبول.", "This is what you receive: priced items, what is and is not included, the terms, and where to accept.") : t("راجع البنود والشروط، ثم اقبل العرض أو اطلب تعديله.", "Review the items and terms, then accept or ask for changes.")}</p></div><div class="row">${sample ? `<a class="ps-btn ps-btn--primary ps-btn--lg" href="#/quote">${t("ابدأ طلبك", "Start your request")}</a>` : `<button class="ps-btn ps-btn--primary ps-btn--lg" data-qs="ok">${t("اقبل العرض", "Accept quotation")}</button><button class="ps-btn ps-btn--secondary ps-btn--lg" data-qs="ask" aria-expanded="false" aria-controls="qrv">${t("اطلب تعديلاً", "Ask for changes")}</button>`}<button class="ps-btn ps-btn--quiet ps-btn--lg" data-print>${t("اطبع أو احفظ PDF", "Print or save as PDF")}</button></div></div>${sample ? "" : `<form id="qrv" class="qrv" hidden novalidate><div class="ps-field"><label for="q-on">${t("البند", "Item")}</label><select class="ps-select" id="q-on"><option>${t("العرض كله", "The whole quotation")}</option>${l.map(([k]) => `<option>${esc(raw(item(k)))}</option>`).join("")}</select></div>${fld("q-ch", t("ما التعديل المطلوب؟", "What should change?"), { area: 1 })}<button class="ps-btn ps-btn--primary">${t("أرسل طلب التعديل", "Send change request")}</button></form>`}`;
  const li = (x) => x.map((y) => `<li>${y}</li>`).join(""),
    kv = (x) => x.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("");
  return (
    crumb(`<li><a href="#/quote">${t("طلب عرض السعر", "Quote request")}</a></li><li aria-current="page">${t("عرض السعر", "Quotation")}</li>`) +
    `<div class="wrap qo">${bar}${
      sample
        ? ""
        : `<ol class="ps-track">${QST()
            .map((x, k) => `<li class="${k < n ? "is-done" : k === n ? "is-now" : ""}">${x}</li>`)
            .join("")}</ol>`
    }
${
  st === "sent"
    ? `<section class="sumb"><h2>${t("ما أرسلته", "What you sent")}</h2>${l.length ? `<ul class="ol">${l.map(([k, q]) => `<li><span>${nm(item(k))} <b class="ps-num">× ${q}</b></span><span>${item(k).p ? money(item(k).p * q) : t("يُسعّر", "To be priced")}</span></li>`).join("")}</ul>` : ""}<p class="ps-muted">${t("رقم تجريبي", "Sample number")} <bdi dir="ltr" class="ps-code">RFQ-DEMO-0001</bdi></p></section>`
    : `<article class="qd" aria-label="${t("مستند عرض السعر", "Quotation document")}">
<header><img class="qd__l" src="assets/logo-on-light.png" alt="Power Source" width="150"><img class="qd__n" src="assets/logo-on-dark.png" alt="Power Source" width="150"><div><h2>${t("عرض سعر", "Quotation")}</h2><dl>${kv(
        [
          [t("رقم العرض", "Quotation no."), '<bdi dir="ltr">PS-Q-DEMO-0001</bdi>'],
          [t("المراجعة", "Revision"), "0"],
          [t("تاريخ الإصدار", "Issued"), day()],
          [t("صالح حتى", "Valid until"), day(30) + " " + eg()],
        ],
      )}</dl></div></header>
<div class="qd__p"><section><h3>${t("من", "From")}</h3><b><bdi>Power Source Co.</bdi></b><p>${t("مبنى 6857، شارع بحر العرب، حي اليرموك، الرياض", "Building 6857, Bahr Al Arab St, Al Yarmouk, Riyadh")}</p><dl>${kv(
        [
          [t("السجل التجاري", "CR"), "1010535894"],
          [t("الرقم الموحد", "Unified no."), "7004036351"],
          [t("الرقم الضريبي", "VAT no."), t("تضيفه الشركة", "Added by the company")],
          [t("الهاتف", "Phone"), '<bdi dir="ltr">011 277 4670</bdi>'],
        ],
      )}</dl></section>
<section><h3>${t("إلى", "To")}</h3><b>${f("k-co", t("جهة تجريبية", "Sample client"))}</b><p>${t("المسؤول:", "Attention:")} ${f("k-n", t("مدير المشتريات", "Procurement manager"))}</p><dl>${kv(
        [
          [t("المشروع", "Project"), f("q-prj", t("مشروع تجريبي", "Sample project"))],
          [t("المدينة", "City"), f("k-city", t("الرياض", "Riyadh"))],
          [t("الرقم الضريبي", "VAT no."), f("k-vat", dash)],
          [t("رقم طلبكم", "Your RFQ"), f("q-ref", dash)],
        ],
      )}</dl></section></div>
<table><thead><tr><th scope="col">${t("م", "No.")}</th><th scope="col">${t("الوصف", "Description")}</th><th scope="col">${t("الوحدة", "Unit")}</th><th scope="col">${t("الكمية", "Qty")}</th><th scope="col">${t("سعر الوحدة", "Unit price")}</th><th scope="col">${t("الإجمالي", "Total")}</th></tr></thead><tbody>${
        l.length
          ? l
              .map(([k, q], n) => {
                const p = item(k);
                return `<tr><td>${n + 1}</td><th scope="row">${nm(p)}<small>${p.line ? p.area : `<bdi>${p.b}</bdi>${t("، ", ", ")}<bdi dir="ltr">${p.c}</bdi>`}</small></th><td data-l="${t("الوحدة", "Unit")}">${p.line ? t("مقطوعية", "Lot") : t("قطعة", "Each")}</td><td data-l="${t("الكمية", "Qty")}">${q}</td>${p.p ? `<td data-l="${t("سعر الوحدة", "Unit price")}">${num(p.p / 1.15)}</td><td data-l="${t("الإجمالي", "Total")}">${num((p.p * q) / 1.15)}</td>` : `<td colspan="2" class="q0">${t("يُسعّر بعد مراجعة المواصفات", "Priced after specification review")}</td>`}</tr>`;
              })
              .join("")
          : `<tr><td>1</td><th scope="row">${t("حسب الملفات والملاحظات المرسلة", "As per the files and notes sent")}</th><td colspan="4" class="q0">${t("يُسعّر بعد مراجعة المواصفات", "Priced after specification review")}</td></tr>`
      }</tbody></table>
<div class="qd__t"><p>${t("الأسعار بالريال السعودي وقبل الضريبة في الجدول.", "Prices in the table are in Saudi riyals, excluding VAT.")}${o || !l.length ? " " + t("الإجمالي يشمل البنود المسعّرة فقط.", "The total covers priced items only.") : ""}</p>${s ? totals(s) : ""}</div>
<div class="qd__c"><section><h3>${t("العرض يشمل", "Included")}</h3><ul class="y">${li([`${sc[0]}: ${sc[1]}`, t("معدات أصلية بضمان المصنّع", "Genuine equipment with manufacturer warranty"), t("مخططات وتقديمات لاعتماد الاستشاري", "Drawings and submittals for consultant approval")])}</ul></section><section><h3>${t("العرض لا يشمل", "Not included")} ${eg()}</h3><ul class="n">${li([t("الأعمال المدنية والحفر", "Civil works and excavation"), t("رسوم الجهات والتصاريح", "Authority fees and permits"), t("أي بند لم يُذكر في الجدول", "Anything not listed in the table")])}</ul></section></div>
<section class="qd__s"><h3>${t("الشروط", "Terms")} ${eg()}</h3><dl>${kv([
        [t("الدفع", "Payment"), t("50% مع أمر الشراء، و50% قبل التسليم", "50% with the purchase order, 50% before delivery")],
        [
          t("التوريد", "Delivery"),
          v["q-date"]
            ? `${t("التاريخ المطلوب", "Requested date")} <bdi dir="ltr">${esc(v["q-date"])}</bdi>`
            : t("من 4 إلى 6 أسابيع بعد أمر الشراء", "4 to 6 weeks after the purchase order"),
        ],
        [t("الضمان", "Warranty"), t("حسب ضمان المصنّع لكل بند", "Per the manufacturer’s warranty for each item")],
        [
          t("التعديلات", "Variations"),
          t("أي تغيير في الكميات أو المواصفات يصدر بمراجعة جديدة", "Any change to quantity or specification is issued as a new revision"),
        ],
      ])}</dl></section>
<div class="qd__g"><section><h3>${t("عن Power Source", "For Power Source")}</h3><p>${t("الاسم والصفة", "Name and title")}</p><p>${t("التوقيع والختم", "Signature and stamp")}</p></section><section><h3>${t("قبول العميل", "Client acceptance")}</h3>${st === "ok" ? `<b class="okd">${t("قُبل إلكترونياً", "Accepted online")}, ${K.qa}</b>` : `<p>${t("الاسم والصفة", "Name and title")}</p><p>${t("التوقيع والتاريخ", "Signature and date")}</p>`}</section></div>
<footer>${t("عرض سعر وليس فاتورة ضريبية. الأسعار من المتجر، والبنود المعلّمة بكلمة «مثال» تعتمدها الشركة قبل التشغيل.", "A quotation, not a tax invoice. Prices are from the shop, and parts marked “Example” are for the company to approve before launch.")}</footer></article>`
}</div>`
  );
};
function qstate(x) {
  if (x === "ask") {
    const f = $("#qrv");
    f.hidden = !f.hidden;
    $("[data-qs=ask]").setAttribute("aria-expanded", !f.hidden);
    if (!f.hidden) $("#q-ch").focus();
    return;
  }
  if (x === "buy") {
    for (const [k, n] of K.qi) if (by(k)?.p) S.c[k] = (S.c[k] || 0) + n;
    save();
    nav("#/checkout");
    return;
  }
  K.qa = x === "ok" ? day() : "";
  K.qs = x;
  keep();
  render(1);
  scrollTo(0, 0);
  $("#main").focus({ preventScroll: true });
}
document.addEventListener("input", (e) => {
  const x = e.target;
  if (x.id === "qfi") {
    QF = x.value.trim();
    $("#qfr").innerHTML = qfind();
  }
});
document.addEventListener("change", (e) => {
  if (e.target.id === "qfile") {
    K.qf.push(...[...e.target.files].map((f) => f.name));
    e.target.value = "";
    $("#qfl").innerHTML = qfiles();
    $("#qsd").innerHTML = qside();
  }
});
document.addEventListener("submit", (e) => {
  if (e.target.id === "qtf") qsend();
  if (e.target.id === "qrv" && valid({ "q-ch": "need" })) {
    const a = $("#q-on").value + ": " + $("#q-ch").value.trim();
    qstate("rev");
    K.qa = a;
    render(1);
  }
});
document.addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  const d = b.dataset;
  if (d.qadd) {
    S.q[d.qadd] = (S.q[d.qadd] || 0) + 1;
    save();
    badges();
    qdraw();
    QF = "";
    $("#qfi").value = "";
    $("#qfr").innerHTML = "";
    $("#qfi").focus();
    say(t("أضيف إلى الطلب", "Added to your request"));
  }
  if (d.qf) {
    K.qf.splice(+d.qf, 1);
    $("#qfl").innerHTML = qfiles();
    $("#qsd").innerHTML = qside();
    $("#qfile").focus();
  }
  if (d.qs) qstate(d.qs);
  if ("print" in d) print();
});
// Enter in the item search adds the first result instead of sending the form
document.addEventListener("keydown", (e) => {
  if (e.target.id === "qfi" && e.key === "Enter") {
    e.preventDefault();
    $("#qfr [data-qadd]")?.click();
  }
});

// ============================== Privacy, security, cookie bar ==============================
// Privacy (#/privacy), Security (#/security) and the cookie strip at the foot of the screen.
// Draft wording: the company's legal adviser approves it before launch. While LIVE is false in app.js the document line says so.
// The visitor's answer is kept in S.ck: '' = not asked yet, 'min' = necessary only, 'all' = usage statistics allowed too.
// Load a statistics tool only when S.ck==='all'. No such tool is connected today.
const mailTo = (s = "") =>
    `<a href="mailto:info@powersourcesa.com${s ? "?subject=" + encodeURIComponent(s) : ""}"><bdi dir="ltr">info@powersourcesa.com</bdi></a>`,
  telTo = () => `<a href="tel:+966112774670"><bdi dir="ltr">011 277 4670</bdi></a>`;
Object.assign(TOPS, {
  privacy: () => ({
    S: [
      ["calm", "", t("سياسة الخصوصية", "Privacy policy"), t("ما نطلبه من بياناتك، ولماذا، وإلى أين يصل.", "What we ask for, why, and where it goes.")],
      ["one", "", t("أنت تختار ما يُحفظ", "You choose what is stored"), t("وتقدر تغيّر اختيارك في أي وقت.", "And you can change your mind at any time.")],
    ],
  }),
  security: () => ({
    S: [
      ["one", "", t("الأمان", "Security"), t("كيف تعرف رسائلنا، وكيف يتم الدفع.", "How to recognise our messages, and how payment works.")],
      [
        "calm",
        "",
        t("رقم بطاقتك لا يصلنا", "Your card number never reaches us"),
        t("تكتبه في صفحة مزوّد الدفع فقط.", "You type it on the payment provider’s page only."),
      ],
    ],
  }),
});
const draft = () =>
  LIVE
    ? ""
    : `<p class="lgx__d" role="note"><b>${t("مسودة لم تُعتمد بعد.", "Draft, not approved yet.")}</b> ${t("تراجعها الشركة ومستشارها القانوني قبل إطلاق الموقع.", "The company and its legal adviser review it before the site goes live.")}</p>`;
// The route: one line with a stop above each column. S = [title, html, closing box]
const route = (S) =>
  `<ol class="rt" style="--n:${S.length}">${S.map(([h, b, c]) => `<li><h3>${h}</h3>${b}${c ? `<div class="rt__c">${c}</div>` : ""}</li>`).join("")}</ol>`;
const facts = (L) => `<dl>${L.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("")}</dl>`;
const kept = (x) => `<small>${t("مدة الحفظ", "Kept")}</small>${x}`;

const privacy = () =>
  top2(
    "privacy",
    `<a class="ps-btn ps-btn--primary ps-btn--lg" href="mailto:info@powersourcesa.com?subject=${encodeURIComponent(t("طلب بخصوص بياناتي", "Request about my data"))}">${t("اطلب بياناتك", "Request your data")}</a><button class="ps-btn ps-btn--secondary ps-btn--lg" data-jump="l-cookies">${t("إعدادات ملفات الارتباط", "Cookie settings")}</button>`,
    "tp--s",
  ) +
  jump([
    ["l-data", "بياناتك", "Your data"],
    ["l-cookies", "ملفات الارتباط", "Cookies"],
    ["l-rights", "حقوقك", "Your rights"],
  ]) +
  `<div class="wrap lgx">
<section id="l-data"><h2>${t("إلى أين تصل بياناتك", "Where your data goes")}</h2>${route([
    [
      t("تبقى على جهازك", "Stays on your device"),
      facts([
        [t("اللغة والسلة والمفضلة وآخر طلب", "Language, cart, favourites and last order"), t("لتجد الموقع كما تركته", "So the site opens as you left it")],
        [t("ما تكتبه قبل الإرسال", "What you type before sending"), t("حتى لا يضيع عند تحديث الصفحة", "So a refresh does not lose it")],
      ]),
      kept(t("حتى تمسح بيانات المتصفح، وما لم ترسله حتى تغلق التبويب.", "Until you clear browser data. Unsent text, until you close the tab.")),
    ],
    [
      t("تصل إلى شركتنا", "Reaches our company"),
      facts([
        [t("الاسم والجوال والبريد", "Name, mobile and email"), t("لنرد عليك ونرسل العرض", "To reply and send the quotation")],
        [t("المشروع والملفات المرفقة", "Project details and attached files"), t("لنراجع المواصفات ونسعّرها", "To review and price the specification")],
        [t("اسم الجهة والرقم الضريبي", "Company name and VAT number"), t("لإصدار الفاتورة", "To issue the invoice")],
      ]),
      kept(
        t(
          "ما دام الطلب أو الضمان قائماً، والفواتير للمدة التي يفرضها النظام.",
          "While the request or warranty is active. Invoices, for as long as the law requires.",
        ),
      ),
    ],
    [
      t("تصل إلى من ينفّذ طلبك", "Reaches whoever fulfils your order"),
      facts([
        [t("عنوان التوصيل", "Delivery address"), t("لشركة التوصيل، لتصلك الشحنة", "To the delivery company, so the shipment arrives")],
        [t("بيانات البطاقة", "Card details"), t("لمزوّد الدفع مباشرة، ولا تمر بموقعنا", "Straight to the payment provider, never through our site")],
      ]),
      kept(t("العنوان ما دام الطلب أو الضمان قائماً، والبطاقة لا نحفظها.", "The address, while the request or warranty is active. We never keep the card.")),
    ],
  ])}
<p class="lgx__x">${t("ونقدّم البيانات للجهات الرسمية عندما يلزمنا النظام بذلك.", "We also give data to the authorities when the law requires it.")}</p></section>
<section class="ckx" id="l-cookies"><div><h2>${t("ملفات الارتباط", "Cookies")}</h2><p>${t("معلومات صغيرة يحفظها متصفحك لهذا الموقع.", "Small pieces of information your browser keeps for this site.")}</p></div><div id="ckc">${ckPick()}</div></section>
<section class="own" id="l-rights"><div class="own__h"><h2>${t("بياناتك لك", "Your data is yours")}</h2><p>${t("حقوقك في نظام حماية البيانات الشخصية السعودي. لتطلب أياً منها:", "Your rights under the Saudi Personal Data Protection Law. To use any of them:")}</p><p class="own__c">${mailTo(t("طلب بخصوص بياناتي", "Request about my data"))}${telTo()}</p></div><ul>${[
    [t("الاطلاع", "Access"), t("تعرف ما لدينا عنك وتطلب نسخة منه.", "Know what we hold about you and ask for a copy.")],
    [t("التصحيح", "Correction"), t("نعدّل ما تغيّر أو كان خاطئاً.", "We update what changed or was wrong.")],
    [t("الإتلاف", "Deletion"), t("نتلفها إذا انتهت الحاجة إليها.", "We delete it once it is no longer needed.")],
    [t("سحب الموافقة", "Withdrawal"), t("تسحب موافقتك في أي وقت.", "You withdraw your consent at any time.")],
  ]
    .map(([a, b]) => `<li><h3>${a}</h3><p>${b}</p></li>`)
    .join("")}</ul></section>
<p class="lgx__x">${t("ويحق لك تقديم شكوى إلى الجهة المختصة.", "You may also complain to the competent authority.")}</p>${draft()}</div>`;

const list = (L) => `<ul>${L.map((x) => `<li>${x}</li>`).join("")}</ul>`;
const security = () =>
  top2(
    "security",
    `<a class="ps-btn ps-btn--primary ps-btn--lg" href="tel:+966112774670"><bdi dir="ltr">011 277 4670</bdi></a><button class="ps-btn ps-btn--secondary ps-btn--lg" data-jump="l-tell">${t("أبلغ عن ثغرة", "Report a weakness")}</button>`,
    "tp--s",
  ) +
  jump([
    ["l-mail", "تحقق من الرسالة", "Check a message"],
    ["l-pay", "الدفع", "Payment"],
    ["l-tell", "الشهادة والبلاغات", "Certificate and reports"],
  ]) +
  `<div class="wrap lgx">
<section class="snd" id="l-mail"><div><h2>${t("هل الرسالة منا؟", "Is the message from us?")}</h2><p>${t("بريد الشركة ينتهي دائماً بهذا العنوان:", "Company email always ends with this address:")}</p><p class="snd__d"><bdi dir="ltr">@powersourcesa.com</bdi></p></div><form id="sndf" novalidate><label for="sndi">${t("الصق عنوان المرسل", "Paste the sender’s address")}</label><div><input class="ps-input" id="sndi" type="text" inputmode="email" autocomplete="off" autocapitalize="off" spellcheck="false" dir="ltr" placeholder="name@company.com" aria-describedby="sndo"><button class="ps-btn ps-btn--primary">${t("تحقق", "Check")}</button></div><p id="sndo" role="status">${t("الفحص يتم على جهازك، ولا يُرسل العنوان إلينا.", "The check runs on your device. The address is not sent to us.")}</p></form></section>
<section id="l-pay"><h2>${t("أين تذهب بيانات بطاقتك", "Where your card details go")}</h2>${route([
    [
      t("جهازك", "Your device"),
      `<p>${t("تراجع الطلب في موقعنا، ثم تنتقل إلى صفحة الدفع.", "You review the order on our site, then move to the payment page.")}</p>`,
    ],
    [
      t("مزوّد الدفع", "Payment provider"),
      `<p>${t("تكتب بيانات البطاقة في صفحته، وهو من ينفّذ العملية.", "You type the card details on its page, and it carries out the payment.")}</p>`,
    ],
    [
      t("شركتنا", "Our company"),
      `<p>${t("يصلنا أن الدفع تم أو لم يتم، بدون رقم البطاقة.", "We learn whether the payment went through, without the card number.")}</p>`,
    ],
  ])}</section>
<section class="iso" id="l-tell"><div><p>${t("أمن المعلومات في الشركة", "Information security in the company")}</p><h2><bdi dir="ltr">ISO/IEC 27001</bdi></h2><p>${t("شهادة نظام إدارة أمن المعلومات، سارية حتى يناير 2028.", "Certified information security management system, valid until January 2028.")}</p><a class="ps-btn ps-btn--secondary" href="#/about/ct">${t("اطّلع على الشهادات", "See the certificates")}</a></div><div><h2>${t("وجدت ثغرة في الموقع؟", "Found a weakness in the site?")}</h2><p>${t("أرسل خطوات ظهورها، ولا تفتح بيانات أشخاص آخرين أو ترسلها.", "Send the steps that show it. Please do not open or send other people’s data.")}</p><p class="own__c">${mailTo(t("بلاغ أمني", "Security report"))}</p></div></section>${draft()}</div>`;
document.addEventListener("submit", (e) => {
  if (e.target.id !== "sndf") return;
  e.preventDefault();
  const f = $("#sndi"),
    o = $("#sndo"),
    raw = f.value.trim().toLowerCase(),
    v = (raw.match(/<([^<>]+)>$/) || [, raw])[1].trim(),
    ok = /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(v),
    us = ok && v.endsWith("@powersourcesa.com");
  o.className = !ok ? "er" : us ? "ok" : "no";
  o.innerHTML = !ok
    ? t("اكتب العنوان كاملاً، مثل ", "Type the full address, such as ") + '<bdi dir="ltr">name@company.com</bdi>'
    : us
      ? `<b>${t("العنوان مطابق لعنوان شركتنا.", "The address matches ours.")}</b> ${t("إذا طلبت الرسالة تحويلاً أو تغيير حساب بنكي، اتصل بنا قبل التنفيذ:", "If the message asks for a transfer or a change of bank account, call us before you act:")} ${telTo()}`
      : `<b>${t("هذا ليس عنوان شركتنا.", "This is not our address.")}</b> ${t("لا ترد ولا تفتح المرفقات، واتصل بنا:", "Do not reply or open attachments. Call us:")} ${telTo()}`;
  if (!ok) f.focus();
});

// ---------- Cookies. The setting on the privacy page is a real switch
const ckPick = () =>
  `<div class="swt"><span><b>${t("اللغة والسلة والمفضلة", "Language, cart and favourites")}</b>${t("ضرورية ليعمل الموقع.", "Needed for the site to work.")}</span><em>${t("تعمل دائماً", "Always on")}</em></div><button type="button" class="swt" role="switch" aria-checked="${S.ck === "all"}" data-ck="${S.ck === "all" ? "min" : "all"}"><span><b>${t("قياس الزيارات", "Measuring visits")}</b>${t("اختياري، ولا توجد أداة قياس في الموقع حالياً.", "Optional. The site has no measuring tool today.")}</span><i aria-hidden="true"></i></button>`;
const ckBar = (open) =>
  S.ck && !open
    ? ""
    : `<section class="cb" role="region" aria-label="${t("ملفات الارتباط", "Cookies")}"><div class="wrap"><p>${t("نحفظ لغتك وسلتك في متصفحك. هل نقيس الزيارات أيضاً لنحسّن الموقع؟", "We keep your language and cart in your browser. May we also measure visits to improve the site?")} <a href="#/privacy">${t("التفاصيل", "Details")}</a></p><div><button data-ck="min">${t("لا، الضروري فقط", "No, necessary only")}</button><button data-ck="all">${t("نعم، أوافق", "Yes, I agree")}</button></div></div></section>`;
document.addEventListener("click", (e) => {
  if (e.target.closest("[data-ckset]")) {
    if (!$(".cb")) $("#toast").insertAdjacentHTML("afterend", ckBar(1));
    $(".cb button").focus({ preventScroll: true });
    return;
  }
  const b = e.target.closest("[data-ck]");
  if (!b) return;
  const on = b.matches(".swt");
  S.ck = b.dataset.ck;
  save();
  const bar = $(".cb");
  if (bar) {
    const had = bar.contains(b);
    bar.remove();
    if (had) $("#main").focus({ preventScroll: true });
  }
  const p = $("#ckc");
  if (p) {
    p.innerHTML = ckPick();
    if (on) $("button.swt").focus({ preventScroll: true });
  }
  say(t("حُفظ اختيارك", "Your choice is saved"));
});

// ============================== Header, footer, page start, clicks ==============================
// Page frame, routes and events for the whole site
// ---------- Pages. Every page is its own HTML file. Arabic: about.html. English: about-en.html
const PAGE = document.body.dataset.page === "index" ? "" : document.body.dataset.page;
// Pages whose content depends on the cart, the product or the form are written by this file into <main>
const LIVE_PAGE = document.body.hasAttribute("data-from-js");
const FILES = {
  "": "index",
  brand: "store",
  search: "store",
  fav: "store",
  p: "product",
  pay: "payment",
  done: "order-thanks",
  thanks: "quote-thanks",
  offer: "quotation",
};
// Inside this file links are written as #/page/part. href() turns them into the real file
const href = (h) => {
  if (!/^#\//.test(h)) return h;
  const [path, q = ""] = h.slice(2).split("?"),
    [a, raw = ""] = path.split("/"),
    b = decodeURIComponent(raw),
    u = new URLSearchParams(q);
  let hash = "";
  if (a === "store" && b) u.set("section", b);
  else if (a === "brand") u.set("by", b);
  else if (a === "search") u.set("find", b);
  else if (a === "fav") u.set("saved", 1);
  else if (a === "p") u.set("id", b);
  else if (a === "offer" && b) u.set("sample", 1);
  else if (a === "products" && u.has("i")) {
    hash = "#" + b + "-" + u.get("i");
    u.delete("i");
  } // line 2 of division 3: products.html#3-2
  else if (b) hash = "#" + b;
  const s = u.toString();
  return (FILES[a] || a) + (document.documentElement.lang === "en" ? "-en" : "") + ".html" + (s ? "?" + s : "") + hash;
};
const ask = () => {
  const u = new URLSearchParams(location.search),
    i = PAGE === "products" && location.hash.split("-")[1];
  if (i) u.set("i", i);
  return u;
};
const parts = () => {
  const u = ask(),
    b = decodeURIComponent(location.hash.slice(1));
  if (PAGE === "store")
    return u.has("section")
      ? ["store", u.get("section")]
      : u.has("by")
        ? ["brand", u.get("by")]
        : u.has("find")
          ? ["search", u.get("find")]
          : u.has("saved")
            ? ["fav"]
            : ["store"];
  if (PAGE === "product") return ["p", u.get("id") || ""];
  if (PAGE === "offer") return ["offer", u.has("sample") ? "sample" : ""];
  if (PAGE === "products") return [PAGE, b.split("-")[0]];
  return [PAGE, b];
};
const toUrl = (path, o = {}) => {
  const q = new URLSearchParams(Object.entries(o).filter(([, v]) => v !== "" && v !== undefined && v !== false)).toString();
  try {
    history.replaceState(null, "", href("#/" + path + (q ? "?" + q : "")));
  } catch {}
};
const nav = (h) => {
  location.href = href(h);
};
// Links written by this file get their real address as soon as they appear
const fixLinks = (r) => r.querySelectorAll('a[href^="#/"]').forEach((a) => a.setAttribute("href", href(a.getAttribute("href"))));
new MutationObserver((L) => L.forEach((m) => m.addedNodes.forEach((n) => n.nodeType === 1 && fixLinks(n.parentNode || n)))).observe(document.body, {
  childList: true,
  subtree: true,
});

// Forms are not connected to a server yet. Set LIVE to true once they are
const LIVE = false;
// Pictures load when they come near the screen
const lazy = (h) => h.replace(/<img (?!loading|[^>]*decoding=)/g, '<img loading="lazy" decoding="async" ');
const LIST = ["store", "brand", "search", "fav"],
  BUY = ["cart", "checkout", "pay", "done", "quote", "thanks", "offer"];
const NAV = () => [
  ["", t("الرئيسية", "Home")],
  ["about", t("عن الشركة", "About")],
  ["services", t("الخدمات", "Services")],
  ["projects", t("المشاريع", "Projects")],
  ["products", t("المنتجات", "Products")],
  ["shop", t("المتجر", "Shop")],
  ["contact", t("تواصل", "Contact")],
];
// Drop-down panels: the link opens the page, the small button beside it opens the panel
// Projects: one large picture beside the links. Products: each division has its own picture beside its lines.
// Pointing at a link, or reaching it by keyboard, changes the picture it belongs to
// data-k names the place a link leads to, so the menu can mark the one the visitor is in (see here())
const dl = (h, im, n, x, c = "") =>
  `<a href="${h}" class="${c}" data-k="${h.slice(2).replace("?i=", "/")}" data-im="${im}" data-cap="${x || n}"><span>${n}</span>${c === "sct" ? `<small>${x}</small>` : ""}</a>`;
const mega = (im, n, L, c = "") =>
  `<div class="dd ${c}"><figure><img src="${im}" decoding="sync" alt=""><figcaption>${n}</figcaption></figure><div class="dd__l">${L}</div></div>`;
// The clearest picture for each division at menu size
const DVP = ["rmu", "d1", "d2", "bms", "d4", "nurse"];
const DROP = {
  products: () =>
    `<div class="dd dd--p">${AREAS.map((A, k) => {
      const h = "#/products/" + (k + 1),
        n = t(A.ar, A.en);
      return `<div class="dv5"><figure><div><img src="${pic("models/" + DVP[k])}" decoding="sync" alt=""></div><figcaption>${n}</figcaption></figure><div>${dl(h, pic("models/" + DVP[k]), n, "", "dd__t")}${A.items
        .slice(0, 4)
        .map((x, q) => dl(h + "?i=" + (q + 1), pic("models/" + PH[k][q]), t(x[0], x[1])))
        .join("")}</div></div>`;
    }).join("")}</div>`,
  projects: () =>
    mega(
      pic("projects/j22"),
      t("56 مشروعاً مرجعياً", "56 reference projects"),
      Object.keys(SECT)
        .map((k) => dl("#/projects/" + k, pic("projects/j" + SPIC[k]), t(...SECT[k]), pcount(J.filter((j) => j.s === k).length), "sct"))
        .join(""),
      "dd--j",
    ),
};
const topnav = (sec) =>
  NAV()
    .filter(([k]) => k !== "shop")
    .map(([k, x]) =>
      DROP[k]
        ? `<li class="has"><button data-dd aria-expanded="false"${k === sec ? ' aria-current="page"' : ""}>${x}${i("down")}</button>${DROP[k]()}</li>`
        : `<li><a href="#/${k}"${k === sec ? ' aria-current="page"' : ""}>${x}</a></li>`,
    )
    .join("");
const ddSet = (a, still) => {
  const f = a.closest(".dv5,.dd").querySelector("figure"),
    m = f.querySelector("img"),
    c = f.querySelector("figcaption"),
    n = a.querySelector("span").textContent;
  if (m.getAttribute("src") === a.dataset.im && c.textContent.startsWith(n)) return;
  if (!m.d0) m.d0 = [m.getAttribute("src"), c.textContent];
  m.src = a.dataset.im;
  c.textContent = n + (a.dataset.cap !== n ? t("، ", ", ") + a.dataset.cap : "");
  if (!still && !calm())
    m.animate(
      [
        { opacity: 0.2, transform: "scale(1.05)" },
        { opacity: 1, transform: "none" },
      ],
      { duration: 350, easing: "ease-out" },
    );
};
const ddPic = (e) => {
  const a = e.target.closest?.(".dd [data-im]");
  if (a) ddSet(a);
};
document.addEventListener("pointerover", ddPic);
document.addEventListener("focusin", ddPic);
// With no pointer on a link, each picture goes back to the marked link, or to its first picture
const ddHome = (d) =>
  d.querySelectorAll("figure").forEach((f) => {
    const a = f.parentNode.querySelector("[data-im][aria-current]"),
      m = f.querySelector("img");
    if (a) ddSet(a, 1);
    else if (m.d0) {
      m.src = m.d0[0];
      f.querySelector("figcaption").textContent = m.d0[1];
    }
  });
document.addEventListener("pointerout", (e) => {
  const d = e.target.closest?.(".nav .dd");
  if (d && !d.contains(e.relatedTarget)) ddHome(d);
});
// The place the visitor is in: a sector, a division or one of its lines, a part of the About page, a shop category
const here = () => {
  const [a = "", b = ""] = parts();
  if (a === "products") {
    const n = ask().get("i");
    return "products/" + (dvk + 1) + (n ? "/" + n : "");
  }
  if (a === "projects") return PF.s ? "projects/" + PF.s : "";
  if (a === "about") {
    const x = $(".pdn [aria-current]");
    return "about/" + (x ? x.dataset.jump.slice(2) : b || "co");
  }
  if (a === "p" && by(b)) return "store/" + by(b).k;
  return a === "store" && b ? "store/" + b : "";
};
const mark = () => {
  const m = $("#dm");
  if (!m) return;
  const k = here();
  if (m.k === k) return;
  m.k = k;
  document
    .querySelectorAll(".nav .dd [data-k],#dm [data-k]")
    .forEach((x) =>
      x.dataset.k === k || (x.closest("#dm") && k.startsWith(x.dataset.k + "/")) ? x.setAttribute("aria-current", "true") : x.removeAttribute("aria-current"),
    );
  document.querySelectorAll(".nav .dd").forEach(ddHome);
};
// Pictures and fonts that arrive on the way can move the place, so the page checks once more when it stops, unless the visitor has taken over
let unset;
const settle = (go) => {
  unset?.();
  const x = new AbortController(),
    o = { signal: x.signal, passive: true },
    end = () => {
      clearTimeout(T);
      x.abort();
    },
    T = setTimeout(end, 2500);
  unset = end;
  addEventListener(
    "scrollend",
    () => {
      end();
      go();
    },
    o,
  );
  ["wheel", "touchstart", "keydown", "pointerdown"].forEach((n) => addEventListener(n, end, o));
};
// Moves the page down to the chosen place
const land = () => {
  const [a, b] = parts(),
    n = a === "products" && +ask().get("i"),
    c = n && document.querySelectorAll("#dvw .lns>.ln")[n - 1],
    e = c || (a === "products" && AREAS[b - 1] ? $("#dvw") : a === "projects" && SECT[b] ? $("#p-r") : a === "about" && b ? $("#a-" + CSS.escape(b)) : null);
  if (!e) return;
  const go = () => e.isConnected && e.scrollIntoView({ behavior: calm() ? "auto" : "smooth", block: c ? "center" : "start" });
  go();
  settle(go);
  if (c) {
    c.classList.remove("hit");
    void c.offsetWidth;
    c.classList.add("hit");
  }
};
const navs = (sec) => NAV().map(([k, x]) => `<a href="#/${k}"${k === sec ? ' aria-current="page"' : ""}>${x}</a>`);
// Small screens: the menu opens out of the header bar itself. A page with sections or divisions lists them under its name
const SUBS = () => ({
  about: [
    ["co", t("الشركة", "Company")],
    ["vm", t("الرؤية والقيم", "Vision and values")],
    ["st", t("المحطات", "Milestones")],
    ["ld", t("القيادة", "Leadership")],
    ["ct", t("الشهادات والتراخيص", "Certificates and licences")],
    ["cn", t("اعتمادات الاستشاريين", "Consultant approvals")],
  ],
  products: AREAS.map((A, k) => [k + 1, t(A.ar, A.en)]),
  projects: Object.keys(SECT).map((k) => [k, t(...SECT[k])]),
  shop: Object.keys(C).map((k) => [k, cn(k)]),
});
const menu = (sec) => {
  const B = SUBS();
  return `<div class="mnu" id="dm" hidden><nav aria-label="${t("القائمة", "Menu")}"><ul>${NAV()
    .map(
      ([k, x]) =>
        `<li><div><a href="#/${k}"${k === sec ? ' aria-current="page"' : ""}><span>${x}</span></a>${B[k] ? `<button data-sub aria-expanded="false" aria-label="${t("أقسام", "Sections:")} ${x}">${i("down")}</button>` : ""}</div>${
          B[k]
            ? `<ul hidden>${B[k]
                .map((s) => {
                  const h = (k === "shop" ? "store" : k) + "/" + s[0];
                  return `<li><a href="#/${h}" data-k="${h}"><span>${s[1]}</span></a></li>`;
                })
                .join("")}</ul>`
            : ""
        }</li>`,
    )
    .join("")}</ul></nav></div>`;
};
const menuTo = (v) => {
  const m = $("#dm"),
    b = $("[data-menu]");
  if (!m || m.hidden === !v) return;
  const H = $(".head");
  m.style.setProperty("--mt", H.getBoundingClientRect().bottom + "px");
  m.hidden = !v;
  H.classList.toggle("open", v);
  b.setAttribute("aria-expanded", v);
  b.setAttribute("aria-label", v ? t("أغلق القائمة", "Close menu") : t("القائمة", "Menu"));
  b.innerHTML = i(v ? "x" : "list");
  document.documentElement.classList.toggle("lock", v);
  if (!v) m.querySelectorAll("[data-sub][aria-expanded=true]").forEach(subTo);
};
// One list open at a time, so the menu stays short
const subTo = (b) => {
  const v = b.getAttribute("aria-expanded") !== "true";
  document.querySelectorAll("#dm [data-sub]").forEach((x) => {
    const on = x === b && v;
    x.setAttribute("aria-expanded", on);
    x.parentNode.nextElementSibling.hidden = !on;
  });
  if (v) {
    const m = $("#dm"),
      r = b.closest("li").getBoundingClientRect(),
      q = m.getBoundingClientRect();
    if (r.bottom > q.bottom) m.scrollBy({ top: Math.min(r.bottom - q.bottom + 8, r.top - q.top), behavior: calm() ? "auto" : "smooth" });
  }
};
addEventListener("resize", () => {
  if (innerWidth > 1180) menuTo(false);
  if (typeof spy === "function") spy();
});
// The header, its menus and the footer follow the light or dark mode, and so does the logo
const brand = () => `assets/logo-on-${document.documentElement.dataset.theme === "dark" ? "dark" : "light"}.png`;
// Strip above the menu: one message at a time. The words rise in one after another, and the strip waits while the pointer or the keyboard is on it
const ANN = () => [
  [
    "#/about/ct",
    t("تصنيف الدرجة الثانية", "Grade 2 classified"),
    t("من وزارة البلديات والإسكان", "by the Ministry of Municipalities and Housing"),
    t("اطّلع على الشهادات", "See the certificates"),
  ],
  ["#/about/ct", t("أربع شهادات ISO سارية", "Four valid ISO certificates"), "", t("اطّلع على الشهادات", "See the certificates")],
  ["#/products", t("معدات أصلية", "Genuine equipment"), t("بضمان المصنّع", "with manufacturer warranty"), t("تصفّح المنتجات", "See the products")],
];
let ank = 0,
  anT = 0;
const annBar = () => {
  let n = 0;
  const w = (x) =>
    x
      .split(" ")
      .map((q) => `<i style="--n:${n++}">${q}</i>`)
      .join(" ");
  return `<aside class="ann" aria-label="${t("اعتمادات الشركة", "Company credentials")}">${ANN()
    .map((x, k) => {
      n = 0;
      return `<a href="${x[0]}"${k === ank ? ' class="on"' : ""}><b>${w(x[1])}${x[2] ? ` <span>${w(x[2])}</span>` : ""}</b><em style="--n:${n}">${x[3]}</em></a>`;
    })
    .join("")}</aside>`;
};
const annRun = () => {
  clearInterval(anT);
  anT = setInterval(() => {
    const e = $(".ann");
    if (!e || document.hidden || e.matches(":hover,:focus-within")) return;
    const A = [...e.children];
    e.classList.add("go");
    A.forEach((x) => x.classList.remove("out"));
    A[ank].classList.replace("on", "out");
    ank = (ank + 1) % A.length;
    A[ank].classList.add("on");
  }, 4200);
};
function header(sec) {
  const [a = "", b = ""] = parts(),
    p = a === "p" && by(b),
    cur = (k) => ((a === "store" && (k === "all" ? !b : b === k)) || (p && p.k === k) ? ' aria-current="page"' : "");
  return `${sec === "shop" ? "" : annBar()}<header${sec === "shop" ? ' class="on-shop"' : ""}><div class="head"><div class="wrap"><a class="logo" href="#/"><img src="${brand()}" alt="Power Source"></a><nav class="nav" aria-label="${t("الموقع", "Site")}"><ul>${topnav(sec)}</ul></nav><div class="acts"><button data-seek aria-label="${t("ابحث في المتجر", "Search the shop")}" title="${t("ابحث في المتجر", "Search the shop")}">${i("search")}</button><button class="lng" data-lang lang="${t("en", "ar")}">${t("English", "العربية")}</button><button data-theme-to aria-label="${S.theme === "dark" ? t("الوضع الفاتح", "Light mode") : t("الوضع الداكن", "Dark mode")}" title="${S.theme === "dark" ? t("فاتح", "Light") : t("داكن", "Dark")}">${i(S.theme === "dark" ? "sun" : "moon")}</button><button class="q" data-open aria-label="${t("طلب العرض", "Quote request")}" title="${t("طلب العرض", "Quote request")}">${i("quote")}<b data-n="q"></b></button><a class="cartl" href="#/cart" aria-label="${t("السلة", "Cart")}" title="${t("السلة", "Cart")}">${i("cart")}<b data-n="c"></b></a><a class="st" href="#/shop"${sec === "shop" ? ' aria-current="page"' : ""}>${t("المتجر", "Shop")}</a><button class="mb" data-menu aria-expanded="false" aria-controls="dm" aria-label="${t("القائمة", "Menu")}">${i("list")}</button></div></div>${menu(sec)}</div><i class="scr" aria-hidden="true"></i></header>
${
  sec === "shop" && !BUY.includes(a)
    ? `<div class="shopbar"><div class="wrap"><nav class="cats" aria-label="${t("أقسام المتجر", "Shop categories")}"><a href="#/store"${cur("all")}><span>${i("grid")}</span>${t("كل المنتجات", "All products")}</a>${Object.keys(
        C,
      )
        .map((k) => `<a href="#/store/${k}"${cur(k)}><span><img src="assets/scene/c-${k}.webp" alt=""></span>${cn(k)}</a>`)
        .join(
          "",
        )}</nav><form class="find" role="search" id="find"><button aria-label="${t("بحث", "Search")}">${i("search")}</button><input id="fq" type="search" value="${esc(F.q)}" aria-label="${t("ابحث في المنتجات", "Search products")}" placeholder="${t("اسم المنتج أو رقم القطعة", "Product name or part number")}"></form><a class="favl" href="#/fav" aria-label="${t("المفضلة", "Favourites")}" title="${t("المفضلة", "Favourites")}">${i("heart")}<b data-n="f"></b></a></div></div>`
    : ""
}`;
}
// The arrow beside the footer links points the way the page is read
I.go = '<path d="M9 5l7 7-7 7"/>';
const footer = () => {
  const a = (h, n, x, m) => `<li><a href="${h}"${m ? ' target="_blank" rel="noopener"' : ""}>${i(n)}<span>${x}</span></a></li>`,
    col = (h, l) => `<h2>${h}</h2><ul>${l.join("")}</ul>`,
    nm = Object.fromEntries(NAV());
  return `<footer><div class="ft ft__g"><section class="ft__c"><h2>${t("عن الشركة", "About the company")}</h2><p>${t("شركة سعودية لهندسة الطاقة والكهرباء، تأسست في الرياض عام 2014.", "A Saudi power and electrical engineering company, founded in Riyadh in 2014.")}</p><a class="ps-btn ps-btn--primary ps-btn--lg" href="#/quote">${t("اطلب عرض سعر", "Request a quote")}</a></section>
<section>${col(
    t("روابط", "Links"),
    ["about", "services", "projects", "shop", "contact"].map((k) => a("#/" + k, "go", nm[k])),
  )}</section>
<section>${col(
    t("المنتجات", "Products"),
    AREAS.map((A, k) => a("#/products/" + (k + 1), "go", t(A.ar, A.en))),
  )}</section>
<section class="ft__t">${col(t("تواصل معنا", "Contact us"), [a("tel:+966112774670", "phone", '<bdi dir="ltr">011 277 4670</bdi>'), a("mailto:info@powersourcesa.com", "mail", '<bdi dir="ltr">info@powersourcesa.com</bdi>'), a("https://www.google.com/maps/search/?api=1&query=Power+Source+6857+Bahr+Al+Arab+St+Al+Yarmouk+Riyadh", "pin", t("مبنى 6857، شارع بحر العرب، حي اليرموك، الرياض", "Building 6857, Bahr Al Arab St, Al Yarmouk, Riyadh"), 1)])}</section></div>
<div class="ft__b"><div class="ft ft__l"><nav class="ft__p" aria-label="${t("الخصوصية والأمان", "Privacy and security")}"><a href="#/privacy">${t("سياسة الخصوصية", "Privacy policy")}</a><a href="#/security">${t("الأمان", "Security")}</a><button data-ckset>${t("ملفات الارتباط", "Cookie settings")}</button></nav><p class="ft__d">${t("تصميم", "Designed by")} <b>${t("أسماء عثمان", "Asmaa Othman")}</b></p></div></div></footer>`;
};
// The page that was open before: choosing another part of the same page moves on from where the visitor is
let was;
// The parts of the page that follow the light or dark mode but are pictures or labels, not CSS
const paintTheme = () => {
  const D = S.theme === "dark";
  document.documentElement.dataset.theme = S.theme;
  $("meta[name=color-scheme]").content = S.theme;
  $(".head .logo img").src = brand();
  const b = $("[data-theme-to]");
  b.innerHTML = i(D ? "sun" : "moon");
  b.setAttribute("aria-label", D ? t("الوضع الفاتح", "Light mode") : t("الوضع الداكن", "Dark mode"));
  b.title = D ? t("فاتح", "Light") : t("داكن", "Dark");
  document.querySelectorAll('main img[src*="scene/v"]').forEach((m) => {
    const x = m.getAttribute("src").replace(/scene\/v[dl]-/, "scene/v" + (D ? "d" : "l") + "-");
    if (x !== m.getAttribute("src")) m.src = x;
  });
  document.querySelectorAll("main>.hx picture img").forEach((m, n) => (m.src = D ? pic("scene/p" + n) : `assets/scene/pl${n}.webp`));
};
// Going back with the browser shows a kept copy of the page: it takes the mode chosen since then
addEventListener("pageshow", (e) => {
  if (!e.persisted) return;
  try {
    const x = JSON.parse(localStorage.getItem("ps-shop")).theme;
    if (x && x !== S.theme) {
      S.theme = x;
      paintTheme();
      stage();
    }
  } catch {}
});
// Starts the page. keep = the page is already open and only its content changed
function render(keep) {
  document.documentElement.classList.remove("lock");
  paintTheme();
  const [a = "", b = ""] = parts();
  const blank = (x) => ({ cat: [], brand: [], max: 200000, sort: "", rows: F.rows, q: "", ...x });
  if (!keep) {
    info = 0;
    st = 0;
    qty = 1;
    sl = 0;
    if (a === "") pn = 2;
    if (a === "products") dvk = AREAS[b - 1] ? b - 1 : 0;
    if (a === "projects") {
      const u = ask();
      PF = {
        s: SECT[b] ? b : "",
        o: /^[01]$/.test(u.get("o")) ? u.get("o") : "",
        q: u.get("q") || "",
        v: ["map", "list"].includes(u.get("v")) ? u.get("v") : "cards",
        p: u.get("p") || "",
      };
      CS = 0;
      more = false;
    }
    if (a === "store") F = blank({ cat: C[b] ? [b] : [] });
    if (a === "brand") F = blank({ brand: [b] });
    if (a === "search") F = blank({ q: b });
    if (a === "fav") F = blank({ fav: true });
    if (LIST.includes(a)) {
      const u = ask(),
        L = (k) => u.get(k).split(",").filter(Boolean);
      if (u.has("cat")) F.cat = L("cat").filter((k) => C[k]);
      if (u.has("brand")) F.brand = L("brand");
      if (+u.get("max")) F.max = +u.get("max");
      if (["up", "down"].includes(u.get("sort"))) F.sort = u.get("sort");
    }
  }
  const p = a === "p" && by(b),
    list = LIST.includes(a);
  if (LIVE_PAGE) {
    const view = p ? () => product(p) : list ? store : { cart, checkout, pay, done, quote, thanks: quoteThanks, offer }[a];
    if (!view) {
      nav("#/store");
      return;
    }
    $("#main").innerHTML = lazy(view());
    if (p) document.title = p.b + " " + p.c + " | Power Source";
  }
  if (!keep) {
    const at = p ? p.k : a === "store" ? b : null;
    document
      .querySelectorAll(".shopbar .cats a")
      .forEach((x) =>
        x.getAttribute("href") === href("#/store" + (at ? "/" + at : "")) && at !== null
          ? x.setAttribute("aria-current", "page")
          : x.removeAttribute("aria-current"),
      );
    if ($("#fq")) $("#fq").value = F.q;
    document.querySelectorAll("[data-fav]").forEach((x) => x.setAttribute("aria-pressed", S.fav.includes(x.dataset.fav)));
    for (const [k, v] of Object.entries(K.v)) {
      const e = document.getElementById(k);
      if (e && !e.value) e.value = v;
    }
    const c = $("#ckc");
    if (c) c.innerHTML = ckPick();
    if (!$(".cb")) document.body.insertAdjacentHTML("beforeend", ckBar());
    if (a === "products" && AREAS[b - 1]) $("#dvw").innerHTML = lazy(dvPart(b - 1));
  }
  if (list) {
    fill();
    $("#srt").value = F.sort;
  }
  if (a === "projects") pfill();
  badges();
  stage();
  if (!keep) countUp();
  ogStart(keep);
  upShow();
  spy();
  crsStart();
  lwRun();
  hsRun();
  annRun();
  mark();
  if (!keep) {
    if (was !== a || !b) scrollTo(0, 0);
    was = a;
    land();
  }
}
let tm;
const say = (x) => {
  const m = $("#toast");
  m.innerHTML = i("check");
  m.append(x);
  m.hidden = false;
  const d = $("dialog[open]");
  (d || document.body).append(m);
  clearTimeout(tm);
  tm = setTimeout(() => (m.hidden = true), 3500);
};
const openQ = () => {
  drawer();
  $("#dq").showModal();
};
const PROTO = () =>
  LIVE
    ? t("أُرسلت رسالتك", "Your message was sent")
    : t("الإرسال من الموقع لم يُفعّل بعد. اتصل بنا على 011 277 4670", "Sending from the site is not switched on yet. Call us on 011 277 4670");
// Keeps what the visitor typed until the tab is closed. The shop never asks for card details, so none are here
const keep = () => {
  try {
    const { v, type, ship, pay, scope, need, qs, qi, qf, qa } = K;
    sessionStorage.setItem("ps-form", JSON.stringify({ v, type, ship, pay, scope, need, qs, qi, qf, qa }));
  } catch {}
};
try {
  const o = JSON.parse(sessionStorage.getItem("ps-form"));
  if (o && typeof o.v === "object") Object.assign(K, o);
} catch {}

// Back to top: appears after one screen, and its ring shows how far down the page you are
const upShow = () => {
  const b = $(".up");
  if (!b) return;
  const m = document.documentElement.scrollHeight - innerHeight;
  b.hidden = scrollY < innerHeight * 0.8;
  b.style.setProperty("--p", m > 0 ? Math.min(1, scrollY / m).toFixed(3) : 0);
};
let upq = 0;
addEventListener(
  "scroll",
  () => {
    if (!upq)
      upq = requestAnimationFrame(() => {
        upq = 0;
        upShow();
        spy();
      });
  },
  { passive: true },
);

// ---------- Events
addEventListener("hashchange", () => {
  if (location.hash !== "#q") render();
});
document.addEventListener("submit", (e) => {
  e.preventDefault();
  const f = e.target.id;
  if (f === "find") {
    const q = $("#fq").value.trim();
    nav(q ? "#/search/" + encodeURIComponent(q) : "#/store");
  }
  if (f === "part") {
    const v = $("#pn").value.trim();
    if (!v) {
      say(t("اكتب رقم القطعة أولاً", "Type a part number first"));
      $("#pn").focus();
      return;
    }
    const p = P.find((p) => p.c.toLowerCase() === v.toLowerCase());
    if (p) nav("#/p/" + p.id);
    else say(PROTO());
  }
  if (f === "ctf" && valid({ "c-n": "need", "c-p": "phone", "c-e": "mail", "c-m": "need" })) say(PROTO());
  if (
    f === "ckf" &&
    valid({ "k-n": "need", "k-p": "phone", "k-e": "mail", "k-co": "need", "k-vat": "vat", "k-city": "need", "k-dist": "need", "k-str": "need" })
  )
    place();
});
document.addEventListener("input", (e) => {
  const x = e.target;
  if (x.id === "mx") {
    F.max = +x.value;
    $("#mxv").innerHTML = money(F.max);
    fill();
  }
  if (x.id === "srt") {
    F.sort = x.value;
    fill();
  }
  if (x.id === "pjq") {
    PF.q = x.value.trim();
    pfill();
  }
  if (/^[kcq]-/.test(x.id)) {
    K.v[x.id] = x.value;
    keep();
  }
  if (x.type === "radio" && x.name in K) {
    K[x.name] = x.value;
    keep();
    if (x.name === "type") $("#cof").innerHTML = coF();
    if (x.name === "ship") {
      $("#shf").innerHTML = shipF();
      $("#shc").textContent = K.ship === "del" ? t("يُؤكَّد لاحقاً", "To be confirmed") : t("استلام من المقر", "Collection");
    }
  }
  if (x.dataset.f) {
    const a = F[x.dataset.f];
    x.checked ? a.push(x.value) : a.splice(a.indexOf(x.value), 1);
    fill();
  }
});
const shut = (x) =>
  document.querySelectorAll(".has.open").forEach((l) => {
    if (l !== x) {
      l.classList.remove("open");
      l.querySelector("[data-dd]").setAttribute("aria-expanded", false);
    }
  });
document.addEventListener("click", (e) => {
  const g = e.target.closest("g[data-pl]");
  if (g) {
    PF.p = g.dataset.pl;
    pfill();
    return;
  }
  const h = e.target.closest(".has");
  shut(e.target.closest(".dd a") ? null : h);
  const mk = e.target.closest(".dd [data-k],#dm [data-k]");
  if (mk && mk.dataset.k === here()) {
    e.preventDefault();
    land();
  }
  const sk = e.target.closest(".skip");
  if (sk) {
    e.preventDefault();
    $("#main").focus();
    return;
  }
  const l = e.target.closest('a[href="#q"]');
  if (l) {
    e.preventDefault();
    openQ();
    return;
  }
  if (e.target.tagName === "DIALOG") e.target.close();
  if (e.target.closest("#dm a") || !e.target.closest(".head")) menuTo(false);
  const b = e.target.closest("button");
  if (!b) return;
  const d = b.dataset;
  if ("lang" in d) {
    const f = FILES[PAGE] || PAGE;
    S.lang = t("en", "ar");
    save();
    location.href = f + (S.lang === "en" ? "-en" : "") + ".html" + location.search + location.hash;
  }
  if ("themeTo" in d) {
    S.theme = S.theme === "dark" ? "light" : "dark";
    save();
    paintTheme();
    stage();
  }
  if (d.tab) {
    const [r, k] = d.tab.split(":");
    tab[r] = k;
    b.parentNode.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", x === b));
    const el = $("#" + r);
    el.innerHTML = railItems(r);
    el.scrollTo({ left: 0 });
  }
  if (d.roll) {
    const [r, n] = d.roll.split(":");
    const e = $("#" + r);
    if (e.matches("[data-lw]")) {
      lwGo(e);
      lwRun();
    } else crsStep(e, +n);
  }
  if (d.hs) hsShow(d.hs, 0);
  if (d.hn) hsShow(hs, +d.hn);
  if (d.hx) hsNext(+d.hx);
  if (d.node) pwGo(+d.node, 1);
  if ("up" in d) {
    scrollTo({ top: 0, behavior: calm() ? "auto" : "smooth" });
    $("#main").focus({ preventScroll: true });
  }
  if (d.ms) mstone(+d.ms, 1);
  if (d.og) ogSet(+d.og);
  if (d.svt) svTab(+d.svt);
  if (d.svs) svGo(+d.svs);
  if (d.scope) {
    K.scope = d.scope;
    keep();
    nav("#/quote");
  }
  if (d.jump) $("#" + d.jump).scrollIntoView();
  if (d.div) div(+d.div, 1);
  if (d.pf) {
    const [k, v] = d.pf.split(":");
    if (k === "reset") {
      PF = { s: "", o: "", q: "", v: PF.v, p: "" };
      $("#pjq").value = "";
    } else {
      PF[k] = v;
      if (k === "q") $("#pjq").value = v;
    }
    more = false;
    pfill();
    if (k === "reset") $("#pjq").focus({ preventScroll: true });
    else ($(`#p-r [data-pf="${d.pf}"]`) || $("#pjb")).focus({ preventScroll: true });
    if ("go" in d) $("#p-r").scrollIntoView();
    else if (k === "s") {
      const y = $("#pjt").getBoundingClientRect().top;
      if (y < 80) scrollBy(0, y - 90);
    }
  }
  if (d.cs) caseGo(+d.cs, 1);
  if (d.pj) {
    pjShow(+d.pj);
    if (d.by) $(`#pjx [data-by="${d.by}"]`).focus();
  }
  if (d.fav) {
    const k = S.fav.indexOf(d.fav);
    k < 0 ? S.fav.push(d.fav) : S.fav.splice(k, 1);
    save();
    document.querySelectorAll(`[data-fav="${d.fav}"]`).forEach((x) => x.setAttribute("aria-pressed", k < 0));
    badges();
    if (F.fav && $("#grid") && k >= 0) fill();
  }
  if (d.copy) {
    const ok = () => say(t("نُسخ ", "Copied ") + d.copy);
    navigator.clipboard?.writeText(d.copy).then(ok, () => say(d.copy)) ?? say(d.copy);
  }
  if (d.add) {
    S.q[d.add] = (S.q[d.add] || 0) + ("main" in d ? qty : 1);
    save();
    badges();
    say(t("أضيف إلى طلب العرض", "Added to your quote request"));
  }
  if (d.cart) {
    S.c[d.cart] = (S.c[d.cart] || 0) + ("main" in d ? qty : 1);
    save();
    badges();
    say(t("أضيف إلى السلة", "Added to your cart"));
  }
  if (d.cq) {
    const [k, n] = d.cq.split(":");
    if (n === "0" || S.c[k] + +n < 1) delete S.c[k];
    else S.c[k] += +n;
    save();
    render(1);
    ($(`[data-cq="${d.cq}"]`) || $("#main")).focus({ preventScroll: true });
  }
  if (d.toq) {
    for (const k of d.toq === "*" ? Object.keys(S.c) : [d.toq]) {
      S.q[k] = (S.q[k] || 0) + S.c[k];
      delete S.c[k];
    }
    save();
    render(1);
    $("#main").focus({ preventScroll: true });
    say(t("نُقل إلى طلب العرض", "Moved to your quote request"));
  }
  if (d.paid) {
    S.o.st = d.paid;
    if (d.paid === "bank") S.o.pay = "bank";
    save();
    if (d.paid === "fail") {
      render(1);
      $(".ps-alert").scrollIntoView({ block: "center" });
    } else nav("#/done");
  }
  if (d.qty) {
    qty = Math.max(1, qty + +d.qty);
    $("#qty").textContent = qty;
  }
  if (d.line) {
    const k = d.line.slice(0, d.line.lastIndexOf(":")),
      n = d.line.slice(d.line.lastIndexOf(":") + 1);
    if (n === "0" || S.q[k] + +n < 1) delete S.q[k];
    else S.q[k] += +n;
    save();
    badges();
    qdraw();
    const r = b.closest("dialog") ? "#dq" : "#qtf";
    if (r === "#dq") drawer();
    ($(`${r} [data-line="${d.line}"]`) || $(r === "#dq" ? "#dq [data-close]" : "#qfi")).focus();
  }
  if (d.info) {
    info = +d.info;
    const p = by(parts()[1]);
    b.parentNode.querySelectorAll("button").forEach((x) => {
      x.setAttribute("aria-selected", x === b);
      x.tabIndex = x === b ? 0 : -1;
    });
    $("#ib").innerHTML = infoBody(p);
    $("#ib").setAttribute("aria-labelledby", b.id);
  }
  if (d.view) {
    F.rows = d.view === "1";
    document.querySelectorAll("[data-view]").forEach((x) => x.setAttribute("aria-pressed", x === b));
    fill();
  }
  if ("side" in d) b.setAttribute("aria-expanded", $("#side").classList.toggle("open"));
  if ("more" in d) {
    const n = PF.v === "list" ? 16 : 12;
    more = true;
    pfill();
    const e = $("#pjb").querySelectorAll("tbody tr,.pc")[n];
    e.tabIndex = -1;
    e.focus({ preventScroll: true });
  }
  if ("dd" in d) {
    const l = b.parentNode,
      v = l.classList.toggle("open");
    if (v) ddHome(l);
    b.setAttribute("aria-expanded", v);
    if (v)
      l.querySelectorAll("[data-im]").forEach((a) => {
        new Image().src = a.dataset.im;
      });
  }
  if ("seek" in d) {
    if (!$("#fq")) nav("#/shop");
    setTimeout(() => {
      scrollTo(0, 0);
      $("#fq").focus();
    }, 60);
  }
  if (d.sl) slide(+d.sl);
  if ("menu" in d) menuTo($("#dm").hidden);
  if ("sub" in d) subTo(b);
  if ("open" in d) openQ();
  if ("close" in d) b.closest("dialog").close();
  if (d.go) nav(d.go);
  if (d.say) say(d.say);
});
// Arrow keys move between product tabs
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (!$("#dm").hidden) {
      menuTo(false);
      $("[data-menu]").focus();
      return;
    }
    const o = $(".has.open");
    if (o) {
      shut();
      o.querySelector("[data-dd]").focus();
    } else document.activeElement?.closest?.(".has") && document.activeElement.blur();
  }
  const d = e.target.dataset;
  if (!d) return;
  let f;
  if (d.info && /^Arrow(Left|Right)$/.test(e.key)) f = (e.key === "ArrowLeft") === (S.lang === "ar");
  else return;
  e.preventDefault();
  const n = f ? e.target.nextElementSibling : e.target.previousElementSibling;
  if (n) {
    n.click();
    n.focus();
  }
});
render();
// Focus colours show only while someone moves with the Tab key
addEventListener(
  "keydown",
  (e) => {
    if (e.key === "Tab") document.documentElement.dataset.kb = "";
  },
  true,
);
addEventListener(
  "pointerdown",
  () => {
    delete document.documentElement.dataset.kb;
  },
  true,
);
