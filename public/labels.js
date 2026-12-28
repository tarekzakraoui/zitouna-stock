// Zitouna Stock – shelf labels.
// Loaded only when the page is opened. It reads the products and never writes to them:
// the only thing it saves is the "labels" collection (one document per label).
// Every label is drawn from one list of shapes measured in millimetres (see layout),
// so what is on the screen and what will be printed are the same.

const TX = {
fr: {title: "Étiquettes de rayon", add: "+ Nouvelle étiquette", newT: "Nouvelle étiquette", editT: "Modifier l'étiquette", search: "Chercher une étiquette", empty: "Pas encore d'étiquette.", emptyQ: "Aucune étiquette trouvée.", load: "Chargement…", back: "Retour",
  noRules: "Les étiquettes ne sont pas encore autorisées dans Firebase. Publiez les nouvelles règles (firestore.rules), puis revenez ici.", noFont: "Les polices n'ont pas pu se charger. Ouvrez cette page une fois avec Internet.", edit: "Modifier", dup: "Dupliquer", del: "Supprimer", delQ: "Supprimer l'étiquette « {x} » ? Le produit n'est pas touché.", deleted: "Étiquette supprimée",
  save: "Enregistrer l'étiquette", saved: "Étiquette enregistrée", copyMsg: "Copie prête. Changez-la puis enregistrez.", leave: "Quitter sans enregistrer les changements ?", unsaved: "Une étiquette n'est pas enregistrée", go: "Continuer",
  imp: "Remplir depuis un produit", impPh: "Nom ou code-barres du produit", impNo: "Aucun produit trouvé.", linked: "Produit lié : {x}", unlink: "Détacher", gone: "Le produit n'est plus dans le stock.", chg: "Le prix du produit a changé : {a} → {b}", upd: "Mettre à jour", updDone: "Prix de l'étiquette mis à jour",
  style: "Style", simple: "Simple", promo: "Promo", weight: "Au poids", new: "Nouveau", fr: "Nom en français", ar: "Nom en arabe", qty: "Contenu (facultatif)", none: "Aucun", price: "Prix (DT)", priceK: "Prix du kilo (DT)", old: "Ancien prix (DT)", w: "Vendu au kilo", tagF: "Mention en français", tagA: "Mention en arabe", code: "Code-barres",
  colors: "Couleurs", cBand: "Bandeau", cBg: "Fond", cPrice: "Prix", reset: "Couleurs du style", size: "Taille et mise en page", custom: "Autre taille", wmm: "Largeur (mm)", hmm: "Hauteur (mm)", sBar: "Afficher le code-barres", sUnit: "Afficher le prix au kilo ou au litre", left: "Code-barres à gauche",
  eName: "Écrivez un nom.", ePrice: "Vérifiez le prix.", eOld: "L'ancien prix doit être plus haut que le prix promo.", eSize: "Largeur : 60 à 190 mm. Hauteur : 26 à 120 mm.", eQty: "Vérifiez le contenu.", wBar: "Le code-barres est trop large pour cette étiquette. Agrandissez-la ou masquez le code-barres.", wName: "Le nom est trop long pour cette étiquette.", real: "Taille réelle : {a} × {b} mm", preview: "Aperçu de l'étiquette"},
ar: {title: "ملصقات الرفوف", add: "+ ملصق جديد", newT: "ملصق جديد", editT: "تعديل الملصق", search: "ابحث عن ملصق", empty: "لا توجد ملصقات بعد.", emptyQ: "لم يتم العثور على أي ملصق.", load: "جارٍ التحميل…", back: "رجوع",
  noRules: "الملصقات غير مسموح بها بعد في Firebase. انشر القواعد الجديدة (firestore.rules) ثم عد إلى هنا.", noFont: "تعذر تحميل الخطوط. افتح هذه الصفحة مرة واحدة مع الإنترنت.", edit: "تعديل", dup: "نسخ", del: "حذف", delQ: "حذف الملصق «{x}»؟ لن يتغير المنتج.", deleted: "تم حذف الملصق",
  save: "حفظ الملصق", saved: "تم حفظ الملصق", copyMsg: "النسخة جاهزة. عدّلها ثم احفظها.", leave: "الخروج دون حفظ التغييرات؟", unsaved: "يوجد ملصق غير محفوظ", go: "متابعة",
  imp: "تعبئة من منتج", impPh: "اسم المنتج أو الباركود", impNo: "لم يتم العثور على أي منتج.", linked: "المنتج المرتبط: {x}", unlink: "فك الارتباط", gone: "المنتج لم يعد في المخزون.", chg: "تغيّر سعر المنتج: {a} ← {b}", upd: "تحديث", updDone: "تم تحديث سعر الملصق",
  style: "النمط", simple: "عادي", promo: "تخفيض", weight: "بالوزن", new: "جديد", fr: "الاسم بالفرنسية", ar: "الاسم بالعربية", qty: "المحتوى (اختياري)", none: "بدون", price: "السعر (د.ت)", priceK: "سعر الكيلو (د.ت)", old: "السعر القديم (د.ت)", w: "يباع بالكيلو", tagF: "العبارة بالفرنسية", tagA: "العبارة بالعربية", code: "الباركود",
  colors: "الألوان", cBand: "الشريط", cBg: "الخلفية", cPrice: "السعر", reset: "ألوان النمط", size: "الحجم والتخطيط", custom: "حجم آخر", wmm: "العرض (مم)", hmm: "الارتفاع (مم)", sBar: "إظهار الباركود", sUnit: "إظهار سعر الكيلو أو اللتر", left: "الباركود على اليسار",
  eName: "اكتب الاسم.", ePrice: "تحقق من السعر.", eOld: "يجب أن يكون السعر القديم أعلى من سعر التخفيض.", eSize: "العرض: من 60 إلى 190 مم. الارتفاع: من 26 إلى 120 مم.", eQty: "تحقق من المحتوى.", wBar: "الباركود أعرض من هذا الملصق. كبّر الملصق أو أخفِ الباركود.", wName: "الاسم طويل جدًا لهذا الملصق.", real: "الحجم الحقيقي: {a} × {b} مم", preview: "معاينة الملصق"},
en: {title: "Shelf labels", add: "+ New label", newT: "New label", editT: "Edit label", search: "Find a label", empty: "No labels yet.", emptyQ: "No label found.", load: "Loading…", back: "Back",
  noRules: "Labels aren't allowed in Firebase yet. Publish the new rules (firestore.rules), then come back here.", noFont: "The fonts could not load. Open this page once with the internet on.", edit: "Edit", dup: "Duplicate", del: "Delete", delQ: "Delete the label “{x}”? The product is not touched.", deleted: "Label deleted",
  save: "Save label", saved: "Label saved", copyMsg: "Copy ready. Change it, then save.", leave: "Leave without saving your changes?", unsaved: "A label is not saved", go: "Continue",
  imp: "Fill from a product", impPh: "Product name or barcode", impNo: "No product found.", linked: "Linked product: {x}", unlink: "Unlink", gone: "The product is no longer in the stock.", chg: "The product's price has changed: {a} → {b}", upd: "Update", updDone: "Label price updated",
  style: "Style", simple: "Simple", promo: "Promo", weight: "By weight", new: "New", fr: "Name in French", ar: "Name in Arabic", qty: "Contents (optional)", none: "None", price: "Price (DT)", priceK: "Price per kilo (DT)", old: "Old price (DT)", w: "Sold by the kilo", tagF: "Tag in French", tagA: "Tag in Arabic", code: "Barcode",
  colors: "Colours", cBand: "Band", cBg: "Background", cPrice: "Price", reset: "Style colours", size: "Size and layout", custom: "Other size", wmm: "Width (mm)", hmm: "Height (mm)", sBar: "Show the barcode", sUnit: "Show the price per kilo or litre", left: "Barcode on the left",
  eName: "Write a name.", ePrice: "Check the price.", eOld: "The old price must be higher than the promo price.", eSize: "Width: 60 to 190 mm. Height: 26 to 120 mm.", eQty: "Check the contents.", wBar: "The barcode is too wide for this label. Make the label bigger or hide the barcode.", wName: "The name is too long for this label.", real: "Real size: {a} × {b} mm", preview: "Label preview"}
};

// ---------- What a label is ----------
export const STYLES = {
  simple: {band: "#ffffff", bg: "#ffffff", pc: "#111111"},
  promo: {band: "#ffd91a", bg: "#ffd91a", pc: "#c21d12"},
  weight: {band: "#2c6b1d", bg: "#ffffff", pc: "#111111"},
  new: {band: "#e8862b", bg: "#ffffff", pc: "#111111"}
};
const SIZES = [[80, 39], [60, 39]];
const UNITS = {g: ["g", "غ", 1000, "kg"], kg: ["kg", "كغ", 1, "kg"], ml: ["ml", "مل", 1000, "L"], L: ["L", "ل", 1, "L"]};
const HEX = /^#[0-9a-f]{6}$/i;
export const blank = () => ({fr: "", ar: "", q: 0, qu: "", price: 0, w: false, old: 0, tagF: "", tagA: "", code: "", style: "simple", ...STYLES.simple,
  mmW: 80, mmH: 39, bar: true, unit: true, left: false, pcode: "", base: 0});
// Anything read from the database is put back into a known shape
function clean(v){
  const b = blank(), o = {};
  for(const k in b){ const t = typeof b[k]; o[k] = typeof v[k] === t && (t !== "number" || isFinite(v[k])) ? v[k] : b[k]; }
  if(!STYLES[o.style]) o.style = "simple";
  for(const k of ["band", "bg", "pc"]) if(!HEX.test(o[k])) o[k] = STYLES[o.style][k];
  if(!UNITS[o.qu]){ o.qu = ""; o.q = 0; }
  o.mmW = Math.min(190, Math.max(60, o.mmW)); o.mmH = Math.min(120, Math.max(26, o.mmH));
  return o;
}
export const dt = m => ((m || 0) / 1000).toFixed(3).replace(".", ",");
const num = q => String(+(+q).toFixed(3)).replace(".", ",");

// ---------- Barcode ----------
// Returns the bars as 0/1 text and the empty margins the scanner needs on each side
export function encode(J, raw){
  const code = String(raw || "").trim();
  if(!code) return null;
  const d = /^\d+$/.test(code) ? code.length : 0;
  for(const f of (d === 13 ? ["EAN13"] : d === 8 ? ["EAN8"] : d === 12 ? ["UPC"] : []).concat("CODE128")){
    let ok = false; const o = {};
    try { J(o, code, {format: f, flat: true, valid: v => { ok = v; }}); } catch(e) { ok = false; }
    if(ok && o.encodings) return {bits: o.encodings.map(e => e.data).join(""), l: f === "EAN13" ? 11 : f === "EAN8" ? 7 : f === "UPC" ? 9 : 10, r: f === "EAN13" || f === "EAN8" ? 7 : f === "UPC" ? 9 : 10};
  }
  return null;
}

// ---------- Layout: shapes in millimetres ----------
const FONT = '"ZLabel",Rubik,sans-serif';
let mctx = null;
// Width of a text in mm
function tw(s, size, wt){
  if(!mctx) mctx = document.createElement("canvas").getContext("2d");
  mctx.font = `${wt} 100px ${FONT}`;
  return mctx.measureText(s).width * size / 100;
}
const inkOn = hex => { const n = parseInt(hex.slice(1), 16), c = [n >> 16, n >> 8 & 255, n & 255].map(v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2] > .3 ? "#111111" : "#ffffff"; };
export function layout(L, enc){
  const W = L.mmW, H = L.mmH, ops = [], warn = [];
  const rect = (x, y, w, h, c) => ops.push({t: "r", x, y, w, h, c});
  const text = (s, x, y, size, wt, c, al = "left", rtl = false) => ops.push({t: "t", s, x, y, size, wt, c, al, rtl});
  const wide = W / (H / 39) >= 72, u = Math.min(H / 39, wide ? W / 80 : W / 60);
  const ink = inkOn(L.bg), bink = inkOn(L.band);
  rect(0, 0, W, H, L.bg);

  // Names
  const hh = (wide || !L.ar ? 11 : 12) * u, px = 3 * u;
  if(L.band !== L.bg) rect(0, 0, W, hh, L.band); else rect(0, hh - .3, W, .3, ink);
  const U = UNITS[L.qu], hasQ = U && L.q > 0 && !L.w, qF = hasQ ? num(L.q) + " " + U[0] : "", qA = hasQ ? num(L.q) + " " + U[1] : "";
  const nm = wide ? [4.3 * u, 4.7 * u, 3.2 * u] : [3.7 * u, 3.9 * u, 2.9 * u], sp = 1.1 * u;
  const wF = k => tw(L.fr, nm[0] * k, 700) + (qF ? sp + tw(qF, nm[2] * k, 500) : 0);
  const wA = k => L.ar ? tw(L.ar, nm[1] * k, 700) + (qA ? sp + tw(qA, nm[2] * k, 500) : 0) : 0;
  const room = W - 2 * px, need = k => wide && L.ar ? wF(k) + wA(k) + 2.5 * u : Math.max(wF(k), wA(k));
  let k = 1; while(need(k) > room && k > .6) k -= .02;
  if(need(k) > room) warn.push("wName");
  const yF = wide || !L.ar ? hh / 2 + nm[0] * k * .35 : hh * .42, yA = wide ? hh / 2 + nm[0] * k * .35 : hh * .84;
  text(L.fr, px, yF, nm[0] * k, 700, bink);
  if(qF) text(qF, px + tw(L.fr, nm[0] * k, 700) + sp, yF, nm[2] * k, 500, bink);
  if(L.ar){
    text(L.ar, W - px, yA, nm[1] * k, 700, bink, "right", true);
    if(qA) text(qA, W - px - tw(L.ar, nm[1] * k, 700) - sp, yA, nm[2] * k, 500, bink, "right", true);
  }

  // Small lines under the price
  const sub = [], sz = (wide ? 2.9 : 2.5) * u;
  if(L.w){
    const kilo = [["le kg · ", 700, false], ["الكيلو", 700, true]], c = L.unit ? "100 g = " + dt(Math.round(L.price / 10)) + " DT" : "";
    if(wide) sub.push(c ? [...kilo, ["   " + c, 500, false]] : kilo); else { sub.push(kilo); if(c) sub.push([[c, 500, false]]); }
  } else if(hasQ && L.unit) sub.push([[dt(Math.round(L.price * U[2] / L.q)) + " DT / " + U[3], 500, false]]);
  const lineW = l => l.reduce((a, [s, w]) => a + tw(s, sz, w), 0), subW = Math.max(0, ...sub.map(lineW));

  // Right side: tag and barcode. Bars are never thinner than a scanner can read (0.264 mm)
  const tags = L.style === "promo" ? ["Promo", dt(L.old), "تخفيض"] : [L.tagF, "", L.tagA], hasT = L.style === "promo" || !!(L.tagF || L.tagA);
  const mods = L.bar && enc ? enc.bits.length + enc.l + enc.r : 0;
  let ts = (wide ? 3.5 : 2.9) * u * (mods ? 1 : 1.35);
  const chip = L.style === "promo", pad = chip ? 1.4 * u : 0, gap = 1.6 * u;
  const parts = () => [tags[0] ? tw(tags[0], ts, 700) + 2 * pad : 0, tags[1] ? tw(tags[1], ts * 1.05, 500) : 0, tags[2] ? tw(tags[2], ts, 700) : 0];
  const tagW = () => { const p = parts().filter(Boolean); return p.reduce((a, b) => a + b, 0) + gap * (p.length - 1); };
  const base = wide ? 17 : 11.5; let ps = base * u;
  const [din, mil] = dt(L.price).split(",");
  const priceW = s => tw(din, s, 800) + s * .035 + Math.max(tw("," + mil, s * .435, 800), s * .07 + tw("DT", s * .25, 800));
  const free = () => W - px - 2 * u - 1.5 * u - Math.max(priceW(ps), subW);
  let mod = Math.max(.264, Math.min(.6, .3 * u));
  const rw = () => Math.max(mods * mod, hasT ? tagW() : 0);
  if(mods) mod = Math.max(.264, Math.min(mod, free() / mods));
  while(hasT && tagW() > Math.max(free(), mods * mod) && ts > 2.2) ts -= .1;
  while(rw() > free() && ps > base * u * .6) ps -= .25;
  if(rw() > free()) warn.push(mods * mod > free() ? "wBar" : "wName");
  const top = hh, bh = H - hh, R = rw();
  const pL = L.left && R ? W - px - Math.max(priceW(ps), subW) : px, rR = L.left ? 2 * u + R : W - 2 * u;

  // Price: large dinars, small millimes
  const cap = ps * .7, sg = sub.length ? 3.1 * u : 0, blockH = cap + sg + sub.length * sz * .75 + (sub.length - 1 > 0 ? 1.1 * u : 0);
  const y0 = top + (bh - blockH) / 2, by = y0 + cap;
  text(din, pL, by, ps, 800, L.pc);
  const mx = pL + tw(din, ps, 800) + ps * .035;
  text("," + mil, mx, y0 + ps * .435 * .7, ps * .435, 800, L.pc);
  text("DT", mx + ps * .07, by, ps * .25, 800, L.pc);
  sub.forEach((l, i) => { let x = pL; const y = by + sg + sz * .75 + i * (sz * .75 + 1.1 * u); l.forEach(([s, w, rtl]) => { const ww = tw(s, sz, w); text(s, rtl ? x + ww : x, y, sz, w, ink, rtl ? "right" : "left", rtl); x += ww; }); });

  // Tag, then barcode on a white patch
  let dg = Math.max(1.9, 2.5 * u);
  if(mods) dg = Math.min(dg, dg * enc.bits.length * mod / tw(String(L.code).trim(), dg, 500));   // never wider than the bars
  const barH = mods ? Math.max(6, (wide ? (hasT ? 9 : 12.5) : (hasT ? 7 : 8.5)) * u) : 0;
  const tH = hasT ? ts * .72 + 2 * (chip ? .9 * u : 0) : 0, pH = mods ? 1 + barH + .6 + dg * .72 + .7 : 0, tg = hasT && mods ? 1.4 * u : 0;
  let y = top + (bh - tH - tg - pH) / 2;
  if(hasT){
    const p = parts(), n = p.filter(Boolean).length, w = tagW(), full = n > 1 ? Math.max(w, mods * mod) : w, g = n > 1 ? gap + (full - w) / (n - 1) : 0;
    let x = rR - full; const ty = y + tH / 2 + ts * .35;
    if(p[0]){ if(chip) rect(x, y, p[0], tH, "#c21d12"); text(tags[0], x + pad, ty, ts, 700, chip ? "#ffffff" : ink); x += p[0] + g; }
    if(p[1]){ text(tags[1], x, ty, ts * 1.05, 500, ink); rect(x - .3, ty - ts * .4, p[1] + .6, .28 * u, ink); x += p[1] + g; }
    if(p[2]) text(tags[2], rR, ty, ts, 700, ink, "right", true);
    y += tH + tg;
  }
  if(mods){
    const w = mods * mod, x = rR - w;
    if(L.bg.toLowerCase() !== "#ffffff") rect(x, y, w, pH, "#ffffff");
    const b = enc.bits; let i = 0;
    while(i < b.length){ if(b[i] === "1"){ let j = i; while(b[j] === "1") j++; rect(x + (enc.l + i) * mod, y + 1, (j - i) * mod, barH, "#000000"); i = j; } else i++; }
    text(String(L.code).trim(), x + w / 2, y + 1 + barH + .6 + dg * .72, dg, 500, "#111111", "center");
  }
  return {W, H, ops, warn: [...new Set(warn)]};
}
// Draws the shapes on a canvas: s is the number of dots per mm
export function paint(cv, lay, s){
  cv.width = Math.round(lay.W * s); cv.height = Math.round(lay.H * s);
  const c = cv.getContext("2d"); c.textBaseline = "alphabetic";
  lay.ops.forEach(o => {
    c.fillStyle = o.c;
    if(o.t === "r"){ c.fillRect(o.x * s, o.y * s, o.w * s, o.h * s); return; }
    c.font = `${o.wt} ${o.size * s}px ${FONT}`; c.textAlign = o.al; c.direction = o.rtl ? "rtl" : "ltr";
    c.fillText(o.s, o.x * s, o.y * s);
  });
}
let fonts = null;
function loadFonts(){
  if(!fonts) fonts = Promise.all(["latin", "arabic"].flatMap(s => [500, 700, 800].map(async w => {
    const f = new FontFace("ZLabel", `url(${new URL(`fonts/rubik-${s}-${w}-normal.woff2`, import.meta.url)})`, {weight: String(w),
      unicodeRange: s === "arabic" ? "U+0600-06FF,U+0750-077F,U+0870-08FF,U+200C-200E,U+FB50-FDFF,U+FE70-FEFC" : "U+0000-05FF,U+2000-200B,U+2010-206F,U+20AC,U+2122"});
    document.fonts.add(await f.load());
  }))).catch(e => { fonts = null; throw e; });
  return fonts;
}

// ---------- The two pages ----------
export function init(app){
  const {F, fs, esc, toM} = app;
  const t = (k, v) => { let s = (TX[app.lang()] || TX.fr)[k] ?? TX.fr[k] ?? k; for(const x in v || {}) s = s.split("{" + x + "}").join(v[x]); return s; };
  const $ = s => document.querySelector(s), elL = $("#v-labels"), elE = $("#v-labeledit");
  const col = () => F.collection(fs, "labels");
  let LAB = {}, unsub = null, got = false, denied = false, J = null, fontOk = null, q = "", view = "", lastLang = "", drawn = "", eye = null;
  let D = null, id = null, orig = "";   // the label being edited, its id (null when new), and how it was when opened
  const dirty = () => !!D && JSON.stringify(D) !== orig;
  const lname = L => (app.lang() === "ar" ? L.ar || L.fr : L.fr || L.ar);

  function start(){
    if(unsub) return;
    denied = false;
    unsub = F.onSnapshot(col(), s => {
      const n = {}; s.docs.forEach(d => { n[d.id] = {...clean(d.data()), at: d.data().changedAt || 0}; });
      LAB = n; got = got || !s.metadata.fromCache || s.size > 0;
      if(view === "labels") drawList();
    }, () => { denied = true; unsub = null; if(view === "labels") drawList(); });
  }
  const ready = Promise.all([loadFonts().then(() => { fontOk = true; }, () => { fontOk = false; }), app.loadJB().then(j => { J = j; }, () => {})]).then(() => { if(view === "labels") drawList(); else if(view === "labeledit" && D) preview(); });
  const lay = L => layout(L, J && L.bar ? encode(J, L.code) : null);

  // The label keeps its own price. It only says that the product's price is no longer the one it was made with.
  function change(L){
    if(!L.pcode) return null;
    const p = app.P()[L.pcode];
    if(!p) return app.loaded() ? {gone: true} : null;
    return (p.price || 0) !== L.base || !!p.w !== L.w ? {a: L.base, b: p.price || 0, w: !!p.w} : null;
  }
  // On a promotion the product's price is the crossed-out one, so the promo price is left alone
  function applied(L, c){
    const n = {...L, base: c.b, w: c.w};
    if(L.style === "promo") n.old = c.b; else n.price = c.b;
    return n;
  }
  function write(i, L, isNew){
    const o = {...L, changedAt: Date.now(), changedBy: app.who()}; delete o.at;
    if(isNew){ o.addedAt = o.changedAt; o.addedBy = o.changedBy; }
    // Offline this answers only when the internet is back, so nobody waits for it
    return F.setDoc(F.doc(fs, "labels", i), o, {merge: true});
  }
  const refused = e => { if(e && e.code === "permission-denied"){ denied = true; app.toast(t("noRules")); return true; } return false; };

  const bar = title => `<div class="bar"><button class="back" aria-label="${esc(t("back"))}"><svg width="28" height="28"><use href="#backI"/></svg></button><h2>${esc(title)}</h2></div>`;

  function openList(){
    elL.innerHTML = bar(t("title")) + `<div class="pad"><button class="go" id="lbNew">${esc(t("add"))}</button><div id="lbDraft"></div>
      <input id="lbQ" class="lbq" type="search" placeholder="${esc(t("search"))}" aria-label="${esc(t("search"))}" value="${esc(q)}"><div id="lbList" class="lblist"></div></div>`;
    elL.querySelector(".back").onclick = () => app.go("menu");
    $("#lbNew").onclick = async () => { if(await canDrop()) edit(null, blank()); };
    $("#lbQ").oninput = e => { q = e.target.value; drawList(); };
    drawList();
  }
  const canDrop = async () => !dirty() || await app.ask(t("leave"));
  function drawList(){
    const box = $("#lbList"); if(!box) return;
    $("#lbNew").disabled = denied;
    $("#lbDraft").innerHTML = dirty() ? `<div class="lbnote"><span>${esc(t("unsaved"))}: <b>${esc(lname(D) || "…")}</b></span><button id="lbGo">${esc(t("go"))}</button></div>` : "";
    if(dirty()) $("#lbGo").onclick = () => app.go("labeledit");
    if(denied){ box.innerHTML = `<p class="lbnote bad">${esc(t("noRules"))}</p>`; return; }
    const s = q.trim().toLowerCase(), all = Object.entries(LAB);
    $("#lbQ").hidden = !all.length;
    const rows = all.filter(([, L]) => !s || [L.fr, L.ar, L.code].some(x => x.toLowerCase().includes(s))).sort((a, b) => b[1].at - a[1].at);
    if(!rows.length){ box.innerHTML = `<p class="lbempty">${esc(t(!got ? "load" : all.length ? "emptyQ" : "empty"))}</p>`; return; }
    // Nothing is rebuilt when nothing changed (this runs each time any product is saved)
    const now = JSON.stringify([rows, rows.map(([, L]) => change(L)), fontOk, !!J, app.lang()]);
    if(now === drawn && box.firstElementChild) return;
    drawn = now;
    box.innerHTML = rows.map(([i, L]) => { const c = change(L);
      return `<article class="lbcard" data-i="${esc(i)}"><button class="lbprev" data-a="edit" aria-label="${esc(t("edit") + " " + lname(L))}"><canvas width="1" height="1" style="aspect-ratio:${L.mmW}/${L.mmH}"></canvas></button>
        ${c ? `<div class="lbnote ${c.gone ? "" : "bad"}"><span>${c.gone ? "" : "⚠ "}${esc(c.gone ? t("gone") : t("chg", {a: dt(c.a), b: dt(c.b)}))}</span>${c.gone ? "" : `<button data-a="upd">${esc(t("upd"))}</button>`}</div>` : ""}
        <div class="lbacts"><button data-a="edit">${esc(t("edit"))}</button><button data-a="dup">${esc(t("dup"))}</button><button data-a="del" class="warn">${esc(t("del"))}</button></div></article>`; }).join("");
    // Only the labels on screen are drawn, so a long list stays light on a phone
    if(eye) eye.disconnect();
    if(fontOk !== null){
      eye = new IntersectionObserver(es => es.forEach(e => { const L = LAB[e.target.closest(".lbcard").dataset.i]; if(e.isIntersecting && L) paint(e.target, lay(L), 8); else e.target.width = e.target.height = 1; }), {rootMargin: "500px"});
      box.querySelectorAll("canvas").forEach(cv => eye.observe(cv));
    }
    box.querySelectorAll("[data-a]").forEach(b => b.onclick = () => act(b.dataset.a, b.closest(".lbcard").dataset.i));
  }
  async function act(a, i){
    const L = LAB[i]; if(!L) return;
    if(a === "del"){
      if(!(await app.ask(t("delQ", {x: lname(L)})))) return;
      if(id === i){ D = null; id = null; }
      F.deleteDoc(F.doc(fs, "labels", i)).catch(refused); app.toast(t("deleted")); return;
    }
    if(a === "upd"){
      const c = change(L); if(!c || c.gone) return;
      const n = applied(L, c);
      // An update that no longer makes sense (a promo above the normal price) is opened instead of saved
      if(!check(n)){ write(i, n).catch(refused); app.toast(t("updDone")); if(id === i){ D = null; id = null; } return; }
      if(await canDrop()){ edit(i, L); D = n; openEdit(); check(D) && err(check(D)); }
      return;
    }
    if(!(id === i && a === "edit" && dirty()) && !(await canDrop())) return;
    if(a === "edit" && id === i && dirty()){ app.go("labeledit"); return; }
    if(a === "dup"){ edit(null, L); orig = ""; app.toast(t("copyMsg")); } else edit(i, L);
  }
  function edit(i, L){ id = i; D = {...L}; delete D.at; orig = JSON.stringify(D); app.go("labeledit"); }

  function check(L){
    if(!L.fr.trim() && !L.ar.trim()) return "eName";
    if(!(L.price > 0)) return "ePrice";
    if(L.style === "promo" && !(L.old > L.price)) return "eOld";
    if(!(L.q >= 0)) return "eQty";
    if(!(L.mmW >= 60 && L.mmW <= 190 && L.mmH >= 26 && L.mmH <= 120)) return "eSize";
    return "";
  }
  const err = k => { $("#lbErr").textContent = k ? t(k) : ""; };
  const dec = m => m > 0 ? (m / 1000).toFixed(3) : "";
  function openEdit(){
    if(!D){ app.go("labels"); return; }
    const inp = (k, type, extra = "") => `<label class="f" for="lb_${k}">${esc(t(k === "price" && D.w ? "priceK" : k))}</label><input id="lb_${k}" ${type} ${extra}>`;
    const chk = (k, l) => `<label class="lbchk"><input type="checkbox" id="lb_${k}" ${D[k] ? "checked" : ""}><span>${esc(t(l))}</span></label>`;
    const color = (k, l) => `<label class="lbcol"><input type="color" id="lb_${k}" value="${D[k]}"><span>${esc(t(l))}</span></label>`;
    const std = SIZES.findIndex(s => s[0] === D.mmW && s[1] === D.mmH);
    elE.innerHTML = bar(t(id ? "editT" : "newT")) + `
      <div class="lbstage"><canvas id="lbCv" role="img"></canvas><small id="lbReal"></small><p id="lbWarn" class="warn" role="status"></p></div>
      <form class="pad" id="lbForm">
        <label class="f" for="lbImp" style="margin-top:0">${esc(t("imp"))}</label><input id="lbImp" type="search" autocomplete="off" placeholder="${esc(t("impPh"))}"><div id="lbHits"></div><div id="lbLink"></div>
        <div class="f lbh">${esc(t("style"))}</div><div class="lbseg">${Object.keys(STYLES).map(s => `<button type="button" data-s="${s}" aria-pressed="${s === D.style}" class="${s === D.style ? "on" : ""}">${esc(t(s))}</button>`).join("")}</div>
        ${inp("fr", 'autocomplete="off" dir="ltr"')}${inp("ar", 'autocomplete="off" dir="rtl"')}
        <div class="lb2"><div>${inp("price", 'inputmode="decimal" autocomplete="off"')}</div>${D.style === "promo" ? `<div>${inp("old", 'inputmode="decimal" autocomplete="off"')}</div>` : ""}</div>
        ${chk("w", "w")}
        ${D.w ? "" : `<label class="f" for="lb_q">${esc(t("qty"))}</label><div class="lb2"><input id="lb_q" inputmode="decimal" autocomplete="off"><select id="lb_qu" aria-label="${esc(t("qty"))}"><option value="">${esc(t("none"))}</option>${Object.keys(UNITS).map(x => `<option ${x === D.qu ? "selected" : ""}>${x}</option>`).join("")}</select></div>`}
        ${D.style === "promo" ? "" : `<div class="lb2"><div>${inp("tagF", 'autocomplete="off" dir="ltr"')}</div><div>${inp("tagA", 'autocomplete="off" dir="rtl"')}</div></div>`}
        ${inp("code", 'autocomplete="off" dir="ltr"')}
        <details${openD.c ? " open" : ""} id="lbDc"><summary>${esc(t("colors"))}</summary><div class="lbcols">${color("band", "cBand")}${color("bg", "cBg")}${color("pc", "cPrice")}</div><button type="button" class="link" id="lbReset">${esc(t("reset"))}</button></details>
        <details${openD.s ? " open" : ""} id="lbDs"><summary>${esc(t("size"))}</summary>
          <select id="lbSize" aria-label="${esc(t("size"))}">${SIZES.map((s, i) => `<option value="${i}" ${i === std ? "selected" : ""}>${s[0]} × ${s[1]} mm</option>`).join("")}<option value="-1" ${std < 0 ? "selected" : ""}>${esc(t("custom"))}</option></select>
          <div class="lb2" id="lbCus" ${std < 0 ? "" : "hidden"}><div><label class="f" for="lb_mmW">${esc(t("wmm"))}</label><input id="lb_mmW" inputmode="decimal"></div><div><label class="f" for="lb_mmH">${esc(t("hmm"))}</label><input id="lb_mmH" inputmode="decimal"></div></div>
          ${chk("bar", "sBar")}${chk("unit", "sUnit")}${chk("left", "left")}</details>
        <div class="err" id="lbErr" role="alert"></div>
        <button class="go" type="submit">${esc(t("save"))}</button>
        ${id ? `<div class="lbacts" style="margin-top:12px"><button type="button" id="lbDup">${esc(t("dup"))}</button><button type="button" id="lbDel" class="warn">${esc(t("del"))}</button></div>` : ""}
      </form>`;
    const n = v => { const x = parseFloat(app.latin(v)); return isFinite(x) ? x : 0; };
    const V = {fr: D.fr, ar: D.ar, tagF: D.tagF, tagA: D.tagA, code: D.code, price: dec(D.price), old: dec(D.old), q: D.q ? num(D.q) : "", mmW: D.mmW, mmH: D.mmH};
    for(const k in V){
      const e = $("#lb_" + k); if(!e) continue;
      e.value = V[k];
      e.oninput = () => { const v = e.value; D[k] = k === "price" || k === "old" ? Math.max(0, toM(app.latin(v)) || 0) : ["q", "mmW", "mmH"].includes(k) ? n(v) : v; err(""); preview(); };
    }
    for(const k of ["w", "bar", "unit", "left"]) $("#lb_" + k).onchange = e => { D[k] = e.target.checked; if(k === "w") redraw(); else preview(); };
    for(const k of ["band", "bg", "pc"]) $("#lb_" + k).oninput = e => { D[k] = e.target.value; preview(); };
    if($("#lb_qu")) $("#lb_qu").onchange = e => { D.qu = e.target.value; preview(); };
    elE.querySelectorAll("[data-s]").forEach(b => b.onclick = () => { setStyle(b.dataset.s); redraw(); });
    $("#lbReset").onclick = () => { Object.assign(D, STYLES[D.style]); redraw(); };
    $("#lbDc").ontoggle = e => { openD.c = e.target.open; }; $("#lbDs").ontoggle = e => { openD.s = e.target.open; };
    $("#lbSize").onchange = e => { const s = SIZES[e.target.value]; $("#lbCus").hidden = !!s; if(s){ [D.mmW, D.mmH] = s; $("#lb_mmW").value = s[0]; $("#lb_mmH").value = s[1]; } preview(); };
    $("#lbImp").oninput = e => hits(e.target.value);
    $("#lbImp").onkeydown = e => { if(e.key === "Enter"){ e.preventDefault(); const v = e.target.value.trim(), p = app.P()[v] || found(v)[0]; if(p) take(p); } };
    elE.querySelector(".back").onclick = async () => { if(await canDrop()){ D = null; id = null; app.go("labels"); } };
    if(id){ const i = id; $("#lbDup").onclick = () => { const c = {...D}; edit(null, c); orig = ""; openEdit(); window.scrollTo(0, 0); app.toast(t("copyMsg")); }; $("#lbDel").onclick = async () => { await act("del", i); if(!D) app.go("labels"); }; }
    $("#lbForm").onsubmit = e => { e.preventDefault(); save(); };
    link(); preview();
  }
  const openD = {c: false, s: false};
  function redraw(){ const y = window.scrollY; openEdit(); window.scrollTo(0, y); }
  function setStyle(s){
    const old = D.style; D.style = s; Object.assign(D, STYLES[s]);
    // The product's own price becomes the crossed-out price of a promotion, and comes back when leaving it
    if(s === "promo" && old !== "promo" && !D.old) D.old = D.price;
    if(old === "promo" && s !== "promo"){ if(D.old) D.price = D.old; D.old = 0; }
    if(s === "new" && !D.tagF && !D.tagA){ D.tagF = "Nouveau"; D.tagA = "جديد"; }
    if(old === "new" && s !== "new" && D.tagF === "Nouveau"){ D.tagF = ""; D.tagA = ""; }
    if(s === "weight") D.w = true;
  }
  const found = v => { const s = v.trim().toLowerCase(); return s ? app.list().filter(p => [p.code, p.fr, p.ar, p.en].some(x => String(x || "").toLowerCase().includes(s))).slice(0, 6) : []; };
  function hits(v){
    const r = found(v), box = $("#lbHits");
    box.innerHTML = r.length ? r.map((p, i) => `<button type="button" class="lbhit" data-n="${i}"><b>${esc(p.fr)}${p.ar ? ` · <bdi>${esc(p.ar)}</bdi>` : ""}</b><small>${esc(p.code)} · ${dt(p.price)} DT${p.w ? " / kg" : ""}</small></button>`).join("") : v.trim() ? `<p class="lbempty">${esc(t("impNo"))}</p>` : "";
    box.querySelectorAll("[data-n]").forEach(b => b.onclick = () => take(r[b.dataset.n]));
  }
  function take(p){
    Object.assign(D, {fr: p.fr || "", ar: p.ar || "", code: String(p.code), pcode: String(p.code), price: p.price || 0, base: p.price || 0, w: !!p.w, old: 0, q: 0, qu: ""});
    if(p.w && D.style === "simple") setStyle("weight"); else if(!p.w && D.style === "weight") setStyle("simple");
    D.w = !!p.w;
    if(D.style === "promo") D.old = p.price || 0;
    redraw();
  }
  function link(){
    const box = $("#lbLink"); if(!box) return;
    const c = change(D), p = D.pcode && app.P()[D.pcode];
    box.innerHTML = !D.pcode ? "" : `<div class="lbnote ${c && !c.gone ? "bad" : ""}"><span>${esc(c ? (c.gone ? t("gone") : "⚠ " + t("chg", {a: dt(c.a), b: dt(c.b)})) : t("linked", {x: p ? app.pname(p) : D.pcode}))}</span>${c && !c.gone ? `<button type="button" id="lbUpd">${esc(t("upd"))}</button>` : `<button type="button" id="lbUn">${esc(t("unlink"))}</button>`}</div>`;
    if($("#lbUpd")) $("#lbUpd").onclick = () => { D = applied(D, c); redraw(); };
    if($("#lbUn")) $("#lbUn").onclick = () => { D.pcode = ""; D.base = 0; link(); };
  }
  function preview(){
    const cv = $("#lbCv"); if(!cv || fontOk === null) return;
    const L = clean(D), l = lay(L);
    paint(cv, l, Math.max(8, 700 / l.W));
    cv.setAttribute("aria-label", t("preview") + ": " + [L.fr, L.ar, dt(L.price) + " DT"].filter(Boolean).join(", "));
    $("#lbReal").textContent = t("real", {a: num(L.mmW), b: num(L.mmH)});
    $("#lbWarn").textContent = [...l.warn, ...(fontOk ? [] : ["noFont"])].map(k => t(k)).join(" ");
  }
  function save(){
    const e = check(D); err(e);
    if(e){ if(e === "eSize"){ $("#lbDs").open = true; } return; }
    const L = clean(D); for(const k of ["fr", "ar", "tagF", "tagA", "code"]) L[k] = L[k].trim();
    const isNew = !id, i = id || F.doc(col()).id, keep = D;
    // If Firebase refuses, the label comes back as unsaved instead of being lost
    write(i, L, isNew).catch(x => { if(refused(x) && !D){ D = keep; id = isNew ? null : i; orig = ""; if(view === "labels") drawList(); } });
    D = null; id = null; app.toast(t("saved")); app.go("labels");
  }

  return {
    show(v){ view = v; lastLang = app.lang(); start(); if(v === "labels") openList(); else openEdit(); },
    // Called when the products or the language change; what is being typed is never redrawn
    refresh(v){
      view = v; if(v !== "labels" && v !== "labeledit") return;
      if(lastLang !== app.lang()){ lastLang = app.lang(); if(v === "labels") openList(); else openEdit(); }
      else if(v === "labels") drawList(); else if(D) link();
    },
    busy: dirty,
    stop(){ if(unsub) unsub(); unsub = null; LAB = {}; got = false; D = null; id = null; elL.innerHTML = elE.innerHTML = ""; },
    ready
  };
}
