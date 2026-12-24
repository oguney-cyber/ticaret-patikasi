/* Konu kartlarındaki şekiller. Kitaptaki şekiller bu uygulama için yeniden çizildi (SVG, tema renkleriyle).
   Veri grafikleri yaklaşık değerlerle çizilmiştir; başlıklarında "yaklaşık" yazar.
   Kartta kullanım: tek başına bir satırda "@fig kimlik". */
(function (root) {
  'use strict';
  const e = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const n1 = (v) => Math.round(v * 10) / 10;
  const T = (x, y, s, o) => { o = o || {}; return `<text x="${n1(x)}" y="${n1(y)}"${o.a ? ` text-anchor="${o.a}"` : ''}${o.c ? ` class="${o.c}"` : ''}${o.r ? ` transform="rotate(${o.r} ${n1(x)} ${n1(y)})"` : ''}>${e(s)}</text>`; };
  const L = (x1, y1, x2, y2, c) => `<line x1="${n1(x1)}" y1="${n1(y1)}" x2="${n1(x2)}" y2="${n1(y2)}" class="${c || 'ax'}"/>`;
  const PL = (pts, c) => `<polyline points="${pts.map(p => n1(p[0]) + ',' + n1(p[1])).join(' ')}" class="${c}"/>`;
  const PG = (pts, c) => `<polygon points="${pts.map(p => n1(p[0]) + ',' + n1(p[1])).join(' ')}" class="${c}"/>`;
  const RC = (x, y, w, h, c, rx) => `<rect x="${n1(x)}" y="${n1(y)}" width="${n1(w)}" height="${n1(h)}" rx="${rx == null ? 8 : rx}" class="${c}"/>`;
  const CI = (x, y, r, c) => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${r}" class="${c}"/>`;
  function AR(x1, y1, x2, y2, c, hs) {
    c = c || 'ar'; hs = hs || 10;
    const a = Math.atan2(y2 - y1, x2 - x1), bx = x2 - hs * Math.cos(a), by = y2 - hs * Math.sin(a), px = Math.sin(a) * hs * 0.55, py = -Math.cos(a) * hs * 0.55;
    return L(x1, y1, bx, by, c) + `<polygon points="${n1(x2)},${n1(y2)} ${n1(bx + px)},${n1(by + py)} ${n1(bx - px)},${n1(by - py)}" class="${c}h"/>`;
  }
  const TM = (x, y, lines, o) => lines.map((s, k) => T(x, y + k * ((o && o.lh) || 17), s, Object.assign({ a: 'middle' }, o || {}))).join('');
  const BOX = (x, y, w, h, lines, c, tc) => RC(x, y, w, h, c || 'bx') + TM(x + w / 2, y + h / 2 - (lines.length - 1) * 8.5 + 5, lines, { c: tc || '' });
  const SVG = (w, h, body) => `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" focusable="false">${body}</svg>`;
  const LEG = (x, y, items, dx) => items.map((it, k) => { const xx = x + (dx ? k * dx : 0), yy = y + (dx ? 0 : k * 19); return L(xx, yy - 5, xx + 22, yy - 5, it[0]) + T(xx + 28, yy, it[1], { c: 'lg' }); }).join('');
  const smp = (fn, a, b, n) => Array.from({ length: (n || 60) + 1 }, (_, k) => { const t = a + (b - a) * k / (n || 60); return fn(t); });

  // Zaman/veri grafikleri için koordinat sistemi
  function frame(o) {
    const W = o.w || 520, H = o.h || 300, m = Object.assign({ l: 46, r: 14, t: 14, b: 44 }, o.m || {});
    const X = (v) => m.l + (v - o.x[0]) / (o.x[1] - o.x[0]) * (W - m.l - m.r);
    const Y = (v) => H - m.b - (v - o.y[0]) / (o.y[1] - o.y[0]) * (H - m.t - m.b);
    let s = '';
    (o.shade || []).forEach(b => { s += RC(X(b[0]), m.t, X(b[1]) - X(b[0]), H - m.b - m.t, 'sh', 0); });
    (o.yt || []).forEach(v => { s += L(m.l, Y(v), W - m.r, Y(v), 'gr') + T(m.l - 6, Y(v) + 4.5, (o.yf || String)(v), { a: 'end', c: 'tk' }); });
    (o.xt || []).forEach(v => { s += L(X(v), H - m.b, X(v), H - m.b + 5, 'ax') + T(X(v), H - m.b + 19, (o.xf || String)(v), { a: 'middle', c: 'tk' }); });
    s += L(m.l, m.t - 4, m.l, H - m.b, 'ax') + L(m.l, H - m.b, W - m.r + 4, H - m.b, 'ax');
    if (o.xl) s += T((m.l + W - m.r) / 2, H - 5, o.xl, { a: 'middle', c: 'lb' });
    if (o.yl) s += T(13, (m.t + H - m.b) / 2, o.yl, { a: 'middle', c: 'lb', r: -90 });
    return { X, Y, W, H, m, s, line: (pts, c) => PL(pts.map(p => [X(p[0]), Y(p[1])]), c) };
  }
  // İktisat diyagramı ekseni: oklu eksenler, uç etiketleri, isteğe bağlı işaretler
  function E(o) {
    const W = o.w || 520, H = o.h || 336, m = Object.assign({ l: 54, r: 26, t: 30, b: 50 }, o.m || {});
    const X = (v) => m.l + v / o.xm * (W - m.l - m.r), Y = (v) => H - m.b - v / o.ym * (H - m.t - m.b);
    let s = AR(m.l, H - m.b, m.l, m.t - 16, 'ax', 8) + AR(m.l, H - m.b, W - m.r + 14, H - m.b, 'ax', 8);
    s += T(m.l + 8, m.t - 10, o.yl || '', { c: 'lb' }) + T(W - m.r + 12, H - m.b + 38, o.xl || '', { a: 'end', c: 'lb' }) + T(m.l - 8, H - m.b + 16, '0', { a: 'end', c: 'tk' });
    (o.xt || []).forEach(t => { s += L(X(t[0]), H - m.b, X(t[0]), H - m.b + 5, 'ax') + T(X(t[0]), H - m.b + 18, t[1], { a: 'middle', c: 'tk' }); });
    (o.yt || []).forEach(t => { s += L(m.l - 5, Y(t[0]), m.l, Y(t[0]), 'ax') + T(m.l - 8, Y(t[0]) + 4.5, t[1], { a: 'end', c: 'tk' }); });
    const P = (pts, c) => PL(pts.map(p => [X(p[0]), Y(p[1])]), c);
    const D = (x, y, lab, dx, dy, c) => CI(X(x), Y(y), 5, c || 'pt') + (lab ? T(X(x) + (dx == null ? 9 : dx), Y(y) + (dy == null ? -8 : dy), lab, { c: 'hd' }) : '');
    const G = (x, y) => L(X(x), Y(y), X(x), Y(0), 'gd') + L(X(x), Y(y), X(0), Y(y), 'gd');
    return { X, Y, W, H, m, s, P, D, G };
  }
  // tanjant noktasında verilen eğimde kayıtsızlık eğrisi: y = A x^(-a)
  function ic(x0, y0, slope, x1, x2) { const a = slope * x0 / y0, A = y0 * Math.pow(x0, a); return smp(x => [x, A * Math.pow(x, -a)], x1, x2, 50); }
  // içbükey PPF (çeyrek elips): yatay uç a, dikey uç b
  const ppfE = (a, b) => smp(t => [a * Math.cos(t), b * Math.sin(t)], 0, Math.PI / 2, 60);
  const ppfAt = (a, b, slope) => { const t = Math.atan(b / (a * slope)); return [a * Math.cos(t), b * Math.sin(t)]; };   // |eğim| = slope olan nokta
  const clipY = (pts, lo, hi) => pts.filter(p => p[1] >= lo && p[1] <= hi);
  // sayı doğrusu: değerleri sıralı gösterir
  function numline(items, o) {
    o = o || {}; const W = 520, H = o.h || 110, lo = o.lo, hi = o.hi, x = (v) => 30 + (v - lo) / (hi - lo) * (W - 60), y = 52;
    let s = AR(16, y, W - 10, y, 'ax', 8) + L(x(0), y - 8, x(0), y + 8, 'ax') + T(x(0), y + 26, '0', { a: 'middle', c: 'tk' });
    items.forEach((it, k) => { s += CI(x(it[0]), y, 6, it[2] || 'pt') + T(x(it[0]), y - 16 - (k % 2) * 0, it[1], { a: 'middle', c: 'hd' }) + T(x(it[0]), y + 26, (it[0] > 0 ? '+' : '') + it[0] + '%', { a: 'middle', c: 'tk' }) + (it[3] ? T(x(it[0]), y + 44, it[3], { a: 'middle', c: 'lg' }) : ''); });
    if (o.cap) s += T(W / 2, H - 6, o.cap, { a: 'middle', c: 'lb' });
    return SVG(W, H, s);
  }
  // yatay çubuk grafik
  function hbars(rows, o) {
    o = o || {}; const W = 520, rh = o.rh || 24, H = 20 + rows.length * rh + 20, lw = o.lw || 170, mx = o.max || Math.max(...rows.map(r => r[1]));
    let s = '';
    rows.forEach((r, k) => { const y = 14 + k * rh, w = (W - lw - 60) * r[1] / mx; s += T(lw - 8, y + rh / 2 + 4, r[0], { a: 'end', c: 'lg' }) + RC(lw, y + 3, w, rh - 8, r[2] || 'b1', 3) + T(lw + w + 6, y + rh / 2 + 4, r[1] + (o.unit || ''), { c: 'tk' }); });
    if (o.cap) s += T(W / 2, H - 4, o.cap, { a: 'middle', c: 'lb' });
    return SVG(W, H, s);
  }

  const F = {};

  /* ======================= Bölüm 1 ======================= */
  F.comp1925 = (() => {
    const W = 520, H = 250, bw = 70, base = 200, sc = 1.7;
    const bars = [['İthalat 1925', 90, 'gıda + sanayi girdisi', 'b0'], ['İthalat 2018', 30, '', 'b0'], ['İhracat 1925', 20, 'sermaye + tüketim + otomobil', 'b1'], ['İhracat 2018', 60, '', 'b1']];
    let s = '';
    bars.forEach((b, k) => {
      const x = 40 + k * 120, h1 = b[1] * sc, h2 = (100 - b[1]) * sc;
      s += RC(x, base - h1, bw, h1, b[3], 0) + RC(x, base - h1 - h2, bw, h2, 'bx', 0) + T(x + bw / 2, base - h1 / 2 + 5, '%' + b[1], { a: 'middle', c: b[3] === 'b1' ? 'tw' : 'hd' }) + T(x + bw / 2, base + 18, b[0], { a: 'middle', c: 'lg' });
    });
    s += RC(40, 230, 14, 12, 'b0', 2) + T(60, 240, 'ithalatta: gıda, yem, içecek + sanayi girdileri', { c: 'lg' });
    s += RC(40, 248, 14, 12, 'b1', 2) + T(60, 258, 'ihracatta: sermaye malı + tüketim malı + otomobil', { c: 'lg' });
    return { t: 'Şekil 1-1 · ABD ticaretinin bileşimi, 1925 ve 2018 (yaklaşık)', n: 'Yüz yıl önce ticaret ham madde ve basit işlenmiş mallardı; bugün çoğu yüksek işlenmiş tüketim ve sermaye malı, üretim sırasında sınırları birkaç kez geçiyor.', svg: SVG(W, H + 18, s) };
  })();
  F.regions = { t: 'Tablo 1-1 · Dünya ticaretindeki paylar, 2018 (%)', n: 'En büyük akım Avrupa içi ticaret (4.5 trilyon dolar). Avrupa içi + ABD ile ticaret dörtte bir. Afrika, dünya topraklarının %20\'sine ve nüfusun %17\'sine rağmen ticaretin %2\'si.',
    svg: hbars([['Avrupa ve Amerika (ihracat)', 49, 'b0'], ['Asya (ihracat)', 29], ['Avrupa içi + ABD', 26], ['Avrupa içi', 21], ['Orta Doğu ve Rusya', 9], ['Amerika kıtası içi', 8], ['Afrika (ihracat)', 2, 'b2'], ['Avustralya, Y. Zelanda', 2]], { unit: '%', lw: 190 }) };
  F.tradegdp = { t: 'Tablo 1-2 · Ticaret/GSYH oranı, 2018 (seçilmiş ülkeler, %)', n: 'Oranı en yüksek ülkeler küçük ekonomiler; büyük ülkeler ticaretin çoğunu kendi içinde yapar. Türkiye %30, ABD %16.',
    svg: hbars([['Hong Kong', 188], ['Singapur', 163], ['Macaristan', 84], ['Almanya', 44], ['Meksika', 40], ['Türkiye', 30, 'b4'], ['Hindistan', 22], ['Çin', 19], ['Japonya', 18], ['ABD', 16], ['Brezilya', 15]], { unit: '%', lw: 120, rh: 22 }) };
  F.goldenages = (() => {
    const fr = frame({ x: [1870, 2020], y: [0, 40], xt: [1870, 1890, 1913, 1930, 1950, 1970, 1990, 2010], yt: [0, 10, 20, 30, 40], yf: v => v + '%', yl: 'ticaret / GSYH', shade: [[1890, 1913], [1950, 2018]], h: 290 });
    const pts = [[1870, 10], [1880, 12], [1890, 13], [1900, 16], [1913, 19], [1918, 13], [1925, 15], [1932, 9], [1938, 10], [1945, 8], [1950, 10], [1960, 11], [1970, 13], [1980, 18], [1990, 19], [2000, 25], [2008, 30], [2009, 25], [2014, 29], [2018, 28]];
    return { t: 'Şekil 1-3 · İki "altın çağ" (şematik)', n: 'Birinci altın çağ 1890–1913: buharlı gemi ve demiryolu. Savaşlar ve Büyük Buhran bunu bitirdi; çoğu sanayi ülkesi 1913 düzeyine ancak 1970\'lerde döndü. İkinci altın çağ 1950 sonrası: GATT ile tarife indirimleri ve 1956\'da icat edilen konteyner.',
      svg: SVG(fr.W, fr.H, fr.s + fr.line(pts, 'l1') + T(fr.X(1901), fr.Y(36), '1. altın çağ', { a: 'middle', c: 'tp' }) + T(fr.X(1985), fr.Y(36), '2. altın çağ', { a: 'middle', c: 'tp' }) + T(fr.X(1932), fr.Y(4), 'savaşlar, buhran', { a: 'middle', c: 'lg' })) };
  })();
  F.tariffs = (() => {
    const fr = frame({ x: [1860, 2020], y: [0, 30], xt: [1860, 1880, 1900, 1920, 1940, 1960, 1980, 2000, 2020], yt: [0, 5, 10, 15, 20, 25, 30], yf: v => v + '%', yl: 'ortalama tarife', shade: [[1914, 1918], [1929, 1939], [1939, 1945]], h: 290 });
    const pts = [[1860, 14], [1870, 15], [1880, 15], [1890, 16], [1900, 15], [1913, 14], [1920, 11], [1925, 15], [1930, 19], [1933, 25], [1937, 22], [1945, 18], [1950, 15], [1960, 12], [1970, 10], [1980, 9], [1990, 8], [2000, 6], [2010, 4], [2019, 4]];
    return { t: 'Şekil 1-4 · 35 ülkenin ortalama tarifesi, 1860–2019 (yaklaşık)', n: '1860–1913 arası yaklaşık %15. Smoot–Hawley (1930) ve misillemeler 1933\'te %25\'e çıkardı (ticaret savaşı). İkinci Dünya Savaşı\'ndan sonra GATT turlarıyla düştü.',
      svg: SVG(fr.W, fr.H, fr.s + fr.line(pts, 'l2') + T(fr.X(1933), fr.Y(26.5), 'Smoot–Hawley', { a: 'middle', c: 'tb' }) + T(fr.X(1975), fr.Y(13), 'GATT turları', { a: 'middle', c: 'lg' })) };
  })();
  F.uschina = (() => {
    const xs = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15];
    const us = [3.1, 3.2, 3.8, 3.8, 3.8, 3.8, 6.7, 8.2, 12.0, 12.0, 12.0, 12.0, 17.6, 17.6, 21.0, 21.0];
    const cn = [8.0, 8.0, 8.4, 8.3, 7.2, 10.1, 14.4, 18.3, 18.2, 16.5, 16.5, 20.7, 20.7, 21.8, 21.8, 21.1];
    const st = (a) => { const p = []; a.forEach((v, k) => { if (k) p.push([k, a[k - 1]]); p.push([k, v]); }); return p; };
    const fr = frame({ x: [0, 15], y: [0, 25], xt: [0, 8, 12, 15], xf: v => ({ 0: 'Oca 2018', 8: 'Eyl 2018', 12: 'Haz 2019', 15: 'Ara 2019' })[v], yt: [0, 5, 10, 15, 20, 25], yf: v => v + '%', yl: 'ortalama tarife', h: 280 });
    return { t: 'Şekil 1-5 · ABD–Çin ticaret savaşı (yaklaşık)', n: 'ABD\'nin Çin mallarına ortalama tarifesi %3.1\'den %21\'e, Çin\'in ABD mallarına tarifesi %8\'den %21.8\'e çıktı. Tarifeler yalnızca Çin\'e ve yüksek düzeyde uygulandı; bu, önceki ABD başkanlarından farklıydı.',
      svg: SVG(fr.W, fr.H, fr.s + fr.line(st(us), 'l1') + fr.line(st(cn), 'l2') + LEG(70, 26, [['l1', 'ABD\'nin Çin mallarına tarifesi'], ['l2', 'Çin\'in ABD mallarına tarifesi']])) };
  })();
  F.iphone = (() => {
    const W = 520, H = 190, x0 = 20, sc = 0.72;
    let s = T(x0, 22, 'Çin\'den ABD\'ye ihracat değeri: 227 dolar', { c: 'hd' }) + RC(x0, 32, 8 * sc, 30, 'b2', 0) + RC(x0 + 8 * sc, 32, 219 * sc, 30, 'b0', 0);
    s += T(x0 + 227 * sc + 10, 45, 'kırmızı ince şerit: Çin katma değeri 8', { c: 'tb' }) + T(x0 + 227 * sc + 10, 62, 'açık mavi: ithal parçalar 219', { c: 'lg' });
    s += T(x0, 104, 'ABD\'de satış fiyatı: 650 dolar', { c: 'hd' }) + RC(x0, 114, 650 * sc, 30, 'bx', 0) + RC(x0, 114, 227 * sc, 30, 'b0', 0);
    s += T(x0, 176, 'İstatistikte 227 doların tamamı Çin ihracatı sayılır.', { c: 'lg' });
    return { t: 'iPhone 5 (2013): brüt ihracat ve katma değer', n: 'ABD–Çin ikili açığı brüt değerlerle ölçülür; Çin\'de yaratılan değer çok daha küçüktür. Küresel değer zincirlerinde ara mallar sınırları birkaç kez geçer.', svg: SVG(W, H, s) };
  })();
  F.fdi = (() => {
    const W = 520, H = 200;
    let s = T(130, 22, 'Yatay FDI', { a: 'middle', c: 'tp' }) + T(390, 22, 'Dikey FDI', { a: 'middle', c: 'tp' });
    s += BOX(40, 40, 180, 46, ['sanayi ülkesindeki firma', '(örneğin Almanya)'], 'bxp') + AR(130, 88, 130, 120, 'ar1') + BOX(40, 122, 180, 46, ['sanayi ülkesindeki şirket', '(örneğin ABD)']);
    s += BOX(300, 40, 180, 46, ['sanayi ülkesindeki firma', '(örneğin ABD)'], 'bxp') + AR(390, 88, 390, 120, 'ar1') + BOX(300, 122, 180, 46, ['gelişmekte olan ülkedeki', 'fabrika (düşük ücret)']);
    s += T(260, 192, 'Dünya FDI\'sinin çoğu yatay: sanayi ülkeleri arasında.', { a: 'middle', c: 'lg' });
    return { t: 'Yatay ve dikey doğrudan yabancı yatırım', n: 'FDI: bir ülkedeki firmanın başka ülkedeki bir firmanın bir kısmına ya da tamamına sahip olması (ABD istatistiğinde %10 ve üstü). Dikey FDI\'nin ana nedeni düşük ücretler.', svg: SVG(W, H, s) };
  })();

  /* ======================= Bölüm 2: Ricardo ======================= */
  F.ppfh = (() => {
    const A = E({ xm: 120, ym: 75, xl: 'Buğday, Q_W (buşel)', yl: 'Kumaş, Q_C (yarda)', xt: [[50, '50'], [100, '100']], yt: [[25, '25'], [50, '50']] });
    let s = A.s + A.P([[0, 50], [100, 0]], 'l1') + T(A.X(62), A.Y(28), 'Home PPF', { c: 'tp' });
    s += L(A.X(20), A.Y(40), A.X(30), A.Y(40), 'gd') + L(A.X(30), A.Y(40), A.X(30), A.Y(35), 'gd') + T(A.X(25), A.Y(40) - 8, '+10 buğday', { a: 'middle', c: 'lg' }) + T(A.X(30) + 6, A.Y(37.5) + 4, '−5 kumaş', { c: 'lg' });
    s += T(A.X(40), A.Y(66), 'eğim = −MPL_C / MPL_W = −2/4 = −1/2', { c: 'hd' });
    return { t: 'Şekil 2-1 · Home\'un üretim imkânları eğrisi', n: '25 işçi, MPL_W = 4, MPL_C = 2: hepsi buğdayda 100 buşel, hepsi kumaşta 50 yarda. Doğru çizgi: verimlilik sabit, fırsat maliyeti sabit (1 buğday = 1/2 kumaş).', svg: SVG(A.W, A.H, s) };
  })();
  F.ppff = (() => {
    const A = E({ xm: 120, ym: 120, xl: 'Buğday, Q*_W', yl: 'Kumaş, Q*_C', xt: [[50, '50'], [100, '100']], yt: [[50, '50'], [100, '100']] });
    const s = A.s + A.P([[0, 100], [100, 0]], 'l2') + T(A.X(66), A.Y(42), 'Foreign PPF', { c: 'tb' }) + A.P(ic(50, 50, 1, 22, 110), 'l5 thin') + A.D(50, 50, 'A*') + T(A.X(54), A.Y(104), 'eğim = −MPL*_C / MPL*_W = −1', { c: 'hd' });
    return { t: 'Şekil 2-3 ve 2-4 · Foreign\'ın PPF\'si ve otarşi dengesi', n: '100 işçi, işçi başına 1 buğday ya da 1 kumaş: 100 buğday ya da 100 kumaş. Otarşi noktası A* = (50, 50). Home iki malda da mutlak üstün, ama Foreign\'ın kumaştaki fırsat maliyeti daha düşük (1 < 2).', svg: SVG(A.W, A.H, s) };
  })();
  F.autarky = (() => {
    const A = E({ xm: 120, ym: 75, xl: 'Buğday, Q_W', yl: 'Kumaş, Q_C', xt: [[50, '50'], [100, '100']], yt: [[25, '25'], [50, '50']] });
    let s = A.s + A.P([[0, 50], [100, 0]], 'l1') + A.P(clipY(ic(50, 25, 0.5, 12, 118), 0, 72), 'l5 thin') + A.P(clipY(ic(55, 40, 0.5, 26, 118), 0, 72), 'l3 thin');
    s += A.D(50, 25, 'A', 8, -10) + A.D(25, 50, 'B') + A.D(55, 40, 'C') + A.D(85, 7.5, 'D', 6, -10);
    s += T(A.X(112), A.Y(4), 'U₁', { c: 'lg' }) + T(A.X(110), A.Y(19), 'U₂', { c: 'tg' });
    return { t: 'Şekil 2-2 · Ticaret yokken Home dengesi', n: 'A ve B aynı kayıtsızlık eğrisi U₁ üzerinde. PPF üzerinde en yüksek fayda A\'da (25 kumaş, 50 buğday): otarşi dengesi. D de PPF üzerinde ama daha düşük fayda. C daha yüksek fayda verir ama PPF\'nin dışında: ticaretsiz ulaşılamaz.', svg: SVG(A.W, A.H, s) };
  })();
  F.tradeh = (() => {
    const A = E({ xm: 120, ym: 75, xl: 'Buğday, Q_W', yl: 'Kumaş, Q_C', xt: [[40, '40'], [50, '50'], [100, '100']], yt: [[25, '25'], [40, '40'], [50, '50'], [66.67, '66.7']] });
    let s = A.s + A.P([[0, 50], [100, 0]], 'l1') + A.P([[0, 200 / 3], [100, 0]], 'l2');
    s += A.P(clipY(ic(50, 25, 0.5, 14, 118), 0, 72), 'l5 thin') + A.P(clipY(ic(40, 40, 2 / 3, 18, 118), 0, 72), 'l3 thin');
    s += L(A.X(100), A.Y(0), A.X(40), A.Y(0) - 0, 'gd') + L(A.X(40), A.Y(0), A.X(40), A.Y(40), 'gd');
    s += T(A.X(70), A.Y(0) - 8, 'ihracat 60 buğday', { a: 'middle', c: 'lg' }) + T(A.X(40) - 6, A.Y(18), 'ithalat 40 kumaş', { a: 'end', c: 'lg' });
    s += A.D(50, 25, 'A', 8, 16) + A.D(100, 0, 'B', -4, -12) + A.D(40, 40, 'C', 9, -10);
    s += LEG(290, 20, [['l2', 'dünya fiyatı, eğim −2/3'], ['l1', 'Home PPF, eğim −1/2']]) + T(A.X(112), A.Y(5), 'U₁', { c: 'lg' }) + T(A.X(104), A.Y(22), 'U₂', { c: 'tg' });
    return { t: 'Şekil 2-5 · Home\'da ticaret dengesi', n: 'Dünya fiyatı P_W/P_C = 2/3 (otarşideki 1/2\'den yüksek): Home buğdayda tam uzmanlaşır (B: 100 buğday). Her buğday 2/3 kumaş eder: 60 buğday ihraç, 40 kumaş ithal, tüketim C = (40, 40). C daha yüksek kayıtsızlık eğrisinde (U₂ > U₁): ticaretten kazanç. Kesikli çizgiler ticaret üçgeni.', svg: SVG(A.W, A.H, s) };
  })();
  F.tradef = (() => {
    const A = E({ xm: 160, ym: 120, xl: 'Buğday, Q*_W', yl: 'Kumaş, Q*_C', xt: [[60, '60'], [100, '100'], [150, '150']], yt: [[60, '60'], [100, '100']] });
    let s = A.s + A.P([[0, 100], [100, 0]], 'l2 thin') + A.P([[0, 100], [150, 0]], 'l1');
    s += A.P(clipY(ic(50, 50, 1, 22, 150), 0, 115), 'l5 thin') + A.P(clipY(ic(60, 60, 2 / 3, 28, 155), 0, 115), 'l3 thin');
    s += L(A.X(0), A.Y(100), A.X(0), A.Y(60), 'gd') + L(A.X(0), A.Y(60), A.X(60), A.Y(60), 'gd');
    s += A.D(50, 50, 'A*', -30, 18) + A.D(0, 100, 'B*', 9, -6) + A.D(60, 60, 'C*', 9, -10);
    s += LEG(300, 20, [['l1', 'dünya fiyatı, eğim −2/3'], ['l2 thin', 'Foreign PPF, eğim −1']]);
    return { t: 'Şekil 2-6 · Foreign\'da ticaret dengesi', n: 'Foreign kumaşta uzmanlaşır (B*: 100 kumaş). 40 kumaş ihraç edip 60 buğday ithal eder; tüketim C* = (60, 60): otarşiye (50, 50) göre iki maldan da 10 fazla. Fiyat doğrusu buğday eksenini 150\'de keser (100 kumaş × 3/2).', svg: SVG(A.W, A.H, s) };
  })();
  F.wheatmkt = (() => {
    const A = E({ xm: 110, ym: 1.35, xl: 'Buğday ihracatı / ithalatı', yl: 'P_W / P_C', xt: [[50, '50'], [60, '60'], [100, '100']], yt: [[0.5, '1/2'], [2 / 3, '2/3'], [1, '1']] });
    const sup = [[0, 0.5], [50, 0.5]].concat(smp(q => [q, 0.5 + (1 / 6) * Math.pow((q - 50) / 10, 1.3)], 50, 95, 30));
    const dem = [[0, 1], [50, 1]].concat(smp(q => [q, 1 - (1 / 3) * Math.pow((q - 50) / 10, 0.9)], 50, 95, 30)).filter(p => p[1] > 0.3);
    let s = A.s + A.P(sup.filter(p => p[1] <= 1.3), 'l1') + A.P(dem, 'l2') + A.G(60, 2 / 3) + A.D(60, 2 / 3, 'C′', 9, -8);
    s += T(A.X(75), A.Y(1.22), 'Home ihracat arzı', { c: 'tp' }) + T(A.X(62), A.Y(1.05), 'Foreign ithalat talebi', { c: 'tb' });
    return { t: 'Şekil 2-10, 2-11, 2-12 · Dünya buğday piyasası', n: 'Home 1/2 fiyatında 0–50 arası her miktarı ihraç etmeye razı (düz kısım: iki sektör arasında kayıtsız); fiyat 1/2\'nin üstünde 50\'den fazla ihraç eder. Foreign 1 fiyatında 0–50 ithal eder, 1\'in altında daha fazla. Denge C′: fiyat 2/3, ticaret 60 buşel.', svg: SVG(A.W, A.H, s) };
  })();
  F.prodwage = (() => {
    const rows = [['ABD', 72, 35], ['Japonya', 57, 35], ['İsveç', 54, 49], ['Fransa', 50, 42], ['İtalya', 34, 36], ['G. Kore', 34, 20], ['Tayvan', 30, 10]];
    const W = 520, H = 250, base = 200, sc = 2.2; let s = L(40, base, 510, base, 'ax');
    rows.forEach((r, k) => { const x = 50 + k * 66; s += RC(x, base - r[1] * sc, 24, r[1] * sc, 'b1', 0) + RC(x + 26, base - r[2] * sc, 24, r[2] * sc, 'b3', 0) + T(x + 25, base + 17, r[0], { a: 'middle', c: 'lg' }); });
    s += RC(300, 14, 14, 12, 'b1', 2) + T(320, 24, 'verimlilik (saat başı katma değer)', { c: 'lg' }) + RC(300, 32, 14, 12, 'b3', 2) + T(320, 42, 'imalatta saatlik ücret', { c: 'lg' });
    return { t: 'Şekil 2-7 · Emek verimliliği ve ücretler, 2012 (yaklaşık, dolar/saat)', n: 'Verimliliği yüksek ülkeler daha yüksek ücret öder: Ricardo modelindeki "ücret düzeyini mutlak üstünlük belirler" sonucu. Düşük verimli ülkeler düşük ücret sayesinde ihracat yapabilir.', svg: SVG(W, H, s) };
  })();

  /* ======================= Bölüm 3: özgül faktörler ======================= */
  F.prodfn = (() => {
    const W = 520, H = 250;
    const a = { l: 40, r: 250, t: 30, b: 210 }, b = { l: 300, r: 505, t: 30, b: 210 };
    let s = AR(a.l, a.b, a.l, a.t - 12, 'ax', 8) + AR(a.l, a.b, a.r, a.b, 'ax', 8) + AR(b.l, b.b, b.l, b.t - 12, 'ax', 8) + AR(b.l, b.b, b.r, b.b, 'ax', 8);
    s += PL(smp(t => [a.l + t * 190, a.b - 160 * Math.sqrt(t)], 0, 1, 40), 'l1') + PL(smp(t => [b.l + 8 + t * 185, b.t + 12 + 150 * (1 - Math.exp(-2.4 * t)) / (1 - Math.exp(-2.4))], 0, 1, 40), 'l2');
    s += T(a.l + 6, a.t - 14, 'Q_M', { c: 'lb' }) + T(a.r, a.b + 22, 'L_M', { a: 'end', c: 'lb' }) + T(b.l + 6, b.t - 14, 'MPL_M', { c: 'lb' }) + T(b.r, b.b + 22, 'L_M', { a: 'end', c: 'lb' });
    s += T(145, 238, '(a) imalat çıktısı', { a: 'middle', c: 'lg' }) + T(402, 238, '(b) emeğin marjinal ürünü', { a: 'middle', c: 'lg' });
    return { t: 'Şekil 3-1 · Azalan verim', n: 'Sermaye sabitken işçi ekledikçe çıktı artar ama giderek daha az artar (a). Bu yüzden emeğin marjinal ürünü düşer (b). Tarımda toprak sabit: aynı mantık.', svg: SVG(W, H, s) };
  })();
  F.sfppf = (() => {
    const A = E({ xm: 120, ym: 120, xl: 'İmalat, Q_M', yl: 'Tarım, Q_A' });
    const pa = ppfAt(100, 100, 1), pb = ppfAt(100, 100, 1.9);
    const tl = (p, sl, d1, d2) => [[p[0] - d1, p[1] + sl * d1], [p[0] + d2, p[1] - sl * d2]];
    const C = [pb[0] - 30, pb[1] + 1.9 * 30];
    let s = A.s + A.P(ppfE(100, 100), 'l1') + A.P(tl(pa, 1, 45, 45), 'l5 thin') + A.P(tl(pb, 1.9, 34, 14), 'l2');
    s += A.P(clipY(ic(pa[0], pa[1], 1, 30, 118), 0, 118), 'l5 thin dsh') + A.P(clipY(ic(C[0], C[1], 1.9, 36, 118), 0, 118), 'l3 thin');
    s += A.D(pa[0], pa[1], 'A', -22, -8) + A.D(pb[0], pb[1], 'B', 9, 4) + A.D(C[0], C[1], 'C', -24, -6);
    s += L(A.X(C[0]), A.Y(C[1]), A.X(C[0]), A.Y(pb[1]), 'gd') + L(A.X(C[0]), A.Y(pb[1]), A.X(pb[0]), A.Y(pb[1]), 'gd');
    s += LEG(70, 262, [['l2', 'dünya fiyatı (P_M/P_A)^W'], ['l5 thin', 'otarşi fiyatı'], ['l3 thin', 'U₂']]);
    return { t: 'Şekil 3-2 ve 3-3 · Özgül faktörler modelinde PPF ve ticaret', n: 'Azalan verim PPF\'yi eğri yapar: imalat büyüdükçe dikleşir (fırsat maliyeti artar). Otarşi A\'da. Dünyada imalatın nispi fiyatı daha yüksek: üretim B\'ye kayar (daha çok imalat), tüketim C\'de, daha yüksek U₂. İmalat ihraç, tarım ithal edilir.', svg: SVG(A.W, A.H, s) };
  })();
  // emek piyasası (imalat soldan, tarım sağdan)
  function labor(o) {
    o = o || {}; const W = 520, H = 320, l = 56, r = 470, t = 30, b = 270, len = r - l;
    const Lb = o.Lb || 100, xs = (v) => l + v / (o.Lmax || 100) * len, ys = (v) => b - v / 100 * (b - t);
    const R = xs(Lb);
    let s = AR(l, b, l, t - 12, 'ax', 8) + L(l, b, R, b, 'ax') + L(R, b, R, t - 4, 'ax') + T(l - 6, b + 18, '0_M', { a: 'end', c: 'tk' }) + T(R + 6, b + 18, o.newO ? '0′_A' : '0_A', { c: 'tk' }) + T(l + 8, t - 14, 'Ücret', { c: 'lb' });
    if (o.newO) s += L(xs(100), b, xs(100), b + 6, 'ax') + T(xs(100), b + 18, '0_A', { a: 'middle', c: 'tk' }) + AR(xs(100), b + 26, R, b + 26, 'ar1', 7) + T((xs(100) + R) / 2, b + 40, 'ΔL', { a: 'middle', c: 'tp' });
    const mpm = (k) => (v) => [xs(v), ys(k - 0.75 * v)], mpa = (k, off) => (v) => [xs(v), ys(k - 0.75 * ((off || Lb) - v))];
    const cross = (k1, k2, off) => (k1 - k2 + 0.75 * off) / 1.5;   // k1 - .75 v = k2 - .75(off - v)
    return { s, xs, ys, mpm, mpa, cross, l, b, R, W, H, Lb };
  }
  F.labmkt = (() => {
    const g = labor(); const v = g.cross(85, 85, 100), w = 85 - 0.75 * v;
    let s = g.s + PL(smp(g.mpm(85), 0, 100, 2), 'l1') + PL(smp(g.mpa(85), 0, 100, 2), 'l2');
    s += L(g.xs(v), g.ys(w), g.xs(v), g.b, 'gd') + L(g.l, g.ys(w), g.xs(v), g.ys(w), 'gd') + CI(g.xs(v), g.ys(w), 5, 'pt') + T(g.xs(v) + 8, g.ys(w) - 8, 'A', { c: 'hd' }) + T(g.l - 6, g.ys(w) + 4, 'W', { a: 'end', c: 'hd' });
    s += AR(g.xs(v), g.b - 18, g.l + 4, g.b - 18, 'ar1', 7) + T((g.l + g.xs(v)) / 2, g.b - 24, 'imalat emeği', { a: 'middle', c: 'tp' }) + AR(g.xs(v), g.b - 18, g.R - 4, g.b - 18, 'ar2', 7) + T((g.R + g.xs(v)) / 2, g.b - 24, 'tarım emeği', { a: 'middle', c: 'tb' });
    s += T(g.xs(5), g.ys(86), 'P_M · MPL_M', { c: 'tp' }) + T(g.xs(95), g.ys(86), 'P_A · MPL_A', { a: 'end', c: 'tb' });
    return { t: 'Şekil 3-4 · Ücretin belirlenmesi', n: 'Yatay eksen toplam emek: imalat emeği soldan (0_M), tarım emeği sağdan (0_A) ölçülür. Her sektör W = P × MPL olana kadar işçi alır. Emek serbest dolaştığı için iki ücret eşitlenir: A noktası ücreti ve emeğin dağılımını belirler.', svg: SVG(g.W, g.H, s) };
  })();
  function shiftM(up) {
    const g = labor(), k0 = 85, k1 = up ? 105 : 65;
    const v0 = g.cross(k0, 85, 100), w0 = k0 - 0.75 * v0, v1 = g.cross(k1, 85, 100), w1 = k1 - 0.75 * v1;
    let s = g.s + PL(smp(g.mpm(k0), 0, 100, 2), 'l1 thin dsh') + PL(smp(g.mpm(k1), 0, 100, 50).filter(p => p[1] >= 26 && p[1] <= g.b), 'l1') + PL(smp(g.mpa(85), 0, 100, 2), 'l2');
    s += L(g.xs(v0), g.ys(w0), g.xs(v0), g.b, 'gd') + L(g.xs(v1), g.ys(w1), g.xs(v1), g.b, 'gd') + L(g.l, g.ys(w0), g.xs(v0), g.ys(w0), 'gd') + L(g.l, g.ys(w1), g.xs(v1), g.ys(w1), 'gd');
    s += CI(g.xs(v0), g.ys(w0), 5, 'pt') + CI(g.xs(v1), g.ys(w1), 5, 'pt') + T(g.xs(v0) + 8, g.ys(w0) + (up ? 16 : -8), 'A', { c: 'hd' }) + T(g.xs(v1) + 8, g.ys(w1) - 8, 'B', { c: 'hd' });
    s += T(g.l - 6, g.ys(w0) + 4, 'W', { a: 'end', c: 'hd' }) + T(g.l - 6, g.ys(w1) + 4, 'W′', { a: 'end', c: 'hd' });
    s += AR(g.xs(12), g.ys(k0 - 9) , g.xs(12), g.ys(k1 - 9) + (up ? 4 : -4), up ? 'ar1' : 'ar2', 8) + T(g.xs(14), g.ys((k0 + k1) / 2 - 9), up ? 'ΔP_M · MPL_M' : 'P_M düştü', { c: up ? 'tp' : 'tb' });
    s += T(g.xs(95), g.ys(86), 'P_A · MPL_A', { a: 'end', c: 'tb' });
    return s;
  }
  F.pmrise = { t: 'Şekil 3-5 · İmalat fiyatı artar', n: 'P_M · MPL_M eğrisi yukarı kayar; denge A\'dan B\'ye. İşçiler tarımdan imalata geçer, ücret W\'den W′\'ye yükselir ama eğrinin kaydığı miktardan az: ΔW/W < ΔP_M/P_M. Ücret imalat malı cinsinden düşer, tarım malı cinsinden artar: işçinin durumu belirsiz.', svg: SVG(520, 320, shiftM(true)) };
  F.pmfall = { t: 'Şekil 3-9 · İmalat fiyatı düşer ("Çin şoku")', n: 'P_M · MPL_M aşağı kayar: imalat emeği azalır, tarım emeği artar, ücret W′\'ye düşer. Modelde işçiler hemen tarımda iş bulur; gerçekte Çin şokunda ihracat sektörlerinde yeterli iş açılması on yıldan uzun sürdü.', svg: SVG(520, 320, shiftM(false)) };
  F.sfrank = { t: 'İmalat fiyatı %10 artınca (kitaptaki sayılarla)', n: 'Toprak rantı −%5 < 0 < ücret +%5 < imalat fiyatı +%10 < sermaye rantı +%17.5. Sermaye iki mal cinsinden de kazanır, toprak iki mal cinsinden de kaybeder, işçinin durumu belirsiz.',
    svg: numline([[-5, 'R_T', 'pt', 'toprak rantı'], [5, 'W', 'pt', 'ücret'], [10, 'P_M', 'pt', 'imalat fiyatı'], [17.5, 'R_K', 'pt', 'sermaye rantı']], { lo: -8, hi: 20, h: 130 }) };

  /* ======================= Bölüm 4: Heckscher–Ohlin ======================= */
  F.intensity = (() => {
    const A = E({ xm: 10, ym: 10, xl: 'Sermaye başına emek, L/K', yl: 'Ücret / rant, W/R' });
    const c1 = smp(x => [x, 6 / x], 0.7, 7, 40).filter(p => p[1] <= 9.5), c2 = smp(x => [x, 14 / x], 1.5, 9.6, 40).filter(p => p[1] <= 9.5);
    let s = A.s + A.P(c1, 'l1') + A.P(c2, 'l2') + LEG(300, 26, [['l1', 'L_C / K_C: bilgisayar'], ['l2', 'L_S / K_S: ayakkabı']]);
    s += L(A.X(0), A.Y(3), A.X(9.6), A.Y(3), 'gd') + A.D(2, 3, '', 0, 0) + A.D(14 / 3, 3, '', 0, 0) + T(A.X(0) + 4, A.Y(3) - 6, 'aynı W/R', { c: 'lg' });
    return { t: 'Şekil 4-1 · Faktör yoğunluğu', n: 'Aynı ücret/rant oranında ayakkabı, sermaye başına daha çok emek kullanır: L_S/K_S > L_C/K_C. Ayakkabı emek yoğun, bilgisayar sermaye yoğun. Eğriler aşağı eğimli: emek pahalandıkça firmalar sermaye başına daha az emek kullanır.', svg: SVG(A.W, A.H, s) };
  })();
  F.hoautarky = (() => {
    const W = 520, H = 280, P1 = { ox: 40, oy: 235, sx: 2.0, sy: 1.6 }, P2 = { ox: 300, oy: 235, sx: 1.1, sy: 2.0 };
    const pan = (o, a, b, slope, lab, cls, d) => {
      const X = (v) => o.ox + v * o.sx, Y = (v) => o.oy - v * o.sy, pt = ppfAt(a, b, slope);
      let s = AR(o.ox, o.oy, o.ox, o.oy - 205, 'ax', 7) + AR(o.ox, o.oy, o.ox + 200, o.oy, 'ax', 7);
      s += PL(ppfE(a, b).map(p => [X(p[0]), Y(p[1])]), cls) + PL([[pt[0] - d, pt[1] + slope * d], [pt[0] + d, pt[1] - slope * d]].map(p => [X(p[0]), Y(p[1])]), 'l5 thin');
      s += PL(clipY(ic(pt[0], pt[1], slope, pt[0] * 0.45, pt[0] * 1.8), 0, 190 / o.sy).map(p => [X(p[0]), Y(p[1])]), 'l3 thin') + CI(X(pt[0]), Y(pt[1]), 5, 'pt') + T(X(pt[0]) + 8, Y(pt[1]) - 8, lab, { c: 'hd' });
      return s;
    };
    let s = pan(P1, 85, 60, 0.45, 'A', 'l1', 40) + pan(P2, 55, 95, 2.0, 'A*', 'l2', 12);
    s += T(40, 260, 'bilgisayar →', { c: 'lb' }) + T(300, 260, 'bilgisayar →', { c: 'lb' }) + T(46, 20, 'ayakkabı', { c: 'lb' }) + T(306, 20, 'ayakkabı', { c: 'lb' });
    s += T(150, 278, '(a) Home: sermaye bol', { a: 'middle', c: 'tp' }) + T(400, 278, '(b) Foreign: emek bol', { a: 'middle', c: 'tb' });
    return { t: 'Şekil 4-2 · HO modelinde otarşi dengeleri', n: 'Home sermaye bol ve bilgisayar sermaye yoğun: Home PPF\'si bilgisayara doğru yayvan, teğet doğrusu yatık → bilgisayarın otarşideki nispi fiyatı (P_C/P_S)^A düşük. Foreign emek bol: PPF ayakkabıya doğru, teğet dik → bilgisayar orada pahalı. Geçen yılın 5. sorusu bu şekildi.', svg: SVG(W, H + 6, s) };
  })();
  F.hotrade = (() => {
    const A = E({ xm: 120, ym: 90, xl: 'Bilgisayar, Q_C', yl: 'Ayakkabı, Q_S' });
    const a = 100, b = 70, pa = ppfAt(a, b, 0.45), pb = ppfAt(a, b, 1.0), C = [pb[0] - 40, pb[1] + 40];
    let s = A.s + A.P(ppfE(a, b), 'l1') + A.P([[pa[0] - 50, pa[1] + 0.45 * 50], [pa[0] + 40, pa[1] - 0.45 * 40]], 'l5 thin') + A.P([[pb[0] - 50, pb[1] + 50], [pb[0] + 20, pb[1] - 20]], 'l2');
    s += A.P(clipY(ic(C[0], C[1], 1, 22, 118), 0, 88), 'l3 thin');
    s += L(A.X(C[0]), A.Y(C[1]), A.X(C[0]), A.Y(pb[1]), 'gd') + L(A.X(C[0]), A.Y(pb[1]), A.X(pb[0]), A.Y(pb[1]), 'gd');
    s += T(A.X((C[0] + pb[0]) / 2), A.Y(pb[1]) + 18, 'bilgisayar ihracatı', { a: 'middle', c: 'lg' }) + T(A.X(C[0]) - 6, A.Y((C[1] + pb[1]) / 2), 'ayakkabı ithalatı', { a: 'end', c: 'lg' });
    s += A.D(pa[0], pa[1], 'A', -22, -6) + A.D(pb[0], pb[1], 'B', 9, 4) + A.D(C[0], C[1], 'C', -20, -6) + T(A.X(pb[0] + 18), A.Y(pb[1] - 26), '(P_C/P_S)^W', { c: 'tb' });
    return { t: 'Şekil 4-3 · Home\'da serbest ticaret dengesi', n: 'Dünya fiyatında bilgisayarın nispi fiyatı Home\'daki otarşi fiyatından yüksek: üretim A\'dan B\'ye kayar (daha çok bilgisayar). Tüketim C\'de. Ticaret üçgeninin tabanı bilgisayar ihracatı, yüksekliği ayakkabı ithalatı. Heckscher–Ohlin teoremi: sermaye bol Home, sermaye yoğun malı ihraç eder.', svg: SVG(A.W, A.H, s) };
  })();
  F.endow = (() => {
    const W = 520, H = 250, base = 200, sc = 7;
    const grp = [['ABD', [['sermaye', 11.8], ['ekilebilir toprak', 13.6]], 16.0], ['Çin', [['sermaye', 20.5], ['Ar-Ge bilim insanı', 19.7]], 16.2]];
    let s = L(30, base, 510, base, 'ax');
    grp.forEach((g, k) => {
      const x0 = 40 + k * 225;
      g[1].forEach((b, j) => { const x = x0 + j * 90, h = b[1] * sc, ab = b[1] > g[2]; s += RC(x, base - h, 60, h, ab ? 'b3' : 'b2', 0) + T(x + 30, base - h - 6, '%' + b[1], { a: 'middle', c: 'hd' }) + T(x + 30, base + 16, b[0], { a: 'middle', c: 'lg' }); });
      s += L(x0 - 8, base - g[2] * sc, x0 + 160, base - g[2] * sc, 'l4 dsh') + T(x0 + 75, base + 38, g[0] + ' · GSYH payı %' + g[2].toFixed(1) + ' (kesikli)', { a: 'middle', c: 'hd' });
    });
    return { t: 'Şekil 4-6 · Faktör payı ve GSYH payı, 2017', n: 'Faktör payı GSYH payından büyükse ülke o faktörde bol (yeşil), küçükse kıt (kırmızı). ABD ekilebilir toprakta kıt (%13.6 < %16.0) ama tarım ihraç ediyor: şaşırtıcı. Çin Ar-Ge bilim insanında bol (%19.7 > %16.2) ama basit mallar ihraç ediyor. Verimlilikle düzeltilmiş (etkin) paylar bu çelişkileri azaltır.', svg: SVG(W, H + 18, s) };
  })();
  F.efflabor = { t: 'Şekil 4-9 · ABD\'nin payları, 1947', n: 'Nüfusa bakınca ABD emekte çok kıt (%8 < %37). Ücretlerle ölçülen etkin emekte ise bol (%43 > %37). ABD verimli (nitelikli) emekte bol olduğu için emek yoğun mal ihraç etmesi şaşırtıcı değil: Leontief paradoksunun açıklaması.',
    svg: hbars([['nüfus (emek)', 8, 'b2'], ['etkin emek', 43, 'b3'], ['GSYH', 37, 'b4']], { unit: '%', lw: 130, rh: 34, max: 50 }) };
  function wr(shift) {
    const A = E({ xm: 10, ym: 6, xl: 'Sermaye başına emek, L/K', yl: 'W/R', m: { l: 62 } }), top = 5.8;
    const c1 = smp(x => [x, 6 / x], 1.04, 7, 40).filter(p => p[1] <= top), c2 = smp(x => [x, 16 / x], 2.8, 9.6, 40).filter(p => p[1] <= top);
    const rd1 = smp(x => [x, 10 / x], 1.73, 9.6, 40).filter(p => p[1] <= top), rd2 = smp(x => [x, 7.5 / x], 1.3, 9.6, 40).filter(p => p[1] <= top), Lk = 4;
    let s = A.s + A.P(c1, 'l1 thin') + A.P(c2, 'l2 thin') + A.P(rd1, shift ? 'l5 dsh' : 'l5') + L(A.X(Lk), A.Y(0), A.X(Lk), A.Y(5.9), 'l4');
    s += LEG(330, 22, [['l1 thin', 'L_C/K_C: bilgisayar'], ['l2 thin', 'L_S/K_S: ayakkabı'], [shift ? 'l5 dsh' : 'l5', shift ? 'RD₁ (eski talep)' : 'RD: ekonomi geneli'], ['l4', 'L/K: sabit arz']].concat(shift ? [['l5', 'RD₂ (yeni talep)']] : []));
    s += A.D(Lk, 10 / Lk, 'A', 9, -8) + L(A.X(0), A.Y(10 / Lk), A.X(Lk), A.Y(10 / Lk), 'gd') + T(A.X(0) - 6, A.Y(10 / Lk) + 4, '(W/R)₁', { a: 'end', c: 'tk' });
    if (shift) {
      const w2 = 7.5 / Lk;
      s += A.P(rd2, 'l5') + A.D(Lk, w2, 'B', 9, 16) + L(A.X(0), A.Y(w2), A.X(16 / w2), A.Y(w2), 'gd') + T(A.X(0) - 6, A.Y(w2) + 4, '(W/R)₂', { a: 'end', c: 'tk' });
      s += CI(A.X(6 / w2), A.Y(w2), 4, 'pt') + CI(A.X(16 / w2), A.Y(w2), 4, 'pt') + CI(A.X(6 / (10 / Lk)), A.Y(10 / Lk), 4, 'pt') + CI(A.X(16 / (10 / Lk)), A.Y(10 / Lk), 4, 'pt');
    }
    return { W: A.W, H: A.H, s };
  }
  F.wrdet = (() => { const A = wr(false); return { t: 'Şekil 4-11 · Ücret/rant oranının belirlenmesi', n: 'Ekonomi geneli göreli emek talebi RD, iki sektör eğrisinin ortalamasıdır ve aralarında kalır. Göreli arz L/K dikey: toplam emek ve sermaye sabit. Kesişim A, W/R oranını belirler.', svg: SVG(A.W, A.H, A.s) }; })();
  F.wrshift = (() => { const A = wr(true); return { t: 'Şekil 4-13 · Bilgisayarın nispi fiyatı artınca', n: 'Üretim bilgisayara (sermaye yoğun) kayar; ekonomi geneli emek talebi RD₁\'den RD₂\'ye, bilgisayar eğrisine doğru kayar. W/R düşer. Emek görece ucuzladığı için İKİ sektör de sermaye başına daha çok emek kullanır (noktalar sağa kayar). Toplam L/K değişmez çünkü üretim bileşimi değişti.', svg: SVG(A.W, A.H, A.s) }; })();
  F.magnify = { t: 'Büyütme etkisi: bilgisayar fiyatı %10 artınca', n: 'Kitaptaki örnek (emek payı bilgisayarda %50, ayakkabıda %60): ücret −%40 < 0 < bilgisayar fiyatı +%10 < rant +%60. Mal fiyatı değişimi faktör getirilerinde büyüyerek görülür. İşçi iki mal cinsinden de kaybeder, sermaye iki mal cinsinden de kazanır.',
    svg: numline([[-40, 'W', 'pt', 'ücret'], [10, 'P_C', 'pt', 'bilgisayar fiyatı'], [60, 'R', 'pt', 'sermaye rantı']], { lo: -50, hi: 70, h: 130 }) };

  /* ======================= Bölüm 5: göç ve FDI ======================= */
  F.migsr = (() => {
    const g = labor({ Lmax: 118, Lb: 118, newO: true });
    const k = 85, v0 = (k - k + 0.75 * 100) / 1.5, w0 = k - 0.75 * v0, v1 = (0.75 * 118) / 1.5, w1 = k - 0.75 * v1;
    const mm = (v) => [g.xs(v), g.ys(k - 0.75 * v)], ma0 = (v) => [g.xs(v), g.ys(k - 0.75 * (100 - v))], ma1 = (v) => [g.xs(v), g.ys(k - 0.75 * (118 - v))];
    let s = g.s + PL(smp(mm, 0, 112, 2), 'l1') + PL(smp(ma0, 0, 100, 2), 'l2 thin dsh') + PL(smp(ma1, 18, 118, 2), 'l2');
    s += CI(g.xs(v0), g.ys(w0), 5, 'pt') + T(g.xs(v0) - 4, g.ys(w0) - 10, 'A', { a: 'end', c: 'hd' }) + CI(g.xs(v1), g.ys(w1), 5, 'pt') + T(g.xs(v1) + 8, g.ys(w1) + 16, 'B', { c: 'hd' });
    s += L(g.l, g.ys(w0), g.xs(v0), g.ys(w0), 'gd') + L(g.l, g.ys(w1), g.xs(v1), g.ys(w1), 'gd') + T(g.l - 6, g.ys(w0) + 4, 'W', { a: 'end', c: 'hd' }) + T(g.l - 6, g.ys(w1) + 4, 'W′', { a: 'end', c: 'hd' });
    s += T(g.xs(4), g.ys(86), 'P_M · MPL_M', { c: 'tp' }) + T(g.xs(116), g.ys(86), 'P_A · MPL_A', { a: 'end', c: 'tb' });
    return { t: 'Şekil 5-2 · Kısa dönemde göç', n: 'Emek ΔL kadar artar: tarımın orijini 0_A\'dan 0′_A\'ya, tarım eğrisi de ΔL kadar sağa kayar. Denge A\'dan B\'ye: ücret W′\'ye düşer, iki sektörde de istihdam artar. Sermaye ve toprak başına daha çok işçi: iki rant da artar.', svg: SVG(g.W, g.H + 20, s) };
  })();
  F.migppf = (() => {
    const A = E({ xm: 130, ym: 130, xl: 'İmalat, Q_M', yl: 'Tarım, Q_A' });
    const p0 = ppfAt(90, 90, 1), p1 = ppfAt(110, 110, 1);
    let s = A.s + A.P(ppfE(90, 90), 'l5') + A.P(ppfE(110, 110), 'l1') + A.P([[p1[0] - 30, p1[1] + 30], [p1[0] + 30, p1[1] - 30]], 'l2 thin') + A.P([[p0[0] - 30, p0[1] + 30], [p0[0] + 30, p0[1] - 30]], 'l2 thin dsh');
    s += A.D(p0[0], p0[1], 'A', -22, 4) + A.D(p1[0], p1[1], 'B', 9, -6) + AR(A.X(p0[0] + 3), A.Y(p0[1] + 3), A.X(p1[0] - 3), A.Y(p1[1] - 3), 'ar1', 8);
    s += T(A.X(70), A.Y(122), 'göçle PPF dışa kayar', { c: 'tp' }) + T(A.X(64), A.Y(20), 'eski PPF', { c: 'lg' });
    return { t: 'Şekil 5-4 · Kısa dönemde göç ve çıktılar', n: 'Fiyatlar sabit (aynı eğimde teğet). Sermaye ve toprak sektörlerine bağlı olduğu için ek emek iki sektöre bölünür: A\'dan B\'ye İKİ sektörün çıktısı da artar.', svg: SVG(A.W, A.H, s) };
  })();
  function boxd(o) {
    const W = 520, H = 330, x0 = 90, y0 = 290, w = 300, h = 240, dL = o.dL || 0, dK = o.dK || 0;
    const X0 = x0 - dL * 3, Ytop = y0 - h - dK * 3;   // yeni sol (ayakkabı) orijini ve üst
    let s = RC(x0, y0 - h, w, h, 'bx', 0);
    const kS = 0.3, kC = 1.5;   // ışın eğimleri (K/L): ayakkabı düşük, bilgisayar yüksek
    const S0 = [x0, y0], Cn = [x0 + w, y0 - h];
    const solve = (S, C) => { // S'den (dx, -kS dx), C'den (−dx, +kC dx)
      // S + a*(1, -kS) = C + b*(-1, kC)  → S.x + a = C.x - b; S.y - kS a = C.y + kC b
      const b = (S[1] - C[1] - kS * (C[0] - S[0])) / (kC - kS); const a = C[0] - b - S[0]; return [S[0] + a, S[1] - kS * a];
    };
    const Apt = solve(S0, Cn);
    s += L(S0[0], S0[1], Apt[0], Apt[1], 'l2') + L(Cn[0], Cn[1], Apt[0], Apt[1], 'l1') + CI(Apt[0], Apt[1], 5, 'pt') + T(Apt[0] + 8, Apt[1] + 4, 'A', { c: 'hd' });
    s += T(x0 - 6, y0 + 18, '0_S', { a: 'end', c: 'tk' }) + T(x0 + w + 6, y0 - h - 6, '0_C', { c: 'tk' });
    s += T(x0 + w / 2, y0 + 34, 'emek (L̄)', { a: 'middle', c: 'lb' }) + T(x0 - 26, y0 - h / 2, 'sermaye (K̄)', { a: 'middle', c: 'lb', r: -90 });
    if (dL || dK) {
      const S1 = [X0, y0], C1 = [x0 + w, Ytop];
      s += RC(Math.min(X0, x0), Ytop, w + (x0 - X0), y0 - Ytop, 'gd', 0);
      const Bp = solve(dL ? S1 : S0, dK ? C1 : Cn);
      s += L((dL ? S1 : S0)[0], y0, Bp[0], Bp[1], 'l2') + L(Cn[0], (dK ? C1 : Cn)[1], Bp[0], Bp[1], 'l1') + CI(Bp[0], Bp[1], 5, 'pt') + T(Bp[0] - 10, Bp[1] - 8, 'B', { a: 'end', c: 'hd' });
      if (dL) s += T(X0 - 6, y0 + 18, '0′_S', { a: 'end', c: 'tk' }) + AR(x0, y0 + 26, X0 + 2, y0 + 26, 'ar1', 7) + T((x0 + X0) / 2, y0 + 44, 'ΔL göç', { a: 'middle', c: 'tp' });
      if (dK) s += T(x0 + w + 6, Ytop - 6, '0′_C', { c: 'tk' }) + AR(x0 + w + 14, y0 - h, x0 + w + 14, Ytop + 2, 'ar1', 7) + T(x0 + w + 20, (y0 - h + Ytop) / 2 + 4, 'ΔK', { c: 'tp' });
    }
    s += T(x0 + 10, y0 - h + 20, 'kırmızı ışın: ayakkabı (emek yoğun)', { c: 'tb' }) + T(x0 + 10, y0 - h + 38, 'mavi ışın: bilgisayar (sermaye yoğun)', { c: 'tp' });
    return SVG(W, H + 30, s);
  }
  F.box = { t: 'Şekil 5-9 · Kutu diyagramı', n: 'Kutunun genişliği toplam emek, yüksekliği toplam sermaye. Ayakkabı sol alttan (0_S), bilgisayar sağ üstten (0_C) ölçülür. A noktası emeğin ve sermayenin iki sektöre dağılımı; ışınların eğimi her sektörün K/L oranı (bilgisayar daha dik: sermaye yoğun).', svg: boxd({}) };
  F.boxmig = { t: 'Şekil 5-10 · Uzun dönemde göç: Rybczynski', n: 'Göçle kutu ΔL kadar genişler (0_S → 0′_S). Mal fiyatları sabitse W/R ve iki sektörün K/L oranları değişmez: ışınlar aynı eğimde kalır, denge B\'ye gider. Yeni emeğin hepsi ayakkabıya gider, ayrıca bilgisayardan ayakkabıya emek ve sermaye geçer: ayakkabı büyür, bilgisayar küçülür. Faktör fiyatları değişmez.', svg: boxd({ dL: 18 }) };
  F.boxfdi = { t: 'Şekil 5-15 · Uzun dönemde FDI', n: 'Sermaye artınca kutu yukarı uzar (0_C → 0′_C). K/L oranları sabit kalır: yeni sermaye ve ayakkabıdan çekilen emek ve sermaye bilgisayara gider. Bilgisayar (sermaye yoğun) büyür, ayakkabı küçülür; ücret ve rant değişmez.', svg: boxd({ dK: 10 }) };
  F.rybppf = (() => {
    const A = E({ xm: 120, ym: 140, xl: 'Bilgisayar, Q_C', yl: 'Ayakkabı, Q_S' });
    const p0 = ppfAt(90, 90, 1), p1 = ppfAt(92, 125, 1);
    let s = A.s + A.P(ppfE(90, 90), 'l5') + A.P(ppfE(92, 125), 'l1') + A.P([[p0[0] - 30, p0[1] + 30], [p0[0] + 30, p0[1] - 30]], 'l2 thin dsh') + A.P([[p1[0] - 30, p1[1] + 30], [p1[0] + 30, p1[1] - 30]], 'l2 thin');
    s += A.D(p0[0], p0[1], 'A', 9, 10) + A.D(p1[0], p1[1], 'B', 9, -6) + A.G(p0[0], p0[1]) + A.G(p1[0], p1[1]);
    s += T(A.X(30), A.Y(134), 'göç: PPF ayakkabıya doğru kayar', { c: 'tp' });
    return { t: 'Şekil 5-11 · Rybczynski teoremi', n: 'Emek artınca PPF dışa kayar ama emek yoğun ayakkabıya doğru. Fiyatlar sabit (A ve B\'de teğetler aynı eğimde): ayakkabı üretimi artar, bilgisayar üretimi AZALIR. Kısa dönemden farkı: orada iki çıktı da artıyordu.', svg: SVG(A.W, A.H, s) };
  })();
  F.fdisr = { t: 'Şekil 5-13 · Kısa dönemde FDI', n: 'İmalata sermaye girer: işçi başına makine artar, P_M · MPL_M yukarı kayar. Ücret W′\'ye yükselir, işçiler tarımdan imalata geçer: imalat büyür, tarım küçülür. Toprak başına işçi azalır, toprak rantı düşer; sermaye rantı da düşer (Şekil 5-14).', svg: SVG(520, 320, shiftM(true).replace('ΔP_M · MPL_M', 'sermaye girişi')) };
  F.worldlab = (() => {
    const W = 520, H = 320, l = 50, r = 470, t = 30, b = 270, xs = (v) => l + v / 100 * (r - l), ys = (v) => b - v / 100 * (b - t);
    const LH = 40, M = 12, wp = 50, aH = wp + LH + M, aF = wp + (100 - LH - M);
    const wH = aH - LH, wF = aF - (100 - LH);
    let s = AR(l, b, l, t - 12, 'ax', 8) + L(l, b, r, b, 'ax') + AR(r, b, r, t - 12, 'ax', 8) + T(l + 8, t - 14, 'Home ücreti', { c: 'lb' }) + T(r - 8, t - 14, 'Foreign ücreti', { a: 'end', c: 'lb' }) + T(l - 6, b + 18, '0', { a: 'end', c: 'tk' }) + T(r + 6, b + 18, '0*', { c: 'tk' });
    s += PG([[xs(LH), ys(wH)], [xs(LH + M), ys(wp)], [xs(LH), ys(wp)]], 'shg') + PG([[xs(LH), ys(wF)], [xs(LH + M), ys(wp)], [xs(LH), ys(wp)]], 'b0');
    s += PL(smp(v => [xs(v), ys(aH - v)], 0, 95, 2), 'l1') + PL(smp(v => [xs(v), ys(aF - (100 - v))], 8, 100, 2), 'l2');
    s += L(xs(LH), ys(0), xs(LH), ys(wH + 6), 'gd') + L(xs(LH + M), ys(0), xs(LH + M), ys(wp), 'gd');
    s += CI(xs(LH), ys(wH), 5, 'pt') + T(xs(LH) - 8, ys(wH) - 6, 'A', { a: 'end', c: 'hd' }) + CI(xs(LH), ys(wF), 5, 'pt') + T(xs(LH) - 8, ys(wF) + 14, 'A*', { a: 'end', c: 'hd' }) + CI(xs(LH + M), ys(wp), 5, 'pt') + T(xs(LH + M) + 8, ys(wp) - 6, 'B', { c: 'hd' }) + T(xs(LH) - 6, ys(wp) + 4, 'C', { a: 'end', c: 'hd' });
    s += T(xs(LH), b + 18, 'L', { a: 'middle', c: 'tk' }) + T(xs(LH + M), b + 18, 'L′', { a: 'middle', c: 'tk' }) + T(xs(14), ys(aH - 14) - 8, 'Home MPL', { c: 'tp' }) + T(xs(96), ys(aF - 4) - 8, 'Foreign MPL', { a: 'end', c: 'tb' });
    return { t: 'Şekil 5-16 · Dünya emek piyasası ve göçün kazancı', n: 'Home\'da 0L, Foreign\'da 0*L işçi. Home ücreti (A) Foreign\'dan (A*) yüksek: işçiler Home\'a geçer, ücretler B\'de eşitlenir. ABC üçgeni (yeşil) Home\'un kazancı, A*BC üçgeni Foreign\'ın kazancı (göçmen gelirleri dahil). Emek düşük marjinal üründen yüksek marjinal ürüne gider: dünya kazanır.', svg: SVG(W, H, s) };
  })();
  F.newworld = (() => {
    const fr = frame({ x: [1870, 1910], y: [1, 3.2], xt: [1870, 1880, 1890, 1900, 1910], yt: [1, 1.5, 2, 2.5, 3], yf: v => v + '×', yl: 'ücret oranı', h: 250, m: { l: 66, r: 18 } });
    return { t: 'Şekil 5-3 · Yeni Dünya ve Avrupa ücretleri (şematik)', n: 'Avrupa\'dan Amerika ve Avustralya\'ya kitlesel göç ücret farkını kapattı: 1870\'te Yeni Dünya ücretleri neredeyse 3 kat, 1910\'da yaklaşık 2 kat. Kısa dönem modelinin öngördüğü gibi göç, varış ülkesinde ücret artışını yavaşlattı.',
      svg: SVG(fr.W, fr.H, fr.s + fr.line([[1870, 2.9], [1880, 2.6], [1890, 2.4], [1900, 2.2], [1910, 2.0]], 'l1')) };
  })();

  /* ======================= WTO ve bölgeselcilik ======================= */
  F.gatt = (() => {
    const ev = [['1947', 'GATT: 23 hükümet imzaladı (1948\'den geçici uygulama)'], ['1964–67', 'Kennedy Turu: tarife indirimi, anti-damping kodu'], ['1973–79', 'Tokyo Turu: tarife dışı engeller'], ['1986–94', 'Uruguay Turu: kapsam genişledi, WTO\'yu kurdu'], ['1995', 'WTO çalışmaya başladı (1 Ocak)'], ['2001', 'Doha Turu başladı, kapsamlı sonuç yok'], ['2017', 'Ticaretin kolaylaştırılması anlaşması yürürlükte'], ['2019', 'Temyiz Organı üyesiz kaldı (Aralık)']];
    const W = 520, H = 20 + ev.length * 28; let s = L(84, 12, 84, H - 10, 'ax');
    ev.forEach((v, k) => { const y = 24 + k * 28; s += CI(84, y - 5, 5, k === 4 ? 'ptp' : 'pt') + T(72, y, v[0], { a: 'end', c: 'hd' }) + T(98, y, v[1], { c: 'lg' }); });
    return { t: 'GATT\'tan WTO\'ya', n: 'Uluslararası Ticaret Örgütü yürürlüğe giremedi; GATT 1948\'den itibaren geçici olarak uygulandı. Sekiz GATT turu kapsamı genişletti; Uruguay Turu WTO\'yu kurdu (Marakeş 1994, 1 Ocak 1995). 2026\'da 166 üye, dünya ticaretinin %98\'i.', svg: SVG(W, H, s) };
  })();
  F.wtostruct = (() => {
    const W = 520, H = 250;
    let s = BOX(160, 14, 200, 46, ['Bakanlar Konferansı', 'en üst organ, 2 yılda bir'], 'bxp') + AR(260, 62, 260, 84, 'ar');
    s += BOX(110, 86, 300, 56, ['Genel Konsey', 'aynı zamanda Uyuşmazlık Çözüm Organı', 've Ticaret Politikası İnceleme Organı'], 'bxp');
    s += AR(180, 144, 90, 176, 'ar') + AR(260, 144, 260, 176, 'ar') + AR(340, 144, 430, 176, 'ar');
    s += BOX(20, 178, 140, 40, ['Mal Konseyi']) + BOX(190, 178, 140, 40, ['Hizmet Konseyi']) + BOX(360, 178, 140, 40, ['TRIPS Konseyi']);
    s += BOX(400, 14, 110, 46, ['Sekretarya', 'teknik destek'], 'bx') + T(260, 242, 'Kararları üyeler alır, genellikle uzlaşmayla (consensus).', { a: 'middle', c: 'lg' });
    return { t: 'WTO\'nun yapısı', n: 'Üye odaklı bir örgüt: üyeler kural müzakere eder, uygulamayı izler, uyuşmazlıkları çözer. Sekretarya karar almaz; araştırma ve teknik destek verir.', svg: SVG(W, H, s) };
  })();
  F.dsu = (() => {
    const W = 520, H = 210, st = [['İstişare', '60 gün'], ['Panel', 'inceleme'], ['Temyiz', 'hukuk'], ['Kabul', 'otomatik'], ['Uyum', 'makul süre']];
    let s = '';
    st.forEach((v, k) => { const x = 8 + k * 103; s += BOX(x, 30, 94, 50, v, k === 3 ? 'bxp' : 'bx'); if (k < 4) s += AR(x + 95, 55, x + 102, 55, 'ar', 7); });
    s += AR(463, 82, 463, 116, 'ar2') + BOX(330, 118, 182, 50, ['uymazsa: tazminat ya da', 'izinli misilleme'], 'bxr');
    s += T(10, 142, 'GATT\'ta kaybeden taraf raporu engelleyebiliyordu.', { c: 'lg' }) + T(10, 162, 'WTO\'da rapor, herkes reddetmedikçe kabul edilir.', { c: 'lg' }) + T(10, 196, 'Misilleme geriye dönük tazminat değil, uyuma zorlama aracıdır.', { c: 'lg' });
    return { t: 'WTO uyuşmazlık çözümü (DSU)', n: '2019 Aralık\'tan beri Temyiz Organı üye eksikliğinden çalışmıyor (ABD atamaları engelliyor); boşluğa temyiz edilen panel raporu kabul edilemiyor. Bazı üyeler MPIA (DSU Madde 25) düzenlemesini kullanıyor.', svg: SVG(W, H, s) };
  })();
  F.ladder = (() => {
    const W = 520, H = 316, st = [['Kısmi tercih', 'seçilmiş mallarda indirim'], ['Serbest ticaret alanı', 'iç ticaret serbest, dış tarife ayrı'], ['Gümrük birliği', '+ ortak dış tarife'], ['Ortak pazar', '+ emek ve sermaye serbest'], ['Ekonomik birlik', '+ politika uyumu'], ['Parasal birlik', '+ ortak para politikası'], ['Siyasi birlik', '+ ortak yasama ve yürütme']];
    let s = '';
    st.forEach((v, k) => { const x = 8 + k * 32, y = 270 - k * 44; s += RC(x, y, 268, 40, k === 1 || k === 2 ? 'bxp' : 'bx', 6) + T(x + 10, y + 17, v[0], { c: 'hd' }) + T(x + 10, y + 34, v[1], { c: 'lg' }); });
    return { t: 'Ekonomik entegrasyon basamakları', n: 'Her basamak bir öncekine bir yükümlülük ekler. Bunlar analitik kategoriler: gerçek anlaşmalar özellikleri karıştırır; parasal birlik her ara basamaktan geçmek zorunda değildir.', svg: SVG(W, H, s) };
  })();
  F.ftacu = (() => {
    const W = 520, H = 250;
    let s = T(130, 20, 'Serbest ticaret alanı', { a: 'middle', c: 'tp' }) + T(390, 20, 'Gümrük birliği', { a: 'middle', c: 'tp' });
    s += BOX(20, 40, 100, 44, ['Üye A', 'dış tarife %5']) + BOX(140, 40, 100, 44, ['Üye B', 'dış tarife %20']) + AR2x(120, 62, 140, 62);
    s += BOX(70, 170, 120, 44, ['dışarıdaki ülke'], 'bxr') + AR(110, 168, 70, 86, 'ar2') + T(10, 240, 'ucuz kapıdan gir, B\'ye vergisiz geç?', { c: 'tb' });
    s += T(150, 124, 'menşe kuralı', { c: 'hd' }) + T(150, 140, 'bunu engeller', { c: 'lg' });
    s += RC(285, 34, 220, 80, 'bxp', 10) + BOX(295, 40, 95, 44, ['Üye A']) + BOX(400, 40, 95, 44, ['Üye B']) + T(395, 104, 'ortak dış tarife %12', { a: 'middle', c: 'hd' });
    s += BOX(335, 170, 120, 44, ['dışarıdaki ülke'], 'bxr') + AR(395, 168, 395, 116, 'ar2') + T(395, 240, 'her kapıda aynı vergi', { a: 'middle', c: 'lg' });
    return { t: 'Serbest ticaret alanı ve gümrük birliği', n: 'STA\'da her üye dış tarifesini kendi belirler; mal en düşük tarifeli üyeden girip diğerine vergisiz geçebilir (trade deflection). Menşe kuralları bunu sınırlar. Gümrük birliğinde ortak dış tarife bu sorunu azaltır. Örnekler: STA – EFTA, USMCA; gümrük birliği – AB, SACU, AB–Türkiye.', svg: SVG(W, H, s) };
  })();
  function AR2x(x1, y1, x2, y2) { return AR((x1 + x2) / 2, y1, x1 + 2, y1, 'ar', 6) + AR((x1 + x2) / 2, y2, x2 - 2, y2, 'ar', 6); }
  F.creadiv = (() => {
    const W = 520, H = 250, base = 200, sc = 1.15;
    const rows = [['Yurt içi', 140, 140, 0, 0], ['Ortak', 132, 110, 1, 0], ['Dışarıdaki', 120, 120, 0, 1]];
    let s = L(30, base, 510, base, 'ax') + T(150, 20, 'Anlaşmadan önce', { a: 'middle', c: 'hd' }) + T(390, 20, 'Anlaşmadan sonra', { a: 'middle', c: 'hd' });
    rows.forEach((r, k) => {
      const x1 = 50 + k * 70, x2 = 290 + k * 70, chosen0 = k === 2, chosen1 = k === 1;
      s += RC(x1, base - r[1] * sc, 50, r[1] * sc, chosen0 ? 'b1' : 'b0', 0) + T(x1 + 25, base - r[1] * sc - 6, String(r[1]), { a: 'middle', c: 'hd' }) + T(x1 + 25, base + 16, r[0], { a: 'middle', c: 'lg' });
      s += RC(x2, base - r[2] * sc, 50, r[2] * sc, chosen1 ? 'b1' : 'b0', 0) + T(x2 + 25, base - r[2] * sc - 6, String(r[2]), { a: 'middle', c: 'hd' }) + T(x2 + 25, base + 16, r[0], { a: 'middle', c: 'lg' });
    });
    s += T(260, 238, 'Koyu çubuk: alımın yapıldığı yer. Tüketici +10, tarife geliri −20, refah −10.', { a: 'middle', c: 'lg' });
    return { t: 'Ticaret saptırma: ders notundaki örnek', n: 'Maliyetler yurt içi 140, ortak 110, dışarıdaki ülke 100; iki dış tedarikçiye %20 MFN tarifesi. Önce en ucuz dışarıdaki ülke (120, devlete 20 tarife). Anlaşma ortağın tarifesini kaldırınca alım ortağa (110) kayar: tüketici 10 kazanır, devlet 20 kaybeder. Ülke refahı 10 düşer: daha pahalı üreticiye geçildi.', svg: SVG(W, H, s) };
  })();

  /* ======================= 2. VİZE KONULARI: Bölüm 6–9 ======================= */
  const AREA = (A, pts, c) => PG(pts.map(p => [A.X(p[0]), A.Y(p[1])]), c);
  const HL = (A, y, x2, lab) => L(A.X(0), A.Y(y), A.X(x2), A.Y(y), 'gd') + (lab ? T(A.X(0) - 8, A.Y(y) + 4.5, lab, { a: 'end', c: 'tk' }) : '');
  const VL = (A, x, y2, lab) => L(A.X(x), A.Y(0), A.X(x), A.Y(y2), 'gd') + (lab ? T(A.X(x), A.Y(0) + 18, lab, { a: 'middle', c: 'tk' }) : '');
  const LAB = (A, x, y, s, c, a) => T(A.X(x), A.Y(y), s, { c: c || 'hd', a: a || 'start' });
  // doğrusal eğri P = a − bQ, yalnızca 0 ≤ P ≤ ym ve 0 ≤ Q ≤ xm aralığında
  const lin = (A, a, b, xm, ym, c) => { const q0 = Math.max(0, (a - ym) / b), q1 = Math.min(xm, a / b); return A.P([[q0, a - b * q0], [q1, a - b * q1]], c); };

  /* ---------- Bölüm 6 ---------- */
  F.monop = (() => {
    const A = E({ xm: 10, ym: 10, xl: 'Miktar, Q', yl: 'Fiyat, P', xt: [[4, 'Q_M']], yt: [[6, 'P_M'], [2, 'MC']] });
    let s = A.s + lin(A, 10, 1, 10, 10, 'l1') + lin(A, 10, 2, 10, 10, 'l4 dsh') + A.P([[0, 2], [9.8, 2]], 'l3');
    s += HL(A, 6, 4) + VL(A, 4, 6) + A.D(4, 6, 'A') + A.D(4, 2, '', 0, 0);
    s += LAB(A, 9.2, 1.4, 'D', 'tp') + LAB(A, 5.1, 0.6, 'MR', 'tb') + LAB(A, 9.2, 2.5, 'MC', 'tg');
    return { t: 'Şekil 6-1 · Tekel dengesi', n: 'Tekelci kârı en çoklayan miktarı, marjinal gelirin (MR: bir birim daha satmanın getirdiği ek gelir) marjinal maliyete (MC) eşit olduğu Q_M\'de seçer. Oradan talep eğrisine çıkıp fiyatı (P_M) okur: denge A noktası. Doğrusal talepte MR, talebin iki katı eğimle iner.', svg: SVG(A.W, A.H, s) };
  })();
  F.duopoly = (() => {
    const A = E({ xm: 10, ym: 10, xl: 'Miktar, Q', yl: 'Fiyat, P', xt: [[2, 'Q2'], [4, 'Q1'], [4.5, 'Q4'], [6, 'Q3']], yt: [[6, 'P1'], [4, 'P2']] });
    let s = A.s + lin(A, 10, 1, 10, 10, 'l1') + lin(A, 10, 2, 10, 10, 'l5') + lin(A, 7.6, 0.8, 9.5, 10, 'l2');
    s += HL(A, 6, 4) + HL(A, 4, 6) + VL(A, 2, 6) + VL(A, 4, 6) + VL(A, 4.5, 4) + VL(A, 6, 4);
    s += A.D(4, 6, 'A') + A.D(2, 6, 'B', -16, -8) + A.D(6, 4, 'C (aynı mal)', 8, -6) + A.D(4.5, 4, 'C (farklı mal)', -10, 22);
    s += LAB(A, 9.3, 1.3, 'D', 'tp') + LAB(A, 3.7, 3.0, 'D/2', 'lg') + LAB(A, 8.6, 1.4, 'd', 'tb');
    return { t: 'Şekil 6-2 · İki firmalı piyasada talep (düopol)', n: 'İki firma aynı fiyatı koyarsa pazarı yarı yarıya paylaşır: her biri D/2 eğrisiyle karşılaşır (P1\'de sektör Q1, firma Q2 = Q1/2). Ürünler aynıysa fiyatı P2\'ye indiren firma bütün talebi alır (D üzerinde C, Q3). Ürünler farklılaştırılmışsa rakibin müşterilerinin yalnızca bir kısmını kapar: daha yatık d eğrisi, Q4.', svg: SVG(A.W, A.H, s) };
  })();
  F.irs = (() => {
    const A = E({ xm: 110, ym: 30, xl: 'Miktar, Q', yl: 'Maliyet ($)', xt: [[10, '10'], [20, '20'], [30, '30'], [50, '50'], [100, '100']], yt: [[10, '10'], [12, '12'], [15, '15'], [20, '20']] });
    let s = A.s + A.P(smp(q => [q, 10 + 100 / q], 4, 108, 80).filter(p => p[1] <= 30), 'l1') + A.P([[0, 10], [108, 10]], 'l3');
    [[10, 20], [20, 15], [30, 13.33], [40, 12.5], [50, 12], [100, 11]].forEach(p => { s += A.D(p[0], p[1], '', 0, 0); });
    s += LAB(A, 60, 14, 'AC = 10 + 100/Q', 'tp') + LAB(A, 70, 8.4, 'MC = 10', 'tg');
    return { t: 'Şekil 6-3 ve Tablo 6-2 · Ölçeğe göre artan getiri', n: 'Sabit maliyet 100 dolar, marjinal maliyet 10 dolar. Toplam maliyet = 10·Q + 100, ortalama maliyet AC = 10 + 100/Q. Sabit maliyet daha çok birime yayıldıkça AC düşer (Q = 10\'da 20, Q = 100\'de 11) ve 10\'a yaklaşır. MC sabit ve AC\'nin altında. Fiyat AC\'nin üstündeyse firma tekel kârı elde eder.', svg: SVG(A.W, A.H, s) };
  })();
  // tekelci rekabet: AC = 2 + 16/Q, MC = 2; teğetlik noktaları Q = 4 (A) ve Q = 6 (C)
  function mcomp(o) {
    const A = E({ xm: 10, ym: 12, xl: 'Firmanın miktarı, Q', yl: 'Fiyat', xt: o.xt, yt: o.yt });
    const ac = (q) => 2 + 16 / q;
    let s = A.s + A.P(smp(q => [q, ac(q)], 1.45, 9.8, 60), 'l5') + A.P([[0, 2], [9.8, 2]], 'l3');
    s += LAB(A, 9.85, ac(9.8) + 0.5, 'AC', 'lg', 'end') + LAB(A, 9.85, 1.4, 'MC', 'tg', 'end');
    return { A, s };
  }
  F.mcsr = (() => {
    const { A, s: s0 } = mcomp({ xt: [[4.4, 'Q0']], yt: [[9.04, 'P0']] });
    let s = AREA(A, [[0, 9.04], [4.4, 9.04], [4.4, 2 + 16 / 4.4], [0, 2 + 16 / 4.4]], 'shg') + s0;
    s += lin(A, 16.08, 1.6, 10, 12, 'l1') + lin(A, 16.08, 3.2, 10, 12, 'l4 dsh') + HL(A, 9.04, 4.4) + VL(A, 4.4, 9.04) + A.D(4.4, 9.04, '') + A.D(4.4, 2, '', 0, 0);
    s += LAB(A, 1.2, 7.1, 'tekel kârı', 'hd') + LAB(A, 8.2, 1.9, 'd0', 'tp') + LAB(A, 4.5, 1.2, 'mr0', 'tb');
    return { t: 'Şekil 6-4 · Ticaretsiz kısa dönem dengesi', n: 'Kısa dönemde tekelci rekabetteki firma tekel gibi davranır: kendi talebi d0\'ın marjinal geliri mr0 = MC olan Q0\'ı üretir, fiyat P0. Fiyat ortalama maliyetin (AC) üstünde: yeşil alan tekel kârı. Bu kâr yeni firmaları sektöre çeker.', svg: SVG(A.W, A.H, s) };
  })();
  F.mclr = (() => {
    const { A, s: s0 } = mcomp({ xt: [[4, 'Q1']], yt: [[6, 'P_A']] });
    let s = s0 + lin(A, 10, 1, 10, 12, 'l1') + lin(A, 10, 2, 10, 12, 'l4 dsh') + lin(A, 14, 2, 10, 12, 'l2 dsh');
    s += HL(A, 6, 4) + VL(A, 4, 6) + A.D(4, 6, 'A', 10, -10) + A.D(4, 2, '', 0, 0);
    s += LAB(A, 8.4, 2.6, 'd1', 'tp') + LAB(A, 4.6, 0.5, 'mr1', 'tb') + LAB(A, 1.4, 11.5, 'D/N_A', 'tb');
    return { t: 'Şekil 6-5 · Ticaretsiz uzun dönem dengesi', n: 'Kâr yeni firmaları çeker; her firmanın talebi sola kayar ve daha esnek (yatık) olur: d1. Uzun dönemde mr1 = MC olan Q1\'de fiyat AC\'ye eşit (A noktası, ticaretsiz fiyat P_A): kâr sıfır, giriş çıkış durur. D/N_A: bütün firmalar aynı fiyatı koyduğunda bir firmaya düşen pay (kesikli kırmızı, daha dik).', svg: SVG(A.W, A.H, s) };
  })();
  F.mctrsr = (() => {
    const { A, s: s0 } = mcomp({ xt: [[4, 'Q1'], [4.5, ''], [6, 'Q2']], yt: [[6, 'P_A'], [5, 'P2']] });
    let s = s0 + lin(A, 8, 0.5, 10, 12, 'l1') + lin(A, 8, 1, 10, 12, 'l4 dsh') + lin(A, 14, 2, 10, 12, 'l2 dsh');
    s += HL(A, 6, 4) + HL(A, 5, 6) + VL(A, 6, 5) + A.D(4, 6, 'A', 8, -12) + A.D(4.5, 5, 'B', -16, 20) + A.D(6, 5, '', 0, 0);
    s += LAB(A, 9.7, 2.5, 'd2', 'tp', 'end') + LAB(A, 7.3, 1.2, 'mr2', 'tb') + LAB(A, 1.4, 11.5, 'D/N_A', 'tb');
    return { t: 'Şekil 6-6 · Ticaret açılınca kısa dönem', n: 'Ticaretle müşteri ve çeşit sayısı ikiye katlanır; firmanın kendi talebi daha esnek olur: d2. Firma mr2 = MC olan Q2\'yi seçip fiyatı P2\'ye indirir ve kâr bekler (P2 > AC). Ama BÜTÜN firmalar fiyatı P2\'ye indirince geçerli talep D/N_A olur: her firma ancak B noktasındaki miktarı satar. B\'de fiyat AC\'nin altında: herkes zarar eder ve bazı firmalar çıkar.', svg: SVG(A.W, A.H, s) };
  })();
  F.mctrlr = (() => {
    const { A, s: s0 } = mcomp({ xt: [[4, 'Q1'], [6, 'Q3']], yt: [[6, 'P_A'], [4.67, 'P_W']] });
    let s = s0 + lin(A, 7.33, 0.444, 10, 12, 'l1') + lin(A, 7.33, 0.889, 10, 12, 'l4 dsh') + lin(A, 16.67, 2, 10, 12, 'l2 dsh') + lin(A, 14, 2, 10, 12, 'l5 dsh');
    s += HL(A, 6, 4) + HL(A, 4.67, 6) + VL(A, 6, 4.67) + A.D(4, 6, 'A', -18, -8) + A.D(6, 4.67, 'C', 6, -12);
    s += LAB(A, 9.7, 2.4, 'd3', 'tp', 'end') + LAB(A, 1.1, 5.6, 'mr3', 'tb') + LAB(A, 2.6, 11.5, 'D/N_T', 'tb') + LAB(A, 0.4, 10.7, 'D/N_A', 'lg');
    return { t: 'Şekil 6-7 · Ticaretle uzun dönem dengesi', n: 'Zarar eden firmalar çıkınca kalanların talebi büyür (D/N_T, D/N_A\'nın sağında) ve daha esnek kalır (d3; iki ülkede toplam çeşit 2N_T > N_A). Yeni denge C: mr3 = MC ve fiyat P_W = AC, kâr yine sıfır. A\'ya göre fiyat daha düşük, her firmanın satışı daha yüksek: ölçek ekonomisiyle verimlilik arttı.', svg: SVG(A.W, A.H, s) };
  })();
  F.mcnum = (() => {
    const W = 520, H = 200; let s = '';
    [['Ticaretsiz', 'ülke başına 10 firma', '10 çeşit', 'bx'], ['Ticaret açılır', 'pazar ve firmalar ×2', 'talep daha esnek', 'bxp'], ['Uzun dönem', 'ülke başına 8 firma', '2 × 8 = 16 çeşit', 'bxw']].forEach((b, k) => {
      s += BOX(10 + k * 172, 20, 156, 96, [b[0], b[1], b[2]], b[3]);
      if (k < 2) s += AR(166 + k * 172, 68, 182 + k * 172, 68, 'ar', 7);
    });
    s += T(260, 150, 'N_A < 2N_T < 2N_A:  10 < 16 < 20', { a: 'middle', c: 'hd' }) + T(260, 176, 'Ülke başına firma azalır, tüketicinin seçtiği çeşit artar.', { a: 'middle', c: 'lg' });
    return { t: 'Slayttaki sayılarla firma ve çeşit sayısı', n: 'Slaytlardaki örnek: ticaretten önce her ülkede 10 firma. Ticaretle pazar ikiye katlanır; zarar eden firmalar çıkar ve her ülkede 8 firma kalır. Yine de tüketici iki ülkenin firmalarından seçebildiği için 16 çeşit görür. Kazanç iki kaynaktan: daha düşük fiyat ve daha çok çeşit.', svg: SVG(W, H, s) };
  })();
  F.mexico = (() => {
    const W = 520, H = 230; let s = BOX(140, 10, 240, 44, ['NAFTA (1994): tarifeler düşer'], 'bxp');
    s += AR(220, 56, 95, 92, 'ar', 7) + AR(260, 56, 260, 92, 'ar', 7) + AR(300, 56, 425, 92, 'ar', 7);
    s += BOX(10, 94, 165, 74, ['Verimlilik ↑', 'maquiladora\'da', 'daha hızlı'], 'bxw') + BOX(178, 94, 165, 74, ['Reel ücret ↓ %20+', 'imalat ve tarımda', '(peso krizi)'], 'bxr') + BOX(346, 94, 165, 74, ['Mısır üretimi', 'düşmedi; yoksul', 'çiftçiye sübvansiyon'], 'bx');
    s += T(260, 200, 'Kazananlar: maquiladora\'daki yüksek gelirli işçiler (reel kazançları arttı).', { a: 'middle', c: 'lg' }) + T(260, 220, 'Şekil 6-8 verisi burada özetlendi; sayılar slayttaki grafikte.', { a: 'middle', c: 'tk' });
    return { t: 'Şekil 6-8 özeti · NAFTA\'nın Meksika\'ya etkisi', n: 'Panel (a): maquiladora (ABD\'ye ihracat için ithal girdiyle üretim yapan sınır bölgesi fabrikaları) işçilerinin verimliliği Meksika\'nın geri kalanından hızlı arttı. Panel (b): ücret ve aylık gelir maquiladora\'da daha hızlı büyüdü; ama genel olarak reel ücretler, Meksika NAFTA\'ya girdikten hemen sonraki peso krizi yüzünden %20\'den fazla düştü.', svg: SVG(W, H, s) };
  })();
  F.iit = { t: 'Tablo 6-5 · ABD\'de endüstri içi ticaret endeksi (%)', n: 'Endeks = min(ithalat, ihracat) ÷ [½ (ithalat + ihracat)]. %100: aynı miktar alınıp satılıyor; %0: ya yalnız ithalat ya yalnız ihracat. Doğal gaz %82 (6,546 ithalat, 4,551 ihracat); büyük yolcu uçağı %5 (ABD çok ihraç eder: 187,477); erkek şortu %4 (ABD çok ithal eder).',
    svg: hbars([['Natural gas', 82], ['Whiskey', 77], ['Vaccines', 58], ['Telephones', 50], ['Golf clubs', 50], ['Mattresses', 41], ['Apples', 41], ['Golf carts', 41], ['Sunglasses', 39], ['Frozen orange juice', 33], ['Small cars', 28], ['Large passenger aircraft', 5, 'b2'], ["Men's shorts", 4, 'b2']], { lw: 170, rh: 22, max: 100, unit: '%' }) };
  F.gravity = (() => {
    const fr = frame({ x: [-2, 2], y: [0, 6], xt: [-2, -1, 0, 1, 2], yt: [1, 2, 3, 4, 5], xf: v => v === 0 ? '1' : (v > 0 ? '10^' + v : '10^' + v), yf: v => '', xl: 'Çekim terimi (log): GDP1·GDP2 / uzaklık^1.25', yl: 'İhracat (log)', h: 300 });
    const pts = []; let seed = 7; const rnd = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
    for (let k = 0; k < 26; k++) { const x = -1.8 + 3.4 * rnd(); pts.push([x, 1.6 + 0.9 * x + (rnd() - 0.5) * 0.9, 0]); }
    for (let k = 0; k < 16; k++) { const x = -1.5 + 3 * rnd(); pts.push([x, 2.75 + 0.9 * x + (rnd() - 0.5) * 0.8, 1]); }
    let s = fr.s + fr.line([[-2, 1.6 - 1.8], [2, 1.6 + 1.8]], 'l5') + fr.line([[-2, 2.75 - 1.8], [2, 2.75 + 1.8]], 'l1');
    pts.filter(p => p[1] > 0.1 && p[1] < 5.9).forEach(p => { s += CI(fr.X(p[0]), fr.Y(p[1]), 3.6, p[2] ? 'ptp' : 'pt'); });
    s += LEG(60, 30, [['l1', 'Kanada illeri arası (il–il)'], ['l5', 'Kanada ili – ABD eyaleti']]);
    s += T(fr.X(0) + 6, fr.Y(2.75) - 10, '1.3 milyar dolar', { c: 'tp' }) + T(fr.X(0) + 6, fr.Y(1.6) + 22, '93 milyon dolar', { c: 'lg' });
    return { t: 'Şekil 6-9 · Kanada ve ABD için çekim denklemi, 1993 (şematik)', n: 'Her nokta bir il–eyalet ya da il–il çifti. Çekim terimi büyüdükçe (ekonomiler büyük, uzaklık az) ticaret artar: pozitif ilişki. Aynı çekim teriminde (=1) il ile eyalet arası ticaret 93 milyon dolar, iki Kanada ili arası 1.3 milyar dolar: yaklaşık 14 kat. Ülke içi ticaret ülkeler arası ticaretten çok fazla: sınır etkileri. Noktalar şematik; eğimler ve iki değer slayttan.', svg: SVG(fr.W, fr.H, s) };
  })();

  /* ---------- Bölüm 7 ---------- */
  F.valuechain = (() => {
    const W = 520, H = 250; let s = T(10, 22, '(a) Üretim sırasına göre', { c: 'hd' });
    s += AR(20, 50, 500, 50, 'ax', 7); [['Ar-Ge', 60], ['Parça üretimi', 175], ['Montaj', 300], ['Pazarlama ve satış', 430]].forEach(a => { s += CI(a[1], 50, 5, 'pt') + T(a[1], 74, a[0], { a: 'middle', c: 'lg' }); });
    s += T(10, 116, '(b) Gereken yüksek/düşük beceri oranına göre', { c: 'hd' });
    s += AR(20, 150, 500, 150, 'ax', 7) + T(20, 176, 'düşük beceri', { c: 'tk' }) + T(500, 176, 'yüksek beceri', { a: 'end', c: 'tk' });
    [['Montaj', 70], ['Parça üretimi', 175], ['Pazarlama ve satış', 330], ['Ar-Ge', 445]].forEach(a => { s += CI(a[1], 150, 5, 'pt') + T(a[1], 200, a[0], { a: 'middle', c: 'lg' }); });
    s += L(250, 126, 250, 226, 'l2') + T(250, 242, 'A', { a: 'middle', c: 'tb' }) + T(130, 136, '← Yabancı ülkede', { a: 'middle', c: 'tb' }) + T(370, 136, 'Yurt içinde →', { a: 'middle', c: 'tp' });
    return { t: 'Şekil 7-1 · Bir ürünün değer zinciri', n: '(a) Faaliyetler üretim sırasıyla. (b) Aynı faaliyetler yüksek beceri / düşük beceri emek oranına göre: montaj en az, Ar-Ge en çok beceri ister. Yurt içinde becerinin nispi ücreti daha yüksek ve sermaye ile ticaret maliyetleri bütün faaliyetlerde aynı oranda olduğu için bir A çizgisi var: solundaki (beceri az isteyen) faaliyetler yabancı ülkeye kaydırılır, sağındakiler yurt içinde yapılır.', svg: SVG(W, H, s) };
  })();
  F.offshift = (() => {
    const W = 520, H = 186; let s = AR(20, 80, 500, 80, 'ax', 7) + T(20, 106, 'düşük beceri', { c: 'tk' }) + T(500, 106, 'yüksek beceri', { a: 'end', c: 'tk' });
    s += RC(200, 64, 120, 32, 'sh', 0) + T(260, 178, 'A ile B arası: yabancı ülkeye geçen faaliyetler', { a: 'middle', c: 'lg' });
    s += L(200, 40, 200, 120, 'l5 dsh') + T(200, 136, 'A', { a: 'middle', c: 'lg' }) + L(320, 40, 320, 120, 'l2') + T(320, 136, 'B', { a: 'middle', c: 'tb' }) + AR(208, 150, 312, 150, 'ar2', 7);
    s += T(100, 36, 'Yabancı ülke', { a: 'middle', c: 'tb' }) + T(420, 36, 'Yurt içi', { a: 'middle', c: 'tp' });
    return { t: 'Şekil 7-3 · Değer zincirinde offshoring artışı', n: 'Yabancı ülkede sermaye ya da ticaret maliyeti düşünce bölme çizgisi A\'dan B\'ye kayar. A–B arasındaki faaliyetler (eskiden yurt içinde) artık yabancı ülkede yapılır. Bu faaliyetler yabancı ülkenin eskiden yaptıklarından DAHA beceri yoğun, yurt içinde kalanlardan DAHA AZ beceri yoğundur. Bu yüzden iki ülkede de beceriye göreli talep artar.', svg: SVG(W, H, s) };
  })();
  F.reldem = (() => {
    const W = 520, H = 280; let s = '';
    const pan = (ox, lab, st) => {
      const X = (v) => ox + 20 + v * 22, Y = (v) => 230 - v * 20; let t = AR(ox + 20, 230, ox + 20, 20, 'ax', 7) + AR(ox + 20, 230, ox + 245, 230, 'ax', 7);
      t += PL([[X(1), Y(9)], [X(8), Y(2)]], 'l1') + PL([[X(3), Y(9.6)], [X(10), Y(2.6)]], 'l1 dsh') + PL([[X(1.6), Y(1.5)], [X(8.5), Y(9.5)]], 'l3');
      t += CI(X(4.9), Y(5.1), 5, 'pt') + T(X(4.9) - 16, Y(5.1) + 4, st, { a: 'end', c: 'hd' }) + CI(X(6.0), Y(6.6), 5, 'ptp') + T(X(6.0) + 8, Y(6.6) - 8, st === 'A' ? 'B' : 'B*', { c: 'tp' });
      t += T(ox + 26, 30, lab[0], { c: 'lb' }) + T(ox + 245, 262, lab[1], { a: 'end', c: 'lb' }) + T(X(8.1), Y(2) + 16, 'talep', { c: 'tp' }) + T(X(8.5) + 4, Y(9.5) + 4, 'arz', { c: 'tg' });
      return t;
    };
    s += pan(0, ['W_H / W_L', 'H / L (yurt içi)'], 'A') + pan(262, ['W*_H / W*_L', 'H* / L* (yabancı)'], 'A*');
    return { t: 'Şekil 7-2 ve 7-4 · Beceriye göreli talep iki ülkede de artar', n: 'Yatay eksen yüksek beceri / düşük beceri işçi oranı, dikey eksen göreli ücret. Offshoring artınca (A → B kayması) iki ülkede de göreli talep sağa kayar (kesikli): yurt içinde göreli ücret A\'dan B\'ye, yabancı ülkede A*\'dan B*\'a yükselir. Düşük beceri işçilerin göreli ücreti (bunun tersi) iki ülkede de düşer.', svg: SVG(W, H, s) };
  })();
  F.nonprod = (() => {
    const A = E({ xm: 10, ym: 10, xl: 'Üretim dışı / üretim işçisi istihdamı', yl: 'Göreli ücret', xt: [], yt: [] });
    let s = A.s + A.P([[1, 8], [7, 2]], 'l1') + A.P([[3.4, 9], [9.4, 3]], 'l1 dsh') + A.P([[2, 1.5], [8, 9]], 'l3');
    s += A.D(4.44, 4.56, '1979', -40, 4) + A.D(5.96, 6.44, '1990', 10, 6) + LAB(A, 7.1, 1.6, 'talep 1979', 'tp') + LAB(A, 8.6, 3.6, 'talep 1990', 'tp') + LAB(A, 8.1, 9.3, 'göreli arz', 'tg');
    return { t: 'Şekil 7-7 · 1980\'lerde üretim dışı işçilere göreli arz ve talep', n: 'ABD imalatında üretim dışı (beceri yüksek) işçilerin hem göreli ücreti hem göreli istihdamı 1980\'lerde arttı: ikisinin birlikte artması göreli TALEBİN sağa kaydığını gösterir (Şekil 7-5 ücreti, 7-6 istihdamı gösterir). Açıklama adayları: offshoring ve beceri yanlı teknolojik değişme; ikisi birlikte artışın yaklaşık %50\'sini açıklar.', svg: SVG(A.W, A.H, s) };
  })();
  F.polar = (() => {
    const fr = frame({ x: [0, 100], y: [-10, 25], xt: [0, 20, 40, 60, 80, 100], yt: [-10, -5, 0, 5, 10, 15, 20, 25], xl: 'Mesleğin ücret yüzdeliği (en düşük → en yüksek)', yl: 'İstihdam payında değişim', h: 300 });
    const c1 = (x) => -5 - 0.03 * x + 0.0029 * x * x, c2 = (x) => 6 - 0.45 * x + 0.0055 * x * x, c3 = (x) => 12 - 0.42 * x + 0.0032 * x * x;
    let s = fr.s + L(fr.X(0), fr.Y(0), fr.X(100), fr.Y(0), 'ax0');
    s += fr.line(smp(x => [x, c1(x)], 0, 100, 40), 'l2') + fr.line(smp(x => [x, c2(x)], 0, 100, 40), 'l1') + fr.line(smp(x => [x, c3(x)], 0, 100, 40), 'l3');
    s += LEG(70, 30, [['l2', '1979–89'], ['l1', '1989–99'], ['l3', '1999–2007']], 110);
    return { t: 'Şekil 7-9 · Ücret yüzdeliğine göre istihdam payı değişimi (şematik)', n: '326 ABD mesleği en düşük ücretliden en yüksek ücretliye dizildi. 1979–89\'da istihdam payı ücret arttıkça daha çok arttı. 1989–99 ve 1999–2007\'de U biçimi: en düşük ve en yüksek ücretli mesleklerin payı arttı, ortadakilerin payı düştü. Buna iş piyasasında kutuplaşma (job polarization) denir. Eğriler slayttaki grafiğin biçimini izler; değerler yaklaşık.', svg: SVG(fr.W, fr.H, s) };
  })();
  F.routine = (() => {
    const fr = frame({ x: [0, 4], y: [-2, 3], xt: [], yt: [-2, -1, 0, 1, 2, 3], yl: 'Yıllık istihdam artışı (%)', h: 290, m: { b: 64 } });
    const data = [['Rutin olmayan', 'el işi', [1.6, 2.2, 1.0]], ['Rutin', 'el işi', [1.0, 0.2, -0.9]], ['Rutin', 'bilişsel', [1.5, 0.0, -0.8]], ['Rutin olmayan', 'bilişsel', [2.8, 1.6, 1.0]]], cls = ['b2', 'b3', 'b1'];
    let s = fr.s + L(fr.X(0), fr.Y(0), fr.X(4), fr.Y(0), 'ax0');
    data.forEach((d, k) => { d[2].forEach((v, j) => { const x = fr.X(k + 0.2 + j * 0.2), y0 = fr.Y(0), y1 = fr.Y(v); s += RC(x, Math.min(y0, y1), fr.X(0.18) - fr.X(0), Math.abs(y1 - y0), cls[j], 0); }); s += T(fr.X(k + 0.5), fr.H - 40, d[0], { a: 'middle', c: 'lg' }) + T(fr.X(k + 0.5), fr.H - 24, d[1], { a: 'middle', c: 'lg' }); });
    s += LEG(70, 26, [['l2', '1983–2000'], ['l3', '2001–07'], ['l1', '2008–14']], 110);
    return { t: 'Şekil 7-10 · Meslek türüne göre istihdam artışı (yaklaşık)', n: 'Rutin olmayan işler (el işi: temizlik görevlisi, evde bakım; bilişsel: analiz, tıp, teknik meslekler) büyümeyi sürdürdü. Rutin işler (el işi ve bilişsel; çoğu orta ücretli) yavaşladı, 2008–14\'te küçüldü: bunlar bilgisayarla ya da offshoring\'le yerine konabilir. Çubuk boyları slayttaki grafikten yaklaşık okunmuştur.', svg: SVG(fr.W, fr.H, s) };
  })();
  // offshoring PPF'i: x = parçalar, y = Ar-Ge
  function offppf(o) {
    // eşürünler Y = √(x·y) ailesi (kesişmez): y = Y²/x; PPF çeyrek elips a = 8, b = 7
    const A = E({ xm: 12, ym: 10, xl: 'Parçalar, Q_C', yl: 'Ar-Ge, Q_R', xt: [], yt: [], h: 340 });
    const a = 8, b = 7, pA = [a / Math.SQRT2, b / Math.SQRT2], iso = (Y2, c, lab, dy) => A.P(smp(x => [x, Y2 / x], Math.max(Y2 / 9.8, 0.5), 11.8, 60), c) + LAB(A, 11.9, Y2 / 11.8 + (dy == null ? 0.35 : dy), lab, 'tg', 'end');
    let s = A.s + A.P(ppfE(a, b), 'l5') + iso(pA[0] * pA[1], 'l3 thin', 'Y0', -0.6) + A.D(pA[0], pA[1], 'A', -18, -8) + LAB(A, 0.9, 9.6, 'PPF', 'lg');
    (o.lines || []).forEach(ln => {
      const B = ppfAt(a, b, ln.k), xc = (B[1] + ln.k * B[0]) / (2 * ln.k), C = [xc, ln.k * xc];
      s += A.P([[B[0] - 1.6, B[1] + 1.6 * ln.k], [C[0] + 1.4, C[1] - 1.4 * ln.k]], ln.c) + iso(C[0] * C[1], 'l3' + (ln.thin ? ' thin' : ''), ln.y, ln.dy);
      s += A.D(B[0], B[1], ln.bl, -20, -8) + A.D(C[0], C[1], ln.cl, 8, -8);
    });
    return SVG(A.W, A.H, s);
  }
  F.offnt = { t: 'Şekil 7-11 · Firmanın ticaretsiz dengesi', n: 'PPF, firmanın elindeki emek ve sermayeyle yapabileceği parça (Q_C) ve Ar-Ge (Q_R) bileşimleri. Eşürün eğrisi (isoquant): aynı nihai mal miktarını veren bileşimler. Offshoring yoksa firma A\'da üretir ve Y0 kadar nihai mal yapar. A\'daki teğet, parçaların Ar-Ge\'ye göre değerini (P_C/P_R)_A gösterir. Daha yüksek Y1 eşürünü PPF\'in dışında: offshoring olmadan ulaşılamaz.', svg: offppf({}) };
  F.offeq = { t: 'Şekil 7-12 · Offshoring dengesi', n: 'Dünya göreli fiyatında parçalar yurt içinden ucuz (daha yatık fiyat doğrusu). Firma B\'ye kayar: daha çok Ar-Ge, daha az parça üretir. Ar-Ge faaliyetini ihraç edip parçaları ithal eder ve fiyat doğrusu üzerinde C\'ye ulaşır: Y1 > Y0. Y1 − Y0 offshoring\'den kazançtır. Dünya fiyatı yurt içinden farklı olduğu sürece kazanç HER ZAMAN vardır.', svg: offppf({ lines: [{ k: 0.5, c: 'l1', bl: 'B', cl: 'C', y: 'Y1' }] }) };
  F.offtotg = { t: 'Şekil 7-13 · Parçaların fiyatı düşer: dış ticaret hadleri kazancı', n: 'Yabancı ülke ihraç ettiği malda (parçalar) verimliliğini artırınca parçaların göreli fiyatı (P_C/P_R)_W1\'den W2\'ye düşer: fiyat doğrusu daha yatık. Firma daha da çok Ar-Ge yapar (B′) ve C′\'ye ulaşır: Y2 > Y1. Yurt içinin dış ticaret hadleri (ihraç fiyatı / ithal fiyatı = P_R/P_C) iyileşti, kazanç büyüdü.', svg: offppf({ lines: [{ k: 0.5, c: 'l5 dsh', bl: 'B', cl: 'C', y: 'Y1', thin: true }, { k: 0.35, c: 'l1', bl: 'B′', cl: 'C′', y: 'Y2' }] }) };
  F.offtotl = { t: 'Şekil 7-14 · Ar-Ge\'nin fiyatı düşer: dış ticaret hadleri kaybı', n: 'Yabancı ülke YURT İÇİNİN ihraç ettiği hizmette (Ar-Ge) verimliliğini artırırsa Ar-Ge ucuzlar: fiyat doğrusu dikleşir ((P_C/P_R)_W3). Firma Ar-Ge\'yi azaltıp parçayı artırır (B″) ve C″\'ye ulaşır: Y3 < Y1, ama Y3 hâlâ Y0\'dan büyük. Ticaretsiz duruma göre hâlâ kazanç var, ilk offshoring dengesine göre kayıp var (Samuelson\'un uyarısı).', svg: offppf({ lines: [{ k: 0.5, c: 'l5 dsh', bl: 'B', cl: 'C', y: 'Y1', thin: true, dy: 0.75 }, { k: 0.65, c: 'l2', bl: 'B″', cl: 'C″', y: 'Y3' }] }) };
  F.svc = { t: 'Tablo 7-1 · ABD hizmet ticareti, 2018 (milyon $): seçilmiş kalemler', n: 'Mavi çubuk ihracat, kırmızı ithalat. ABD iş hizmetlerinde (yönetim danışmanlığı, Ar-Ge, finans, fikrî mülkiyet kullanımı) net ihracatçı: toplam özel hizmet ihracatı 805,745, ithalatı 544,347. Sigorta hizmetlerinde ise net ithalatçı.',
    svg: (() => { const W = 520, rows = [['Yönetim ve danışmanlık', 86868, 47612], ['Ar-Ge ve test', 42555, 34618], ['Finansal hizmetler', 112015, 21545], ['Sigorta', 17466, 53420], ['Seyahat', 214680, 144463], ['Fikrî mülkiyet kullanımı', 128748, 56117]], H = 24 + rows.length * 40, lw = 190, mx = 220000; let s = '';
      rows.forEach((r, k) => { const y = 14 + k * 40; s += T(lw - 8, y + 18, r[0], { a: 'end', c: 'lg' }) + RC(lw, y + 2, (W - lw - 70) * r[1] / mx, 14, 'b1', 2) + T(lw + (W - lw - 70) * r[1] / mx + 6, y + 13, r[1].toLocaleString('en-US'), { c: 'tk' }) + RC(lw, y + 18, (W - lw - 70) * r[2] / mx, 14, 'b2', 2) + T(lw + (W - lw - 70) * r[2] / mx + 6, y + 29, r[2].toLocaleString('en-US'), { c: 'tk' }); });
      return SVG(W, H, s); })() };

  /* ---------- Bölüm 8 ---------- */
  F.surplus = (() => {
    const W = 520, H = 290; let s = '';
    const pan = (ox, dem) => {
      const X = (v) => ox + 30 + v * 21, Y = (v) => 240 - v * 21; let t = AR(ox + 30, 240, ox + 30, 20, 'ax', 7) + AR(ox + 30, 240, ox + 250, 240, 'ax', 7) + T(ox + 36, 30, 'Fiyat', { c: 'lb' }) + T(ox + 250, 272, 'Miktar', { a: 'end', c: 'lb' });
      if (dem) { t += PG([[X(0), Y(10)], [X(0), Y(5)], [X(5), Y(5)]], 'shg') + PL([[X(0), Y(10)], [X(10), Y(0)]], 'l1') + PL([[X(0), Y(5)], [X(5), Y(5)]], 'gd') + T(X(1.4), Y(6.5), 'CS', { c: 'hd' }) + T(X(9.4), Y(1.2), 'D', { c: 'tp' }) + T(ox + 24, Y(5) + 4, 'P1', { a: 'end', c: 'tk' }) + CI(X(2), Y(8), 4, 'pt') + T(X(2) + 8, Y(8) - 6, 'D2: P2 öder', { c: 'lg' }); }
      else { t += PG([[X(0), Y(1)], [X(0), Y(6)], [X(5), Y(6)]], 'b0') + PL([[X(0), Y(1)], [X(9), Y(10)]], 'l3') + PL([[X(0), Y(6)], [X(5), Y(6)]], 'gd') + T(X(1.2), Y(4.6), 'PS', { c: 'hd' }) + T(X(8.6), Y(9.6), 'S', { c: 'tg' }) + T(ox + 24, Y(6) + 4, 'P1', { a: 'end', c: 'tk' }) + CI(X(2), Y(3), 4, 'pt') + T(X(2) + 8, Y(3) + 16, 'S0: maliyeti P0', { c: 'lg' }); }
      return t;
    };
    s += pan(0, true) + pan(262, false);
    return { t: 'Şekil 8-1 · Tüketici artığı ve üretici artığı', n: '(a) Tüketici artığı (CS): talep eğrisinin altı, fiyatın üstü. D2. birimi alan tüketici P2 ödemeye razıydı ama P1 öder; aradaki fark onun artığı. (b) Üretici artığı (PS): fiyatın altı, arz eğrisinin üstü. S0. birimin marjinal maliyeti P0 ama P1\'e satılır. PS sektördeki sabit faktörlerin getirisidir.', svg: SVG(W, H, s) };
  })();
  // küçük ülke piyasası: D: P = 10 − Q, S: P = 1 + Q (Q ≥ 0); otarşi P_A = 5.5
  function mkt(o) {
    const A = E({ w: 300, h: 320, xm: 10, ym: 10, xl: 'Miktar', yl: 'Fiyat', xt: o.xt || [], yt: o.yt || [], m: { l: 46, r: 16 } });
    let s = A.s;
    (o.areas || []).forEach(ar => { s += AREA(A, ar[0], ar[1]) + (ar[2] ? LAB(A, ar[3][0], ar[3][1], ar[2], 'hd', 'middle') : ''); });
    s += A.P([[0, 10], [9.6, 0.4]], 'l1') + A.P([[0, 1], [8.8, 9.8]], 'l3') + LAB(A, 9.5, 1.3, 'D', 'tp', 'end') + LAB(A, 8.6, 9.6, 'S', 'tg', 'end');
    return { A, s };
  }
  function mpanel(o) {
    const A = E({ w: 220, h: 320, xm: 9, ym: 10, xl: 'İthalat', yl: '', xt: o.xt || [], yt: [], m: { l: 20, r: 18 } });
    let s = A.s + (o.noM ? '' : A.P([[0, 5.5], [9, 1]], 'l1') + LAB(A, 8.8, 1.6, 'M', 'tp', 'end'));
    (o.areas || []).forEach(ar => { s += AREA(A, ar[0], ar[1]) + (ar[2] ? LAB(A, ar[3][0], ar[3][1], ar[2], 'hd', 'middle') : ''); });
    (o.lines || []).forEach(ln => { s += A.P(ln[0], ln[1]) + (ln[2] ? LAB(A, ln[3][0], ln[3][1], ln[2], ln[4] || 'lg', 'end') : ''); });
    (o.pts || []).forEach(p => { s += A.D(p[0], p[1], p[2], p[3], p[4]); });
    return { A, s };
  }
  const two = (a, b) => `<svg viewBox="0 0 520 320" xmlns="http://www.w3.org/2000/svg" focusable="false"><g>${a}</g><g transform="translate(300 0)">${b}</g></svg>`;
  F.gft = (() => {
    const L1 = mkt({ xt: [[2, 'S1'], [4.5, 'Q0'], [7, 'D1']], yt: [[5.5, 'P_A'], [3, 'P_W']], areas: [[[[0, 5.5], [4.5, 5.5], [2, 3], [0, 3]], 'b0', 'b', [1.6, 4.1]], [[[4.5, 5.5], [7, 3], [2, 3]], 'shg', 'd', [4.5, 3.8]]] });
    let a = L1.s + L(L1.A.X(0), L1.A.Y(3), L1.A.X(9.6), L1.A.Y(3), 'l2') + L1.A.D(4.5, 5.5, 'A', 8, -6) + L1.A.D(2, 3, '', 0, 0) + L1.A.D(7, 3, '', 0, 0);
    const R1 = mpanel({ xt: [[5, 'M1']], pts: [[0, 5.5, 'A′', 8, -4], [5, 3, 'B', 8, -6]], lines: [[[[0, 3], [5, 3]], 'gd']] });
    return { t: 'Şekil 8-2 ve 8-3 · Serbest ticaretten kazanç ve ithalat talebi', n: 'Ticaretsiz denge A (fiyat P_A). Dünya fiyatı P_W daha düşük: talep D1\'e çıkar, yurt içi arz S1\'e iner, fark ithal edilir: M1 = D1 − S1. Tüketici artığı (b + d) artar, üretici artığı b azalır: net kazanç d. Sağda ithalat talebi eğrisi M: P_A\'da ithalat sıfır (A′), P_W\'de M1 (B). Not: küçük ülke dünya fiyatını etkileyemez (fiyat alıcı).', svg: two(a, R1.s) };
  })();
  F.tsmall = (() => {
    const t1 = 3, t2 = 4.5, S1 = 2, S2 = 3.5, D1 = 7, D2 = 5.5;
    const L1 = mkt({ xt: [[S1, 'S1'], [S2, 'S2'], [D2, 'D2'], [D1, 'D1']], yt: [[t2, 'P_W + t'], [t1, 'P_W']], areas: [[[[0, t2], [S2, t2], [S1, t1], [0, t1]], 'b0', 'a', [1.2, 3.75]], [[[S1, t1], [S2, t2], [S2, t1]], 'wd2', 'b', [3.0, 3.35]], [[[S2, t1], [S2, t2], [D2, t2], [D2, t1]], 'shg', 'c', [4.5, 3.75]], [[[D2, t1], [D2, t2], [D1, t1]], 'wd2', 'd', [6.0, 3.35]]] });
    let a = L1.s + L(L1.A.X(0), L1.A.Y(t1), L1.A.X(9.6), L1.A.Y(t1), 'l2') + L(L1.A.X(0), L1.A.Y(t2), L1.A.X(9.6), L1.A.Y(t2), 'l2 dsh');
    const R1 = mpanel({ xt: [[2, 'M2'], [5, 'M1']], areas: [[[[2, 3], [2, 4.5], [5, 3]], 'wd2', 'b+d', [3.0, 3.4]]], lines: [[[[0, 3], [9, 3]], 'l2', 'X*', [9, 2.6], 'tb'], [[[0, 4.5], [9, 4.5]], 'l2 dsh', 'X* + t', [9, 4.9], 'tb']], pts: [[5, 3, 'B', 6, 16], [2, 4.5, 'C', 6, -8]] });
    return { t: 'Şekil 8-4 ve 8-5 · Küçük ülkede tarife', n: 't tarifesi ithal fiyatını P_W\'den P_W + t\'ye, yurt içi fiyatı da aynı miktarda yükseltir. Arz S1 → S2 artar, talep D1 → D2 azalır, ithalat M1 → M2 düşer (B → C). Tüketici artığı −(a + b + c + d), üretici artığı +a, devlet geliri +c (= t × M2). Net: −(b + d), ölü ağırlık kaybı. b: üretim kaybı (dünya fiyatının üstündeki maliyetle üretim). d: tüketim kaybı (artık alınamayan birimler). Küçük ülkede dış ticaret hadleri kazancı yok.', svg: two(a, R1.s) };
  })();
  F.xsupply = (() => {
    const A = E({ w: 300, h: 320, xm: 10, ym: 10, xl: 'Miktar', yl: 'Fiyat', xt: [[3, 'D*1'], [4.5, ''], [6, 'S*1']], yt: [[5.5, 'P_A*'], [7, 'P_W']], m: { l: 46, r: 16 } });
    let a = A.s + A.P([[0, 10], [9.6, 0.4]], 'l1') + A.P([[0, 1], [8.8, 9.8]], 'l3') + LAB(A, 9.5, 1.3, 'D*', 'tp', 'end') + LAB(A, 8.6, 9.6, 'S*', 'tg', 'end');
    a += L(A.X(0), A.Y(7), A.X(9.6), A.Y(7), 'l2') + A.D(4.5, 5.5, 'A*', 8, 8) + A.D(3, 7, '', 0, 0) + A.D(6, 7, '', 0, 0) + AR(A.X(3.2), A.Y(7.6), A.X(5.8), A.Y(7.6), 'ar2', 6) + LAB(A, 4.5, 8.1, 'X*1', 'tb', 'middle');
    const R1 = mpanel({ noM: true, xt: [[3, 'X*1']], lines: [[[[0, 5.5], [8.6, 9.8]], 'l3', 'X*', [8.6, 9.4], 'tg'], [[[0, 7], [3, 7]], 'gd']], pts: [[0, 5.5, 'A*', 8, 14], [3, 7, 'B*', 8, -6]] });
    return { t: 'Şekil 8-6 · Yabancı ülkenin ihracat arzı', n: 'Yabancı ülkenin (ör. Çin) ticaretsiz fiyatı P_A*. Dünya fiyatı P_W daha yüksekse yabancı arz (S*1) talebi (D*1) aşar ve fark ihraç edilir: X*1 = S*1 − D*1. A* ile B*\'yı birleştiren yukarı eğimli eğri ihracat arzı X*. Büyük ülke (ör. ABD) bu eğri üzerinde fiyatı etkileyebilir; küçük ülke için X* yataydır.', svg: two(a, R1.s) };
  })();
  F.tlarge = (() => {
    // ev ülkesi: P_W = 3.5 → tarifeyle yurt içi P*+t = 4.4, yabancı fiyat P* = 2.9 (t = 1.5)
    const pw = 3.5, ph = 4.4, pf = 2.9, S1 = 2.5, S2 = 3.4, D1 = 6.5, D2 = 5.6;
    const L1 = mkt({ xt: [[S1, 'S1'], [S2, 'S2'], [D2, 'D2'], [D1, 'D1']], yt: [[ph, 'P* + t'], [pw, 'P_W'], [pf, 'P*']], areas: [[[[0, ph], [S2, ph], [S1, pw], [0, pw]], 'b0', 'a', [1.2, 3.95]], [[[S1, pw], [S2, ph], [S2, pw]], 'wd2', 'b', [3.15, 3.75]], [[[S2, pw], [S2, ph], [D2, ph], [D2, pw]], 'shg', 'c', [4.5, 3.95]], [[[D2, pw], [D2, ph], [D1, pw]], 'wd2', 'd', [5.9, 3.75]], [[[S2, pf], [S2, pw], [D2, pw], [D2, pf]], 'sh', 'e', [4.5, 3.15]]] });
    let a = L1.s + L(L1.A.X(0), L1.A.Y(pw), L1.A.X(9.6), L1.A.Y(pw), 'l2') + L(L1.A.X(0), L1.A.Y(ph), L1.A.X(9.6), L1.A.Y(ph), 'l2 dsh') + L(L1.A.X(0), L1.A.Y(pf), L1.A.X(9.6), L1.A.Y(pf), 'gd');
    const R1 = mpanel({ xt: [[2.2, 'M2'], [4, 'M1']], areas: [[[[2.2, pw], [2.2, ph], [4, pw]], 'wd2', '', [0, 0]], [[[0, pf], [2.2, pf], [2.2, pw], [0, pw]], 'sh', 'e', [1.1, 3.15]], [[[2.2, pf], [2.2, pw], [4, pw]], 'wd2', 'f', [2.8, 3.15]]], lines: [[[[0, 2.167], [9, 5.167]], 'l3', 'X*', [9, 5.5], 'tg'], [[[0, 3.667], [9, 6.667]], 'l3 dsh', 'X* + t', [8.6, 7.1], 'tg']], pts: [[4, pw, 'B*', 4, 18], [2.2, ph, 'C', 6, -8]] });
    return { t: 'Şekil 8-7 · Büyük ülkede tarife', n: 'Tarife ihracat arzını X*\'ten X* + t\'ye kaydırır. Büyük ülkenin ithalatı azalınca yabancı ihracatçı fiyatını P*\'a indirir; yurt içi fiyat P* + t\'ye çıkar, yani tarifenin tamamı kadar değil. Yurt içinde: tüketici −(a + b + c + d), üretici +a, devlet geliri +(c + e). Net: e − (b + d). e dış ticaret hadleri kazancı (ithal malını daha ucuza almak). Yabancı ülke (e + f) kaybeder; dünya refahı (b + d + f) kadar düşer.', svg: two(a, R1.s) };
  })();
  F.optimal = (() => {
    const fr = frame({ x: [0, 10], y: [0, 10], xt: [], yt: [], xl: 'İthalat tarifesi', yl: 'Ev ülkesinin refahı', h: 280 });
    const wf = (t) => t <= 8 ? 5 + 2.2 * t - 0.42 * t * t - 0.0 : 0;
    let s = fr.s + fr.line(smp(t => [t, Math.max(1.2, 5 + 1.9 * t - 0.36 * t * t)], 0, 7.6, 60), 'l1') + fr.line([[7.6, Math.max(1.2, 5 + 1.9 * 7.6 - 0.36 * 7.6 * 7.6)], [9.6, 1.2]], 'l1') + L(fr.X(0), fr.Y(5), fr.X(9.6), fr.Y(5), 'gd');
    const tc = 1.9 / 0.72, wc = 5 + 1.9 * tc - 0.36 * tc * tc, tb = 1.9 / 0.36;
    s += CI(fr.X(0), fr.Y(5), 5, 'pt') + T(fr.X(0) + 8, fr.Y(5) + 18, 'B (serbest ticaret)', { c: 'hd' }) + CI(fr.X(tc), fr.Y(wc), 5, 'ptp') + T(fr.X(tc), fr.Y(wc) - 12, 'C: optimal tarife', { a: 'middle', c: 'tp' }) + CI(fr.X(tb), fr.Y(5), 5, 'pt') + T(fr.X(tb) + 8, fr.Y(5) - 10, 'B′', { c: 'hd' }) + CI(fr.X(6.82), fr.Y(1.2), 5, 'pt') + T(fr.X(6.82), fr.Y(1.2) - 12, 'A: yasaklayıcı tarife (ticaretsiz düzey)', { a: 'middle', c: 'hd' });
    s += T(fr.X(1.2), fr.Y(8.6), 'e > b + d', { c: 'tg' }) + T(fr.X(7.4), fr.Y(3.4), 'e < b + d', { c: 'tb' });
    return { t: 'Şekil 8-8 · Büyük ülkede tarife ve refah', n: 'Küçük bir tarife büyük ülkenin refahını artırır, çünkü dış ticaret hadleri kazancı (e) ölü ağırlık kaybından (b + d) büyüktür. Refah optimal tarifeye (C) kadar artar, sonra düşer. Tarife B′\'den büyükse refah serbest ticaretin altına iner; ithalatı sıfırlayan yasaklayıcı tarifede ticaretsiz düzeye (A) iner. Optimal tarife = 1 / E*_X (yabancı ihracat arzının esnekliği). Küçük ülke için optimal tarife sıfır.', svg: SVG(fr.W, fr.H, s) };
  })();
  F.quota = (() => {
    const t1 = 3, t2 = 4.5, S1 = 2, S2 = 3.5, D1 = 7, D2 = 5.5;
    const L1 = mkt({ xt: [[S1, 'S1'], [S2, 'S2'], [D2, 'D2'], [D1, 'D1']], yt: [[t2, 'P2'], [t1, 'P_W']], areas: [[[[0, t2], [S2, t2], [S1, t1], [0, t1]], 'b0', 'a', [1.2, 3.75]], [[[S1, t1], [S2, t2], [S2, t1]], 'wd2', 'b', [3.0, 3.35]], [[[S2, t1], [S2, t2], [D2, t2], [D2, t1]], 'sh', 'c', [4.5, 3.75]], [[[D2, t1], [D2, t2], [D1, t1]], 'wd2', 'd', [6.0, 3.35]]] });
    let a = L1.s + L(L1.A.X(0), L1.A.Y(t1), L1.A.X(9.6), L1.A.Y(t1), 'l2') + L(L1.A.X(0), L1.A.Y(t2), L1.A.X(9.6), L1.A.Y(t2), 'gd');
    const R1 = mpanel({ xt: [[2, 'M2 (kota)'], [5, 'M1']], areas: [[[[0, 3], [0, 4.5], [2, 4.5], [2, 3]], 'sh', 'c', [1, 3.75]], [[[2, 3], [2, 4.5], [5, 3]], 'wd2', 'b+d', [3.0, 3.4]]], lines: [[[[0, 3], [9, 3]], 'l2', 'X*', [9, 2.6], 'tb'], [[[2, 0], [2, 9.5]], 'l2', 'kota', [2.1, 9.4], 'tb']], pts: [[5, 3, 'B', 6, 16], [2, 4.5, 'C', 6, -8]] });
    return { t: 'Şekil 8-9 · Küçük ülkede ithalat kotası', n: 'Kota ithalatı M2 ile sınırlar; ithalat talebi M2\'de dikey kota çizgisini keser ve yurt içi fiyat P2\'ye çıkar. P2 − P_W farkı, aynı ithalatı veren "eşdeğer tarife" gibi. Fark c alanında: tarifede c devlet geliridir, kotada c ==kota rantı==: ithalat iznini (lisansı) kim tutuyorsa onun kazancı. Net kayıp, rantı kimin aldığına bağlı: yurt içi firmalar ya da açık artırmada devlet alırsa −(b + d); rant kollama ya da "gönüllü" ihracat kısıtlamasında (VER) −(b + c + d).', svg: two(a, R1.s) };
  })();

  F.adthreat = (() => {
    const t1 = 3, t2 = 4.5, S1 = 2, S2 = 3.5, D1 = 7, D2 = 5.5;
    const L1 = mkt({ xt: [[S1, 'S1'], [S2, 'S2'], [D2, 'D2'], [D1, 'D1']], yt: [[t2, 'P2'], [t1, 'P1']], areas: [[[[0, t2], [S2, t2], [S1, t1], [0, t1]], 'b0', 'a', [1.2, 3.75]], [[[S1, t1], [S2, t2], [S2, t1]], 'wd2', 'b', [3.0, 3.35]], [[[S2, t1], [S2, t2], [D2, t2], [D2, t1]], 'wd2', 'c', [4.5, 3.75]], [[[D2, t1], [D2, t2], [D1, t1]], 'wd2', 'd', [6.0, 3.35]]] });
    let a = L1.s + L(L1.A.X(0), L1.A.Y(t1), L1.A.X(9.6), L1.A.Y(t1), 'l2') + L(L1.A.X(0), L1.A.Y(t2), L1.A.X(9.6), L1.A.Y(t2), 'l2 dsh');
    const R1 = mpanel({ xt: [[2, 'M2'], [5, 'M1']], areas: [[[[0, 3], [0, 4.5], [2, 4.5], [2, 3]], 'wd2', 'c', [1, 3.75]], [[[2, 3], [2, 4.5], [5, 3]], 'wd2', 'b+d', [3.0, 3.4]]], lines: [[[[0, 3], [9, 3]], 'l2', 'X*1', [9, 2.6], 'tb'], [[[0, 4.5], [9, 4.5]], 'l2 dsh', 'X*2', [9, 4.9], 'tb']], pts: [[5, 3, 'B', 6, 16], [2, 4.5, 'C', 6, -8]] });
    return { t: 'Şekil 9-9 · Vergi tehdidinin bedeli', n: 'Damping suçlaması yabancı firmaları, vergi konmadan, fiyatı P1\'den P2\'ye çıkarmaya itebilir (ihracat arzı X*1\'den X*2\'ye). Yurt içi tüketici −(a + b + c + d), üretici +a. Vergi uygulanmadığı için c alanı devlete değil yabancı firmalara gider. Net kayıp (b + c + d): kırmızı alanlar.', svg: two(a, R1.s) };
  })();
  /* ---------- Bölüm 9 ---------- */
  // yurt içi tekel: D: P = 10 − Q, MR = 10 − 2Q, MC: P = 1 + 0.8Q
  function hmono() {
    const A = E({ xm: 10, ym: 10, xl: 'Miktar', yl: 'Fiyat', xt: [], yt: [], h: 330 });
    let s = A.s + lin(A, 10, 1, 10, 10, 'l1') + lin(A, 10, 2, 10, 10, 'l4 dsh') + A.P([[0, 1], [10, 9]], 'l3');
    s += LAB(A, 9.6, 1.0, 'D', 'tp', 'end') + LAB(A, 5.4, 0.5, 'MR', 'tb') + LAB(A, 9.9, 8.3, 'MC', 'tg', 'end');
    return { A, s };
  }
  F.hm1 = (() => {
    const { A, s: s0 } = hmono(); const qm = 9 / 2.8, pm = 10 - qm, qc = 5, pc = 5;
    let s = s0 + HL(A, pm, qm, 'P_M') + VL(A, qm, pm, 'Q_M') + HL(A, pc, qc, 'P_C') + VL(A, qc, pc, 'Q_C') + A.D(qm, pm, 'A') + A.D(qc, pc, 'B', 8, -8) + A.D(qm, 10 - 2 * qm, '', 0, 0);
    return { t: 'Şekil 9-1 · Ticaretsiz denge: yurt içi tekel', n: 'Ticaret yokken tekel MR = MC olan Q_M\'yi üretir ve talep eğrisinden P_M fiyatını alır (A). Tam rekabette sektör arzı MC olurdu ve denge talebin arzı kestiği B olurdu (Q_C, P_C). Tekel miktarı kısıp fiyatı yükseltir.', svg: SVG(A.W, A.H, s) };
  })();
  F.hm2 = (() => {
    const { A, s: s0 } = hmono(); const pw = 3.4, s1 = (pw - 1) / 0.8, d1 = 10 - pw;
    let s = s0 + L(A.X(0), A.Y(pw), A.X(9.8), A.Y(pw), 'l2') + LAB(A, 9.8, pw + 0.4, 'X* = MR*', 'tb', 'end') + VL(A, s1, pw, 'S1') + VL(A, d1, pw, 'D1') + A.D(s1, pw, 'B', -8, -10) + AR(A.X(s1 + 0.15), A.Y(pw - 0.6), A.X(d1 - 0.15), A.Y(pw - 0.6), 'ar2', 6) + LAB(A, (s1 + d1) / 2, pw - 1.2, 'M1 = D1 − S1', 'tb', 'middle');
    return { t: 'Şekil 9-2 · Serbest ticarette yurt içi tekel', n: 'Küçük ülkede sabit dünya fiyatı P_W\'de yabancı ihracat arzı X* yataydır. Tekel P_W\'nin üstüne çıkarsa bütün müşterilerini ithalata kaptırır: X* onun talep eğrisi ve marjinal geliri (MR*) olur. MR* = MC olan B\'de S1 üretir; tüketiciler D1 ister, fark ithal edilir. Fiyat = MC: tam rekabetle aynı sonuç. İthalat rekabeti tekelin piyasa gücünü yok eder.', svg: SVG(A.W, A.H, s) };
  })();
  F.hm3 = (() => {
    const { A, s: s0 } = hmono(); const pw = 3.4, t = 1.2, s1 = (pw - 1) / 0.8, s2 = (pw + t - 1) / 0.8, d1 = 10 - pw, d2 = 10 - pw - t;
    let s = AREA(A, [[0, pw + t], [s2, pw + t], [s1, pw], [0, pw]], 'b0') + AREA(A, [[s1, pw], [s2, pw + t], [s2, pw]], 'wd2') + AREA(A, [[s2, pw], [s2, pw + t], [d2, pw + t], [d2, pw]], 'shg') + AREA(A, [[d2, pw], [d2, pw + t], [d1, pw]], 'wd2') + s0;
    s += L(A.X(0), A.Y(pw), A.X(9.8), A.Y(pw), 'l2') + L(A.X(0), A.Y(pw + t), A.X(9.8), A.Y(pw + t), 'l2 dsh') + LAB(A, 9.8, pw + t + 0.4, 'X* + t', 'tb', 'end') + LAB(A, 9.8, pw - 0.5, 'X*', 'tb', 'end');
    s += LAB(A, 1.2, pw + 0.45, 'a', 'hd') + LAB(A, s2 - 0.35, pw + 0.3, 'b', 'hd') + LAB(A, (s2 + d2) / 2, pw + 0.45, 'c', 'hd', 'middle') + LAB(A, d2 + 0.3, pw + 0.3, 'd', 'hd') + A.D(s1, pw, 'B', -8, 18) + A.D(s2, pw + t, 'C', -16, -8);
    s += T(A.X(0) - 8, A.Y(pw) + 4, 'P_W', { a: 'end', c: 'tk' }) + T(A.X(0) - 8, A.Y(pw + t) + 4, 'P_W + t', { a: 'end', c: 'tk' });
    return { t: 'Şekil 9-3 · Yurt içi tekelde tarife', n: 'Tarifeyle yabancılar P_W + t istemek zorunda; tekel de fiyatı P_W + t\'ye çıkarabilir ama daha fazlasına değil (yoksa müşteriler ithalata gider). Yine fiyat = MC olan C\'de üretir: tam rekabetteki tarifeyle aynı sonuç. Tüketici −(a + b + c + d), üretici +a, devlet +c; net −(b + d).', svg: SVG(A.W, A.H, s) };
  })();
  F.hm4 = (() => {
    const { A, s: s0 } = hmono(); const pw = 3.4, t = 1.2, m2 = (10 - pw - t) - (pw + t - 1) / 0.8;
    // kota M2 = D2 − S2; kalan talep D − M2: P = (10 − M2) − Q, MR = (10 − M2) − 2Q; MR = MC → (10 − M2) − 2Q = 1 + 0.8Q
    const a2 = 10 - m2, qe = (a2 - 1) / 2.8, pe = a2 - qe;
    let s = s0 + lin(A, a2, 1, 10, 10, 'l1 dsh') + lin(A, a2, 2, 10, 10, 'l4 thin') + L(A.X(0), A.Y(pw), A.X(9.8), A.Y(pw), 'l2') + L(A.X(0), A.Y(pw + t), A.X(9.8), A.Y(pw + t), 'gd');
    s += HL(A, pe, qe, 'P3') + VL(A, qe, pe) + A.D(qe, pe, 'E′', 8, -6) + A.D(qe, a2 - 2 * qe, 'E', 8, 14) + LAB(A, a2 - 0.6, 0.9, 'D − M2', 'tp', 'end') + LAB(A, 0.2, pw + t + 0.35, 'P_W + t', 'lg');
    return { t: 'Şekil 9-4 · Yurt içi tekelde kota', n: 'Tarifedeki ithalat miktarı M2 kota olarak konursa, M2 birim ithal edildikten sonra pazarda yalnız tekel kalır: talebi D − M2 (sola kaymış), marjinal geliri ona ait MR. MR = MC olan E\'de üretir ve D − M2 üzerinden P3 fiyatını koyar. P3 > P_W + t: kota, tekele "korunaklı" bir pazar verir ve piyasa gücünü geri getirir. Tüketici kaybı tarifedekinden büyük, tekelin kârı da büyük. Tekel varken tarife ile kota eşdeğer değildir.', svg: SVG(A.W, A.H, s) };
  })();
  F.jcars = (() => {
    const W = 520, H = 220, y0 = 30, sc = 300 / 8050; let s = '';
    const seg = [['1980 fiyatı', 5150, 'b0'], ['serbest ticarette artış', 150, 'b3'], ['kalite artışı', 1650, 'b1'], ['kota rantı', 1100, 'b2']];
    let x = 20; seg.forEach((g, k) => { const w = g[1] * sc; s += RC(x, y0, w, 44, g[2], 0) + (k ? T(x + w / 2, y0 + 52 + k * 18, g[0] + ': ' + g[1].toLocaleString('en-US'), { a: 'middle', c: 'lg' }) : T(x + w / 2, y0 + 28, '5,150 (1980)', { a: 'middle', c: 'hd' })); x += w; });
    s += T(x + 8, y0 + 28, '8,050 (1985)', { c: 'hd' }) + T(260, 180, 'Artış 2,900 = 150 (serbest ticaret) + 1,650 (kalite) + 1,100 (kota rantı)', { a: 'middle', c: 'hd' });
    return { t: 'Şekil 9-5 · Japon otomobil ithalatının fiyatı, 1980–85 (VER dönemi)', n: '"Gönüllü" ihracat kısıtlaması (VER) altında ortalama ithal araba fiyatı 5,150 dolardan 8,050 dolara çıktı. 2,900 dolarlık artışın 1,100\'ü Japon üreticilerin kazandığı kota rantı, 1,650\'si kalite artışı (daha ağır, geniş, güçlü arabalar), yalnızca 150\'si serbest ticarette de olacak artış.', svg: SVG(W, H, s) };
  })();
  F.fmono = (() => {
    const A = E({ xm: 10, ym: 10, xl: 'İthalat', yl: 'Fiyat', xt: [], yt: [], h: 330 });
    // talep P = 10 − Q, MR = 10 − 2Q, MC* = 2, t = 2 → X1 = 4, P1 = 6; X2 = 3, P2 = 7, P3 = 5
    let s = AREA(A, [[0, 7], [3, 7], [3, 6], [0, 6]], 'shg') + AREA(A, [[0, 6], [3, 6], [3, 5], [0, 5]], 'sh') + AREA(A, [[3, 7], [4, 6], [3, 6]], 'wd2') + A.s;
    s += lin(A, 10, 1, 10, 10, 'l1') + lin(A, 10, 2, 10, 10, 'l4 dsh') + A.P([[0, 2], [9.8, 2]], 'l3') + A.P([[0, 4], [9.8, 4]], 'l3 dsh');
    s += HL(A, 7, 3, 'P2') + HL(A, 6, 4, 'P1') + HL(A, 5, 3, 'P3 = P2 − t') + VL(A, 3, 7, 'X2') + VL(A, 4, 6, 'X1') + A.D(3, 7, '') + A.D(4, 6, '');
    s += LAB(A, 1.4, 6.35, 'c', 'hd') + LAB(A, 1.4, 5.35, 'e', 'hd') + LAB(A, 3.2, 6.25, 'd', 'hd') + LAB(A, 9.8, 2.4, 'MC*', 'tg', 'end') + LAB(A, 9.8, 4.4, 'MC* + t', 'tg', 'end') + LAB(A, 9.0, 0.5, 'D', 'tp', 'end') + LAB(A, 5.3, 0.4, 'MR', 'tb');
    return { t: 'Şekil 9-7 · Yabancı tekele tarife', n: 'Serbest ticarette yabancı tekel MR = MC* olan X1\'i ihraç eder, fiyat P1. t tarifesi (anti-damping vergisi) marjinal maliyetini MC* + t\'ye çıkarır: ihracat X2\'ye düşer, yurt içi fiyat P2\'ye çıkar, ama tarifenin tamamı kadar değil. Tekelin vergi sonrası eline geçen fiyat P3 = P2 − t düşer: e alanı dış ticaret hadleri kazancı. Tüketici −(c + d), devlet +(c + e): net +(e − d). Küçük tarifede e > d: ev ülkesi kazanır (stratejik ticaret politikası).', svg: SVG(A.W, A.H, s) };
  })();
  F.dump = (() => {
    const A = E({ xm: 10, ym: 10, xl: 'Miktar', yl: 'Fiyat', xt: [], yt: [], h: 330 });
    // yerel D*: P = 10 − Q, MR* = 10 − 2Q; ihracat fiyatı P = 4; MC*: P = 1 + 0.5Q → Q2: 10 − 2Q = 4 → 3; Q1: 1 + 0.5Q = 4 → 6
    let s = A.s + lin(A, 10, 1, 10, 10, 'l1') + lin(A, 10, 2, 10, 10, 'l4 dsh') + A.P([[0, 1], [10, 6]], 'l3') + L(A.X(0), A.Y(4), A.X(9.8), A.Y(4), 'l2');
    s += HL(A, 7, 3, 'P*') + VL(A, 3, 7, 'Q2') + VL(A, 6, 4, 'Q1') + A.D(3, 7, 'yerel fiyat') + A.D(3, 4, 'C', -16, 18) + A.D(6, 4, 'B', 8, -8);
    s += LAB(A, 9.8, 4.4, 'P = MR (ihracat)', 'tb', 'end') + LAB(A, 9.6, 1.0, 'D*', 'tp', 'end') + LAB(A, 5.3, 0.4, 'MR*', 'tb') + LAB(A, 9.9, 6.3, 'MC*', 'tg', 'end') + T(A.X(0) - 8, A.Y(4) + 4, 'P', { a: 'end', c: 'tk' });
    s += AR(A.X(3.2), A.Y(2.6), A.X(5.8), A.Y(2.6), 'ar2', 6) + LAB(A, 4.5, 2.0, 'ihracat Q1 − Q2', 'tb', 'middle');
    return { t: 'Şekil 9-8 · Ayrımcı yabancı tekel (damping)', n: 'Yabancı tekel yerel pazarda eğimli talep D* (marjinal geliri MR*), ihracat pazarında ise P fiyatında yatay talep görür (ihracatta MR = P). Toplam üretim Q1: MC* = MR (B). Yerel satış Q2: MR* = MR (C). Yerelde P*, ihracatta P fiyatı koyar. Kâr koşulu: MR* = MR = MC*. P < P* olduğu için firma damping yapıyor.', svg: SVG(A.W, A.H, s) };
  })();
  F.infant = (() => {
    const pw = 4, t = 1.5;
    const pan = (fut) => {
      const A = E({ w: 260, h: 320, xm: 10, ym: 10, xl: 'Miktar', yl: 'Fiyat', xt: fut ? [[3.8, 'S3']] : [[3, 'S1'], [4.5, 'S2']], yt: fut ? [[pw, 'P_W']] : [[pw + t, 'P_W+t'], [pw, 'P_W']], m: { l: 50, r: 14 } });
      let s = A.s + (fut ? A.P([[0, 0.2], [9.6, 9.8]], 'l3') + LAB(A, 9.4, 9.6, 'S′ = MC′', 'tg', 'end') : A.P([[0, 1], [9, 10]], 'l3') + LAB(A, 8.8, 9.6, 'S = MC', 'tg', 'end'));
      if (!fut) {
        s += A.P(smp(q => [q, 3 + 9 / q + 0.12 * q], 1.6, 9.6, 50).filter(p => p[1] <= 10), 'l5') + LAB(A, 9.6, 3 + 9 / 9.6 + 1.6, 'AC', 'lg', 'end');
        s += AREA(A, [[3, pw], [4.5, pw + t], [4.5, pw]], 'wd2') + L(A.X(0), A.Y(pw), A.X(9.8), A.Y(pw), 'l2') + L(A.X(0), A.Y(pw + t), A.X(9.8), A.Y(pw + t), 'l2 dsh') + A.D(3, pw, '', 0, 0) + A.D(4.5, pw + t, '', 0, 0) + LAB(A, 3.9, pw + 0.3, 'b', 'hd');
      } else {
        s += A.P(smp(q => [q, 1.2 + 6 / q + 0.08 * q], 1.2, 9.6, 50).filter(p => p[1] <= 10), 'l5') + LAB(A, 9.6, 1.2 + 6 / 9.6 + 1.3, 'AC′', 'lg', 'end');
        s += AREA(A, [[0, pw], [0, 0.2], [3.8, pw]], 'shg') + L(A.X(0), A.Y(pw), A.X(9.8), A.Y(pw), 'l2') + A.D(3.8, pw, '', 0, 0) + LAB(A, 0.6, 3.1, 'e', 'hd');
      }
      return A.s ? s : s;
    };
    return { t: 'Şekil 9-10 · Bebek endüstri korumacılığı', n: '(a) Bugün: dünya fiyatında P_W = MC olan S1\'de üretim yapılırdı, ama P_W ortalama maliyetin altında: sektör zarar edip kapanırdı. Tarife fiyatı P_W + t\'ye çıkarır, sektör S2\'de üretip ayakta kalır; bedeli (b + d) ölü ağırlık kaybı (burada b gösterildi). (b) Gelecek: bugün üretmek öğrenmeyle maliyetleri düşürür (MC′, ortalama maliyet AC′); firma korumasız P_W\'de S3 üretir ve üretici artığı e kazanır. Koruma, gelecekteki e bugünkü kayıptan büyükse haklı.', svg: `<svg viewBox="0 0 520 320" xmlns="http://www.w3.org/2000/svg" focusable="false"><g>${pan(false)}</g><g transform="translate(260 0)">${pan(true)}</g><text x="130" y="14" text-anchor="middle" class="hd">(a) Bugün</text><text x="390" y="14" text-anchor="middle" class="hd">(b) Gelecek</text></svg>` };
  })();
  F.brazil = { t: 'Tablo 9-1 · Brezilya\'da bilgisayar fiyatı / ABD fiyatı (%)', n: 'Brezilya kişisel bilgisayar ithalatını yasakladı. Brezilya fiyatı ABD\'ninkinin 1984\'te %189\'u, 1988\'de hâlâ %127\'si: fark (teknoloji açığı) hiç kapanmadı. Brezilya korumasız rekabetçi fiyata hiç ulaşamadı: bebek endüstri koruması başarısız. Net kayıp 1986\'da 164 milyon dolar (GSYH\'nin %0.06\'sı).',
    svg: hbars([['1984', 189, 'b2'], ['1985', 159, 'b2'], ['1986', 143, 'b2'], ['1987', 119, 'b2'], ['1988', 127, 'b2']], { lw: 80, rh: 30, max: 200, unit: '%', cap: '100 = ABD fiyatıyla aynı' }) };
  F.chinamk = { t: 'Şekil 9-12 · Çin\'de otomobil firmalarının kâr marjları, 1995–2001 (yaklaşık)', n: 'Marj = fiyatın marjinal maliyetin üstündeki yüzdesi. En yüksek marjı Şanghay\'da yerel tekeli olan Shanghai Volkswagen koydu (yaklaşık %43); öteki firmalar yaklaşık %7–18. Kota yerel tekel varken fiyatı çok yükseltir: Şanghay pazarında fiyatlar 1995–2001\'de ortalama %42 yüksekti. Değerler slayttaki grafikten yaklaşık okunmuştur.',
    svg: hbars([['Shanghai Volkswagen', 43, 'b2'], ['Tianjin Auto Xiali', 18], ['Shanghai GM', 14], ['Guangzhou Peugeot', 14], ['Beijing Jeep', 13], ['Chang\'an Suzuki', 12], ['Guangzhou Honda', 8], ['Dongfeng Citroen', 7]], { lw: 170, rh: 24, max: 50, unit: '%' }) };


  /* ---------- 2. vize: Bölüm 9 ticaret çareleri notu ---------- */
  F.remflow = (() => {
    const W = 520, H = 214; let s = '';
    [['1 · Damping', 'normal değeri', 'ihraç fiyatıyla', 'karşılaştır', 'bx'], ['2 · Maddi zarar', 'yurt içi sektörün', 'performansını', 'incele', 'bx'], ['3 · Nedensellik', 'zararı damping mi', 'yaptı? Diğer', 'nedenleri ayır', 'bxp']].forEach((b, k) => {
      s += BOX(10 + k * 172, 14, 156, 104, [b[0], b[1], b[2], b[3]], b[4]);
      if (k < 2) s += AR(166 + k * 172, 66, 182 + k * 172, 66, 'ar', 7);
    });
    s += T(260, 150, 'Üçü de kanıtlanırsa: vergi ≤ damping marjı', { a: 'middle', c: 'hd' });
    s += T(260, 176, 'Zarar: maddi zarar, maddi zarar tehdidi', { a: 'middle', c: 'lg' }) + T(260, 196, 'ya da bir sektörün kurulmasının maddi gecikmesi', { a: 'middle', c: 'lg' });
    return { t: 'Anti-damping soruşturmasında üç karar', n: 'Notun 3. sayfası. Önce damping: ihraç fiyatı normal değerin altında mı? Sonra maddi zarar: yurt içi sektör zarar görüyor mu? Son olarak nedensellik: zararı damping mi yaptı? Talebin düşmesi gibi diğer nedenlerin etkisi ayrılır. Üçü de kanıtlanırsa vergi konur; üst sınırı damping marjıdır.', svg: SVG(W, H, s) };
  })();
  F.remtrq = (() => {
    const A = E({ w: 520, h: 290, xm: 10, ym: 10, xl: 'İthalat miktarı', yl: 'Tarife oranı', xt: [[5, 'kota eşiği']], yt: [[1.6, 'düşük'], [7, 'yüksek']], m: { l: 66 } });
    let s = A.s + L(A.X(5), A.Y(0), A.X(5), A.Y(9.4), 'gd');
    s += A.P([[0, 1.6], [5, 1.6]], 'l1') + A.D(5, 1.6) + A.P([[5, 7], [9.2, 7]], 'l2') + AR(A.X(9.1), A.Y(7), A.X(9.8), A.Y(7), 'ar', 9);
    s += LAB(A, 0.3, 2.6, 'Kota içi: düşük tarife', 'tb') + LAB(A, 0.3, 4.1, 'AB çeliği: %0 (vergisiz)', 'lg');
    s += LAB(A, 5.3, 8, 'Kota dışı: yüksek tarife', 'tp') + LAB(A, 5.3, 5.6, 'AB çeliği: %25', 'lg') + LAB(A, 5.3, 4.3, 'ithalat sürer, ama', 'lg') + LAB(A, 5.3, 3.1, 'daha yüksek oranla', 'lg');
    return { t: 'Tarife kotası: eşikte oran değişir', n: 'Notun 7. sayfası. Eşiğe (kotaya) kadar ithalat düşük tarifeyle girer; eşiğin üstünde de ithalat sürebilir, ama yüksek tarifeyle. Katı kotadan farkı bu: eşiğin üstü yasak değil. AB çelik korunma önleminde kota içi vergisiz, kota dışı %25 idi.', svg: SVG(A.W, A.H, s) };
  })();
  F.remsolar = (() => {
    const W = 520, H = 190; let s = '';
    [['2012', 'AD + CVD (Çin)', 'test: maddi zarar', 'bx'], ['2017', 'korunma soruşturması', 'test: ciddi zarar', 'bxw'], ['2018', 'korunma önlemi', 'hücre: tarife kotası', 'bxp']].forEach((b, k) => {
      s += BOX(10 + k * 172, 14, 156, 96, [b[0], b[1], b[2]], b[3]);
      if (k < 2) s += AR(166 + k * 172, 62, 182 + k * 172, 62, 'ar', 7);
    });
    s += T(432, 130, 'modül: daha yüksek tarife', { a: 'middle', c: 'lg' });
    s += T(260, 162, 'Önce Çin\'e özel AD ve CVD; sonra bütün kaynaklara', { a: 'middle', c: 'hd' }) + T(260, 182, 'Bölüm 201 korunma önlemi. Farklı testler, farklı kapsam.', { a: 'middle', c: 'lg' });
    return { t: 'ABD güneş paneli: Çin\'e özel önlemlerden küresel korunmaya', n: 'Notun 8. sayfası. 2012: Çin\'den gelen ürünlere damping ve sübvansiyon bulguları; ITC maddi zarar buldu, Ticaret Bakanlığı AD ve CVD kararları çıkardı. 2017: ayrı bir Bölüm 201 soruşturması; artan ithalat ciddi zararın önemli nedeni bulundu. 2018: bazı hücrelere tarife kotası, modüllere daha yüksek tarife.', svg: SVG(W, H, s) };
  })();

  root.FIGS = F;
})(typeof window !== 'undefined' ? window : globalThis);
