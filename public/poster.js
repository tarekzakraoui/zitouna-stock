// Zitouna Stock – posters, banners and the richer promo cards.
// Copyright © 2026 Tarek Zakraoui. All rights reserved.
// Used by labels.js. Everything is worked out in millimetres from the size chosen, so one design fits A4 to A0 and any banner.

export const EDGE = 3;   // colours go 3 mm past the edge, for the print shop's knife
export const POSTERS = [["A4", 210, 297], ["A3", 297, 420], ["A2", 420, 594], ["A1", 594, 841], ["A0", 841, 1189], ["1 × 0,5 m", 1000, 500], ["1 × 1 m", 1000, 1000], ["1,5 × 0,5 m", 1500, 500], ["2 × 1 m", 2000, 1000]];
// Colours: [coloured part, other part, price, shape behind the price]
export const THEMES = {
  red: ["#c21d12", "#ffffff", "#ffffff", "#ffd91a"], yellow: ["#ffd91a", "#ffffff", "#c21d12", "#c21d12"], green: ["#2c6b1d", "#ffffff", "#ffffff", "#ffd91a"],
  black: ["#111111", "#ffffff", "#ffd91a", "#c21d12"], blue: ["#0b4ea2", "#ffffff", "#ffffff", "#ffd91a"], orange: ["#e8862b", "#ffffff", "#111111", "#ffffff"],
  pink: ["#c2185b", "#ffffff", "#ffffff", "#ffd91a"], night: ["#2d1b5a", "#ffffff", "#f5c542", "#f5c542"]
};
export const HEADS = [["PROMO", "عرض"], ["OFFRE SPÉCIALE", "عرض خاص"], ["PRIX CHOC", "سعر مذهل"], ["NOUVEAU", "جديد"], ["ARRIVAGE", "وصل حديثًا"], ["DERNIERS JOURS", "آخر الأيام"], ["SOLDES", "تخفيضات"], ["SPÉCIAL RAMADAN", "عروض رمضان"], ["BONNE FÊTE", "عيدكم مبارك"], ["FAIT MAISON", "صنع محلي"]];

const lum = h => { const n = parseInt(h.slice(1), 16), c = [n >> 16, n >> 8 & 255, n & 255].map(v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; };
export const contrast = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
// A colour that stays readable on another one
const onto = (c, bg) => contrast(c, bg) >= 2.6 ? c : contrast("#111111", bg) > contrast("#ffffff", bg) ? "#111111" : "#ffffff";

// Where a photo goes in its frame: whole at first, then as big as the user wants (what goes past the frame is hidden). px and py move it (-1 to 1).
export function place(b, pw, ph, zoom, px, py){
  const k = Math.min(b.w / pw, b.h / ph) * zoom, w = pw * k, h = ph * k;
  const x = b.x + (b.w - w) / 2 + px * b.w / 2, y = b.y + (b.h - h) / 2 + py * b.h / 2;
  const x1 = Math.max(x, b.x), y1 = Math.max(y, b.y), x2 = Math.min(x + w, b.x + b.w), y2 = Math.min(y + h, b.y + b.h);
  if(x2 - x1 < .5 || y2 - y1 < .5) return null;
  return {x: x1, y: y1, w: x2 - x1, h: y2 - y1, sx: (x1 - x) / k, sy: (y1 - y) / k, sw: (x2 - x1) / k, sh: (y2 - y1) / k, k};
}

export function layoutPoster(L, enc, pic, T){
  const {tw, words4, kindOf, dt, num, UNITS, taken} = T, W = L.mmW, H = L.mmH, ops = [], warn = [];
  const inset = L.card ? 8 : 0, X = inset, Y = inset, CW = W - 2 * inset, CH = H - 2 * inset, m = Math.max(5, Math.min(CW, CH) * .045), land = CW / CH > 1.2;
  const rect = (x, y, w, h, c) => {
    // A colour touching the edge of a poster goes a little past it
    if(!inset){ const a = x <= .01 ? EDGE : 0, b = y <= .01 ? EDGE : 0, r = x + w >= W - .01 ? EDGE : 0, d = y + h >= H - .01 ? EDGE : 0; x -= a; y -= b; w += a + r; h += b + d; }
    ops.push({t: "r", x, y, w, h, c});
  };
  const text = (s, x, y, size, wt, c, al = "left", rtl = false) => ops.push({t: "t", s, x, y, size, wt, c, al, rtl});
  const kind = kindOf(L), {head, big, tags} = words4(L), full = L.tpl === "full", deal = L.price > 0 || ["xfory", "second", "forpay"].includes(kind);
  const band = L.band, low = full ? L.band : L.bg, words = ["xfory", "second", "forpay"].includes(kind), kg = L.w ? " kg" : "";
  if(inset) rect(0, 0, W, H, "#ffffff");
  rect(X, Y, CW, CH, low);

  // A line of text, on one or two lines, whichever comes out bigger in the box
  const split = (s, wt) => { const w = s.split(/\s+/); let best = null, bw = Infinity; for(let i = 1; i < w.length; i++){ const a = [w.slice(0, i).join(" "), w.slice(i).join(" ")], x = Math.max(...a.map(v => tw(v, 100, wt))); if(x < bw){ bw = x; best = a; } } return best; };
  function pile(b, items, c, cap = 1e9){   // items: {s, rtl, wt, r: size compared with the others}
    items = items.filter(i => i.s); if(!items.length || b.h < 2) return 0;
    let best = null;
    for(let n = 0; n < 1 << Math.min(items.length, 4); n++){
      const ls = items.flatMap((it, i) => { const two = n >> i & 1 ? split(it.s, it.wt) : null; return n >> i & 1 && !two ? [] : (two || [it.s]).map(s => ({...it, s})); });
      if(items.some((it, i) => n >> i & 1 && !split(it.s, it.wt))) continue;
      const tall = ls.reduce((a, l) => a + l.r * 1.22, 0), k = Math.min(b.h / tall, cap);
      const zs = ls.map(l => Math.min(l.r * k, 100 * b.w / tw(l.s, 100, l.wt))), score = Math.min(...zs.map((z, i) => z / ls[i].r));
      if(!best || score > best.score * 1.05) best = {ls, zs, score};
    }
    const h = best.zs.reduce((a, z) => a + z * 1.22, 0); let y = b.y + (b.h - h) / 2;
    best.ls.forEach((l, i) => { const z = best.zs[i]; text(l.s, b.x + b.w / 2, y + z * .93, z, l.wt, c, "center", !!l.rtl); y += z * 1.22; });
    return Math.min(...best.zs);
  }

  const hF = L.hF.trim() || (kind ? (kind === "pct" ? tags[0] : "PROMO") : tags[0]), hA = L.hA.trim() || (L.hF.trim() ? "" : tags[2]);
  function drawHead(b, c){
    if(!(hF && hA)) return void pile(b, [{s: hF, wt: 800, r: 1}, {s: hA, wt: 800, r: 1, rtl: true}], c);
    // French on the left and Arabic on the right when there is room, otherwise one above the other
    const gap = b.w * .06, z = Math.min(b.h * .8, 100 * (b.w - gap) / (tw(hF, 100, 800) + tw(hA, 100, 800)));
    if(z >= b.h * .38){ const y = b.y + b.h / 2 + z * .35; text(hF, b.x, y, z, 800, c); text(hA, b.x + b.w, y, z, 800, c, "right", true); }
    else pile(b, [{s: hF, wt: 800, r: 1}, {s: hA, wt: 800, r: 1, rtl: true}], c);
  }
  const old = ["price", "pct"].includes(kind) && L.old > 0 || kind === "custom" && L.old > L.price;
  function drawDeal(b, back){
    let c = onto(L.pc, back);
    if(L.shape !== "none"){
      const cx = b.x + b.w / 2, cy = b.y + b.h / 2, round = L.shape === "round", n = round ? 72 : 44, pts = [];
      // The shape is not stretched more than it needs to be
      const rx = Math.min(b.w, b.h * 1.7) / 2, ry = Math.min(b.h, b.w * 1.05) / 2;
      for(let i = 0; i < n; i++){ const a = i / n * 2 * Math.PI, r = round || i % 2 ? 1 : .87; pts.push([cx + rx * r * Math.cos(a), cy + ry * r * Math.sin(a)]); }
      ops.push({t: "p", pts, c: L.sc}); c = onto(L.pc, L.sc);
      const w = rx * (round ? 1.5 : 1.36), h = ry * (round ? 1.26 : 1.16); b = {x: cx - w / 2, y: cy - h / 2, w, h};
    }
    const off = words ? .07 : 0, pW = s => tw(big.a, s, 800) + s * .035 + Math.max(s * off + tw(big.b[0], s * big.b[1], 800), s * .07 + tw(big.c[0], s * big.c[1], 800));
    const hs = head.filter(Boolean), sub = [];
    if(L.mix && kind && kind !== "custom") sub.push([["au choix", false], ["على اختيارك", true]]);
    if(["nfor", "xfory", "second", "forpay"].includes(kind) && L.old > 0) sub.push([["1" + kg + " = " + dt(L.old) + " DT" + (kind === "nfor" ? "" : "    " + taken(L) + " = " + dt(L.price) + " DT"), false]]);
    else if(L.w) sub.push([["le kg", false], ["الكيلو", true]]);
    if(kind === "pct" && L.hF.trim()) sub.push([["−" + L.dp + " %", false]]);
    const main = (hs.length ? 27 : 0) + 74, few = (old ? 21 : 0) + sub.length * 13, k = Math.min(b.h / (main + few), b.w / pW(100)), s = 100 * k;
    // The small lines grow into the height that is left
    const g = few ? Math.min(2, (b.h - main * k) / (few * k)) * k : k;
    let y = b.y + (b.h - main * k - few * g) / 2; const cx = b.x + b.w / 2;
    if(hs.length){
      const gap = 6 * k, z = Math.min(20 * k, 100 * (b.w - gap) / hs.reduce((a, x) => a + tw(x, 100, 800), 0)), w = hs.reduce((a, x) => a + tw(x, z, 800), 0) + (hs.length - 1) * gap;
      if(z < 20 * k * .55){ pile({x: b.x, y, w: b.w, h: 25 * k}, [{s: head[0], wt: 800, r: 1}, {s: head[1], wt: 800, r: 1, rtl: true}], c); }
      else { let x = cx - w / 2; if(head[0]){ text(head[0], x, y + 18 * k, z, 800, c); x += tw(head[0], z, 800) + gap; } if(head[1]) text(head[1], x + tw(head[1], z, 800), y + 18 * k, z, 800, c, "right", true); }
      y += 27 * k;
    }
    const x0 = cx - pW(s) / 2, mx = x0 + tw(big.a, s, 800) + s * .035;
    const side = ([v, r, rtl], x, yy) => text(v, rtl ? x + tw(v, s * r, 800) : x, yy, s * r, 800, c, rtl ? "right" : "left", rtl);
    text(big.a, x0, y + s * .7, s, 800, c); side(big.b, mx + s * off, y + s * big.b[1] * .7); side(big.c, mx + s * .07, y + s * .7);
    y += 74 * k;
    const line = (parts, z, yy) => { const gap = z * .5, w = parts.reduce((a, p) => a + tw(p[0], z, 700), 0) + gap * (parts.length - 1); let x = cx - w / 2; parts.forEach(([v, rtl]) => { const vw = tw(v, z, 700); text(v, rtl ? x + vw : x, yy, z, 700, c, rtl ? "right" : "left", rtl); x += vw + gap; }); return cx - w / 2; };
    const wide = p => p.reduce((a, q) => a + tw(q[0], 100, 700), 0) + 50 * (p.length - 1);
    if(old){
      const a = "au lieu de", v = dt(L.old) + " DT", z = Math.min(14 * g, 100 * b.w / wide([[a], [v]])), x = line([[a, false], [v, false]], z, y + 16 * g), vx = x + tw(a, z, 700) + z * .5;
      ops.push({t: "r", x: vx - z * .08, y: y + 16 * g - z * .38, w: tw(v, z, 700) + z * .16, h: z * .09, c}); y += 21 * g;
    }
    sub.forEach(p => { line(p, Math.min(10 * g, 100 * b.w / wide(p)), y + 10 * g); y += 13 * g; });
  }
  const U = UNITS[L.qu], qty = U && L.q > 0 && !L.w ? num(L.q) + " " + U[0] : "";
  const drawNames = (b, c) => { const z = pile(b, [{s: L.fr.trim(), wt: 800, r: 1}, {s: L.ar.trim(), wt: 800, r: 1, rtl: true}, {s: qty, wt: 500, r: .5}], c, Math.min(CW, CH) * .2); if(z && z < Math.min(CW, CH) * .018) warn.push("wName"); };
  const drawMsg = (b, c) => pile(b, [{s: L.mF.trim(), wt: 700, r: 1}, {s: L.mA.trim(), wt: 700, r: 1, rtl: true}], c, b.h * .6);
  function drawPic(b){
    if(!pic) return;
    // Of a cut-out photo only the product counts, not the empty space around it
    const bb = L.cut ? T.boxOf(pic, L.ct) : {x: 0, y: 0, w: pic.w, h: pic.h}, p = place(b, bb.w, bb.h, L.pz, L.px, L.py); if(!p) return;
    p.sx += bb.x; p.sy += bb.y;
    ops.push({t: "i", pic, cut: L.cut, ct: L.ct, x: p.x, y: p.y, w: p.w, h: p.h, sx: p.sx, sy: p.sy, sw: p.sw, sh: p.sh}); lay.pic = b;
    // Dots per inch once printed; big prints are looked at from further away, so they need fewer
    const dpi = 25.4 / p.k, need = Math.max(W, H) <= 430 ? 130 : Math.max(W, H) <= 1200 ? 80 : 45;
    if(dpi < need) warn.push("wPic");
  }
  const mods = L.card && L.bar && enc ? enc.bits.length + enc.l + enc.r : 0;
  function drawCode(b){
    const mod = Math.max(.264, Math.min(.45, b.w / mods)), w = mods * mod, x = b.x + (b.w - w) / 2, bits = enc.bits; let i = 0;
    ops.push({t: "r", x, y: b.y, w, h: b.h, c: "#ffffff"});
    while(i < bits.length){ if(bits[i] === "1"){ let j = i; while(bits[j] === "1") j++; ops.push({t: "r", x: x + (enc.l + i) * mod, y: b.y + .8, w: (j - i) * mod, h: b.h - 5, c: "#000000"}); i = j; } else i++; }
    text(String(L.code).trim(), x + w / 2, b.y + b.h - .9, 3.4, 500, "#111111", "center");
  }

  // The parts, each with its share of the height; a part that is empty leaves its place to the others
  const lay = {W, H, ops, warn, pic: null, card: L.card, poster: !L.card}, shop = L.shop.trim(), msg = L.mF.trim() || L.mA.trim(), names = L.fr.trim() || L.ar.trim();
  const has = {head: hF || hA, pic, deal, names, msg};
  const column = (x, y, w, h, parts, c, gap = m * .6) => {
    parts = parts.filter(p => has[p[0]]); const sum = parts.reduce((a, p) => a + p[1], 0), free = h - gap * (parts.length - 1);
    parts.forEach(([p, r]) => { const b = {x, y, w, h: free * r / sum}; ({head: b => drawHead(b, c), pic: drawPic, deal: b => drawDeal(b, band), names: b => drawNames(b, c), msg: b => drawMsg(b, c)})[p](b); y += b.h + gap; });
  };
  const topInk = onto("#ffffff", band), lowInk = full ? topInk : onto("#111111", low), sh = shop ? Math.max(CH * (land ? .13 : .075), 9) : 0, ch = mods ? 17 : 0;
  const bottom = Y + CH - sh, inner = bottom - Y;
  if(shop){
    if(!full) rect(X, bottom, CW, sh, band); else rect(X + m, bottom, CW - 2 * m, Math.max(.3, CH * .002), topInk);
    const z = Math.min(sh * .5, 100 * (CW - 2 * m) / tw(shop, 100, 700)); text(shop, X + CW / 2, bottom + sh / 2 + z * .35, z, 700, topInk, "center");
  }
  if(land){
    const mid = CW * (deal ? .5 : 0), right = {x: X + mid + m, w: CW - mid - 2 * m};
    if(full){
      const hh = has.head ? inner * .24 : 0; if(hh) drawHead({x: X + m, y: Y + m * .6, w: CW - 2 * m, h: hh}, topInk);
      const y = Y + m * .6 + hh + (hh ? m * .5 : 0), h = bottom - m * .7 - y;
      if(deal) drawDeal({x: X + m, y, w: mid - m * 1.5, h}, band);
      column(right.x, y, right.w, h, [["pic", .6], ["names", .34], ["msg", .13]], topInk);
    } else {
      if(deal){ rect(X, Y, mid, inner, band); column(X + m, Y + m, mid - 2 * m, inner - 2 * m, [["head", .2], ["deal", .8]], topInk); }
      column(right.x, Y + m, right.w, inner - 2 * m, [...(deal ? [] : [["head", .24]]), ["pic", .58], ["names", .32], ["msg", .13]], lowInk);
    }
  } else if(full){
    column(X + m, Y + m, CW - 2 * m, inner - 2 * m, [["head", .13], ["names", .17], ["pic", .33], ["deal", .34], ["msg", .08]], topInk);
  } else {
    const cut = deal ? inner * (pic ? .44 : .54) : has.head ? inner * .2 : 0;
    if(cut){ rect(X, Y, CW, cut, band); column(X + m, Y + m, CW - 2 * m, cut - 2 * m, [["head", deal ? .2 : 1], ["deal", .8]], topInk); }
    column(X + m, Y + cut + m * .7, CW - 2 * m, inner - cut - m * 1.4 - (ch ? ch + 2 : 0), [["pic", .6], ["names", .3], ["msg", .1]], lowInk);
    if(ch) drawCode({x: X + m, y: bottom - m * .5 - ch, w: CW - 2 * m, h: ch});
  }
  lay.warn = [...new Set(warn)];
  return lay;
}

// ---------- Cutting out a plain background ----------
// Starts from the edges of the photo and removes everything close to the colour found there. The edge is then softened a little.
export function cutout(src, tol){
  const w = src.width, h = src.height, cv = document.createElement("canvas"); cv.width = w; cv.height = h;
  const c = cv.getContext("2d", {willReadFrequently: true}); c.drawImage(src, 0, 0);
  const im = c.getImageData(0, 0, w, h), d = im.data, rim = [];
  for(let x = 0; x < w; x += 4) rim.push(x, (h - 1) * w + x);
  for(let y = 0; y < h; y += 4) rim.push(y * w, y * w + w - 1);
  const med = k => { const a = rim.map(i => d[i * 4 + k]).sort((a, b) => a - b); return a[a.length >> 1]; }, R = med(0), G = med(1), B = med(2), lim = tol * tol * 3;
  const near = i => { const a = d[i * 4] - R, b = d[i * 4 + 1] - G, e = d[i * 4 + 2] - B; return a * a + b * b + e * e < lim; };
  const out = new Uint8Array(w * h), st = [];
  const push = i => { if(!out[i] && near(i)){ out[i] = 1; st.push(i); } };
  for(let x = 0; x < w; x++){ push(x); push((h - 1) * w + x); }
  for(let y = 0; y < h; y++){ push(y * w); push(y * w + w - 1); }
  while(st.length){ const i = st.pop(), x = i % w; if(x) push(i - 1); if(x < w - 1) push(i + 1); if(i >= w) push(i - w); if(i < w * (h - 1)) push(i + w); }
  for(let y = 0; y < h; y++) for(let x = 0; x < w; x++){
    const i = y * w + x; if(out[i]){ d[i * 4 + 3] = 0; continue; }
    const n = (x ? out[i - 1] : 0) + (x < w - 1 ? out[i + 1] : 0) + (y ? out[i - w] : 0) + (y < h - 1 ? out[i + w] : 0);
    if(n) d[i * 4 + 3] = n > 2 ? 60 : n > 1 ? 120 : 175;
  }
  let x1 = w, y1 = h, x2 = 0, y2 = 0;
  for(let y = 0; y < h; y++) for(let x = 0; x < w; x++) if(!out[y * w + x]){ if(x < x1) x1 = x; if(x > x2) x2 = x; if(y < y1) y1 = y; if(y > y2) y2 = y; }
  c.putImageData(im, 0, 0); cv.box = x2 > x1 && y2 > y1 ? [x1 / w, y1 / h, (x2 + 1 - x1) / w, (y2 + 1 - y1) / h] : [0, 0, 1, 1]; return cv;
}

// ---------- Letters as outlines ----------
// Follows the edge of a drawn text (alpha of each dot) and gives back smooth closed lines, so a letter one metre high is still sharp.
export function outline(px, w, h){
  const A = (x, y) => px[(y * w + x) * 4 + 3], at = (a, b) => (127.5 - a) / (b - a), next = new Map(), P = new Map(), T = 127.5;
  const SEG = {1: ["LB"], 2: ["BR"], 4: ["RT"], 8: ["TL"], 14: ["BL"], 13: ["RB"], 11: ["TR"], 7: ["LT"], 3: ["LR"], 12: ["RL"], 6: ["BT"], 9: ["TB"], 5: ["LB", "RT"], 10: ["TL", "BR"]};
  for(let y = 0; y < h - 1; y++) for(let x = 0; x < w - 1; x++){
    const a = A(x, y), b = A(x + 1, y), c = A(x + 1, y + 1), d = A(x, y + 1), code = (a > T ? 8 : 0) | (b > T ? 4 : 0) | (c > T ? 2 : 0) | (d > T ? 1 : 0);
    if(!code || code === 15) continue;
    const id = {T: (y * w + x) * 2, B: ((y + 1) * w + x) * 2, L: (y * w + x) * 2 + 1, R: (y * w + x + 1) * 2 + 1};
    const pt = e => e === "T" ? [x + at(a, b), y] : e === "B" ? [x + at(d, c), y + 1] : e === "L" ? [x, y + at(a, d)] : [x + 1, y + at(b, c)];
    for(const s of SEG[code]){ next.set(id[s[0]], id[s[1]]); if(!P.has(id[s[0]])) P.set(id[s[0]], pt(s[0])); }
  }
  const rings = [];
  while(next.size){
    const first = next.keys().next().value, r = []; let i = first;
    while(next.has(i)){ r.push(P.get(i)); const n = next.get(i); next.delete(i); i = n; }
    if(r.length > 3) rings.push(slim(r));
  }
  return rings;
}
// Drops the points that change nothing (less than a tenth of a dot)
function slim(r){
  let far = 0, fd = 0; r.forEach((p, i) => { const d = (p[0] - r[0][0]) ** 2 + (p[1] - r[0][1]) ** 2; if(d > fd){ fd = d; far = i; } });
  const run = a => {
    const keep = new Uint8Array(a.length); keep[0] = keep[a.length - 1] = 1; const st = [[0, a.length - 1]];
    while(st.length){
      const [i, j] = st.pop(), [x, y] = a[i], dx = a[j][0] - x, dy = a[j][1] - y, len = Math.hypot(dx, dy) || 1; let m = 0, md = .1;
      for(let k = i + 1; k < j; k++){ const d = Math.abs((a[k][0] - x) * dy - (a[k][1] - y) * dx) / len; if(d > md){ md = d; m = k; } }
      if(m){ keep[m] = 1; st.push([i, m], [m, j]); }
    }
    return a.filter((_, i) => keep[i]);
  };
  return [...run(r.slice(0, far + 1)).slice(0, -1), ...run([...r.slice(far), r[0]]).slice(0, -1)];
}
