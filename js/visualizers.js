window.HydroViz = (function () {
  // ===== Math helpers (pure JS, no dependencies) =====
  function erf(x) {
    var sign = x >= 0 ? 1 : -1;
    x = Math.abs(x);
    var a1 = 0.254829592, a2 = -0.284496736, a3 = 1.421413741, a4 = -1.453152027, a5 = 1.061405429, p = 0.3275911;
    var t = 1.0 / (1.0 + p * x);
    var y = 1.0 - (((((a5 * t + a4) * t) + a3) * t + a2) * t + a1) * t * Math.exp(-x * x);
    return sign * y;
  }
  function normCdf(z) { return 0.5 * (1 + erf(z / Math.SQRT2)); }
  function normInv(p) {
    // Acklam approximation
    if (p <= 0) return -6;
    if (p >= 1) return 6;
    var lo = -6, hi = 6;
    for (var i = 0; i < 45; i++) {
      var m = 0.5 * (lo + hi);
      if (normCdf(m) < p) lo = m; else hi = m;
    }
    return 0.5 * (lo + hi);
  }
  function normPdf(z) { return Math.exp(-0.5 * z * z) / Math.sqrt(2 * Math.PI); }

  // Wilson-Hilferty approximation for Pearson III standardized deviate Phi(Cs, P_exceed)
  function p3Phi(cs, pExceed) {
    var z = normInv(1 - pExceed); // standard normal deviate for exceedance P
    if (Math.abs(cs) < 0.01) return z;
    var k = cs / 6.0;
    var term = z + (z * z - 1) * k + (z * z * z - 6 * z) * k * k / 3.0 - (z * z - 1) * k * k * k + z * k * k * k * k + k * k * k * k * k / 3.0;
    return term;
  }

  // ===== 1. REAL-DATA EXCEL CHARTS =====
  function renderExcelChart(type) {
    var D = window.HYDRO_DATA;
    var W = 680, H = 260, padL = 56, padR = 24, padT = 26, padB = 38;
    var pw = W - padL - padR, ph = H - padT - padB;
    var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" class="viz-svg">';
    s += '<rect x="0" y="0" width="' + W + '" height="' + H + '" rx="10" fill="#ffffff"/>';

    function gridY(minY, maxY, steps, fmt) {
      var g = '';
      for (var i = 0; i <= steps; i++) {
        var v = minY + (maxY - minY) * i / steps;
        var y = padT + ph - ph * i / steps;
        g += '<line x1="' + padL + '" y1="' + y.toFixed(1) + '" x2="' + (W - padR) + '" y2="' + y.toFixed(1) + '" stroke="#e2e8f0" stroke-width="1"/>';
        g += '<text x="' + (padL - 8) + '" y="' + (y + 4).toFixed(1) + '" text-anchor="end" font-size="10.5" fill="#475569">' + (fmt ? fmt(v) : Math.round(v)) + '</text>';
      }
      return g;
    }
    function axes(title, yLabel) {
      var a = '<line x1="' + padL + '" y1="' + padT + '" x2="' + padL + '" y2="' + (H - padB) + '" stroke="#334155" stroke-width="1.3"/>';
      a += '<line x1="' + padL + '" y1="' + (H - padB) + '" x2="' + (W - padR) + '" y2="' + (H - padB) + '" stroke="#334155" stroke-width="1.3"/>';
      a += '<text x="' + (W / 2) + '" y="16" text-anchor="middle" font-size="12" font-weight="700" fill="#0b2545">' + title + '</text>';
      a += '<text x="14" y="' + (H / 2) + '" text-anchor="middle" font-size="10.5" fill="#475569" transform="rotate(-90 14 ' + (H / 2) + ')">' + yLabel + '</text>';
      return a;
    }

    if (type === 'ch4_hist') {
      var labels = ['2500–3000', '3000–3500', '3500–4000', '4000–4500', '4500–5000', '5000–5500'];
      var cnt = [8, 20, 12, 6, 1, 1];
      var cum = [100, 83.33, 41.67, 16.67, 4.17, 2.08];
      s += gridY(0, 24, 4);
      var bw = pw / 6;
      var pts = [];
      for (var i = 0; i < 6; i++) {
        var bh = cnt[i] / 24 * ph;
        var bx = padL + i * bw + 12;
        var by = padT + ph - bh;
        s += '<rect x="' + bx.toFixed(1) + '" y="' + by.toFixed(1) + '" width="' + (bw - 24).toFixed(1) + '" height="' + bh.toFixed(1) + '" rx="4" fill="' + (i === 1 ? '#0d9488' : '#38bdf8') + '" opacity="0.88"/>';
        s += '<text x="' + (bx + (bw - 24) / 2).toFixed(1) + '" y="' + (by - 5).toFixed(1) + '" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">' + cnt[i] + '</text>';
        s += '<text x="' + (bx + (bw - 24) / 2).toFixed(1) + '" y="' + (H - padB + 15) + '" text-anchor="middle" font-size="10" fill="#334155">' + labels[i] + '</text>';
        var cy = padT + ph - cum[i] / 100 * ph;
        pts.push((bx + (bw - 24) / 2).toFixed(1) + ',' + cy.toFixed(1));
      }
      s += '<polyline fill="none" stroke="#d97706" stroke-width="2.2" points="' + pts.join(' ') + '"/>';
      pts.forEach(function (pt, idx) {
        var xy = pt.split(',');
        s += '<circle cx="' + xy[0] + '" cy="' + xy[1] + '" r="3.8" fill="#d97706"/>';
        s += '<text x="' + xy[0] + '" y="' + (Number(xy[1]) - 7).toFixed(1) + '" text-anchor="middle" font-size="9.5" fill="#b45309" font-weight="600">' + cum[idx].toFixed(0) + '%</text>';
      });
      s += '<text x="' + (W - padR) + '" y="' + (padT + 10) + '" text-anchor="end" font-size="10" fill="#b45309">— Đường TSLT vượt P(X≥x)</text>';
      s += axes('Biểu đồ tần số (cột) & Tần suất lũy tích vượt (đường) — Sơn Tây (n = 48)', 'Số năm (m)');
    } else if (type === 'ch4_series' || type === 'ch7_bt3' || type === 'ch7_bt4') {
      var vals = type === 'ch7_bt4' ? D.thuongCat : D.sonTay;
      var yrs = type === 'ch7_bt4' ? D.yearsTC : D.years48;
      var minY = type === 'ch7_bt4' ? 400 : 2000;
      var maxY = type === 'ch7_bt4' ? 1500 : 5500;
      s += gridY(minY, maxY, 5);
      var pts2 = [];
      for (var j = 0; j < vals.length; j++) {
        var x = padL + j / (vals.length - 1) * pw;
        var y = padT + ph - (vals[j] - minY) / (maxY - minY) * ph;
        pts2.push(x.toFixed(1) + ',' + y.toFixed(1));
        if (yrs[j] % 5 === 0) s += '<text x="' + x.toFixed(1) + '" y="' + (H - padB + 15) + '" text-anchor="middle" font-size="10" fill="#475569">' + yrs[j] + '</text>';
      }
      if (type === 'ch7_bt3' || type === 'ch7_bt4') {
        var idx86 = yrs.indexOf(1986);
        var x86 = padL + (idx86 - 0.5) / (vals.length - 1) * pw;
        s += '<rect x="' + x86.toFixed(1) + '" y="' + padT + '" width="' + (W - padR - x86).toFixed(1) + '" height="' + ph + '" fill="#fef3c7" opacity="0.55"/>';
        s += '<line x1="' + x86.toFixed(1) + '" y1="' + padT + '" x2="' + x86.toFixed(1) + '" y2="' + (H - padB) + '" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="5,4"/>';
        s += '<text x="' + (x86 + 5).toFixed(1) + '" y="' + (padT + 13) + '" font-size="10" fill="#dc2626" font-weight="700">Mốc hồ Hòa Bình 1986</text>';
        var m1 = type === 'ch7_bt3' ? 3533.07 : 881.48;
        var m2 = type === 'ch7_bt3' ? 3409.61 : 966.41;
        var ym1 = padT + ph - (m1 - minY) / (maxY - minY) * ph;
        var ym2 = padT + ph - (m2 - minY) / (maxY - minY) * ph;
        s += '<line x1="' + padL + '" y1="' + ym1.toFixed(1) + '" x2="' + x86.toFixed(1) + '" y2="' + ym1.toFixed(1) + '" stroke="#0d9488" stroke-width="2" stroke-dasharray="6,3"/>';
        s += '<line x1="' + x86.toFixed(1) + '" y1="' + ym2.toFixed(1) + '" x2="' + (W - padR) + '" y2="' + ym2.toFixed(1) + '" stroke="#d97706" stroke-width="2" stroke-dasharray="6,3"/>';
      } else {
        var ym = padT + ph - (3486.77 - minY) / (maxY - minY) * ph;
        s += '<line x1="' + padL + '" y1="' + ym.toFixed(1) + '" x2="' + (W - padR) + '" y2="' + ym.toFixed(1) + '" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="5,4"/>';
        s += '<text x="' + (W - padR - 4) + '" y="' + (ym - 5).toFixed(1) + '" text-anchor="end" font-size="10" fill="#dc2626" font-weight="600">Q̄ = 3486,8 m³/s</text>';
      }
      s += '<polyline fill="none" stroke="#134074" stroke-width="2" points="' + pts2.join(' ') + '"/>';
      var ttl = type === 'ch7_bt4' ? 'Lưu lượng năm trạm Thượng Cát (1957–2002) trước & sau 1986'
        : (type === 'ch7_bt3' ? 'Lưu lượng năm trạm Sơn Tây (1956–2003) trước & sau 1986' : 'Diễn biến lưu lượng TB năm trạm Sơn Tây (1956–2003)');
      s += axes(ttl, 'Q (m³/s)');
    } else if (type === 'ch5_rain') {
      s += gridY(0, 600, 6);
      var bw5 = pw / D.langRain.length;
      for (var k = 0; k < D.langRain.length; k++) {
        var rv = D.langRain[k];
        var rx = padL + k * bw5 + 1;
        var rh = rv / 600 * ph;
        var is84 = D.years52[k] === 1984;
        s += '<rect x="' + rx.toFixed(1) + '" y="' + (padT + ph - rh).toFixed(1) + '" width="' + Math.max(3, bw5 - 2).toFixed(1) + '" height="' + rh.toFixed(1) + '" fill="' + (is84 ? '#dc2626' : '#0284c7') + '" opacity="' + (is84 ? '1' : '0.8') + '"/>';
        if (is84) {
          s += '<text x="' + (rx + bw5 / 2).toFixed(1) + '" y="' + (padT + ph - rh - 5).toFixed(1) + '" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">1984: 560,4 mm!</text>';
        }
        if (D.years52[k] % 10 === 0 || D.years52[k] === 1955 || D.years52[k] === 2006) {
          s += '<text x="' + (rx + bw5 / 2).toFixed(1) + '" y="' + (H - padB + 15) + '" text-anchor="middle" font-size="10" fill="#475569">' + D.years52[k] + '</text>';
        }
      }
      var ym5 = padT + ph - 182.35 / 600 * ph;
      s += '<line x1="' + padL + '" y1="' + ym5.toFixed(1) + '" x2="' + (W - padR) + '" y2="' + ym5.toFixed(1) + '" stroke="#0f766e" stroke-width="1.5" stroke-dasharray="5,4"/>';
      s += '<text x="' + (W - padR - 4) + '" y="' + (ym5 - 5).toFixed(1) + '" text-anchor="end" font-size="10" fill="#0f766e" font-weight="600">X̄ = 182,35 mm</text>';
      s += axes('Mưa 2 ngày lớn nhất năm — Trạm Láng, Hà Nội (1955–2006, n = 52)', 'X (mm)');
    } else if (type === 'ch7_bt5') {
      var qh = D.haNoi;
      s += gridY(1800, 3600, 6);
      var pt5 = [];
      for (var t = 0; t < qh.length; t++) {
        var xt = padL + t / (qh.length - 1) * pw;
        var yt = padT + ph - (qh[t] - 1800) / 1800 * ph;
        pt5.push(xt.toFixed(1) + ',' + yt.toFixed(1));
        if (D.years47[t] % 5 === 0) s += '<text x="' + xt.toFixed(1) + '" y="' + (H - padB + 15) + '" text-anchor="middle" font-size="10" fill="#475569">' + D.years47[t] + '</text>';
      }
      s += '<polyline fill="none" stroke="#334155" stroke-width="1.8" points="' + pt5.join(' ') + '"/>';
      for (var t2 = 1; t2 < qh.length - 1; t2++) {
        var isPk = qh[t2] > qh[t2 - 1] && qh[t2] > qh[t2 + 1];
        var isTr = qh[t2] < qh[t2 - 1] && qh[t2] < qh[t2 + 1];
        if (isPk || isTr) {
          var xt2 = padL + t2 / (qh.length - 1) * pw;
          var yt2 = padT + ph - (qh[t2] - 1800) / 1800 * ph;
          s += '<circle cx="' + xt2.toFixed(1) + '" cy="' + yt2.toFixed(1) + '" r="3.6" fill="' + (isPk ? '#dc2626' : '#0284c7') + '"/>';
        }
      }
      s += '<text x="' + (W - padR - 4) + '" y="' + (padT + 12) + '" text-anchor="end" font-size="10" fill="#0f172a"><tspan fill="#dc2626">● Đỉnh</tspan> &nbsp; <tspan fill="#0284c7">● Đáy</tspan> &nbsp; (Tổng P = 29)</text>';
      s += axes('Điểm ngoặt trên chuỗi lưu lượng năm trạm Hà Nội (1956–2002)', 'Q (m³/s)');
    } else if (type === 'ch7_bt6') {
      var obs = [4, 8, 7, 8, 4, 3, 7, 6];
      var exp = 5.875;
      s += gridY(0, 10, 5);
      var bw6 = pw / 8;
      for (var b = 0; b < 8; b++) {
        var bh6 = obs[b] / 10 * ph;
        var bx6 = padL + b * bw6 + 10;
        s += '<rect x="' + bx6.toFixed(1) + '" y="' + (padT + ph - bh6).toFixed(1) + '" width="' + (bw6 - 20).toFixed(1) + '" height="' + bh6.toFixed(1) + '" rx="4" fill="#0d9488" opacity="0.85"/>';
        s += '<text x="' + (bx6 + (bw6 - 20) / 2).toFixed(1) + '" y="' + (padT + ph - bh6 - 5).toFixed(1) + '" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">' + obs[b] + '</text>';
        s += '<text x="' + (bx6 + (bw6 - 20) / 2).toFixed(1) + '" y="' + (H - padB + 15) + '" text-anchor="middle" font-size="10" fill="#475569">K' + (b + 1) + '</text>';
      }
      var ye = padT + ph - exp / 10 * ph;
      s += '<line x1="' + padL + '" y1="' + ye.toFixed(1) + '" x2="' + (W - padR) + '" y2="' + ye.toFixed(1) + '" stroke="#dc2626" stroke-width="2" stroke-dasharray="6,4"/>';
      s += '<text x="' + (W - padR - 4) + '" y="' + (ye - 5).toFixed(1) + '" text-anchor="end" font-size="10" fill="#dc2626" font-weight="700">Kỳ vọng Eᵢ = 5,875</text>';
      s += axes('Kiểm định χ² (k = 8 khoảng đều) — Trạm Yên Bái vs P.III (χ² = 4,57 < 9,49)', 'Số năm (n\'ᵢ)');
    } else if (type === 'ch8_scatter') {
      s += gridY(2000, 3600, 4);
      for (var gx = 2500; gx <= 5500; gx += 500) {
        var xx = padL + (gx - 2500) / 3000 * pw;
        s += '<line x1="' + xx.toFixed(1) + '" y1="' + padT + '" x2="' + xx.toFixed(1) + '" y2="' + (H - padB) + '" stroke="#f1f5f9"/>';
        s += '<text x="' + xx.toFixed(1) + '" y="' + (H - padB + 15) + '" text-anchor="middle" font-size="10" fill="#475569">' + gx + '</text>';
      }
      var xL1 = padL + (2600 - 2500) / 3000 * pw, yL1 = padT + ph - (0.4904165 * 2600 + 928.3257 - 2000) / 1600 * ph;
      var xL2 = padL + (5100 - 2500) / 3000 * pw, yL2 = padT + ph - (0.4904165 * 5100 + 928.3257 - 2000) / 1600 * ph;
      s += '<line x1="' + xL1.toFixed(1) + '" y1="' + yL1.toFixed(1) + '" x2="' + xL2.toFixed(1) + '" y2="' + yL2.toFixed(1) + '" stroke="#dc2626" stroke-width="2.2"/>';
      for (var m = 0; m < 30; m++) {
        var px = padL + (D.sonTay[m] - 2500) / 3000 * pw;
        var py = padT + ph - (D.haNoi[m] - 2000) / 1600 * ph;
        s += '<circle cx="' + px.toFixed(1) + '" cy="' + py.toFixed(1) + '" r="4" fill="#134074" opacity="0.85"/>';
      }
      s += '<text x="' + (W - padR - 8) + '" y="' + (padT + 18) + '" text-anchor="end" font-size="11" fill="#dc2626" font-weight="700">Y = 0,4904X + 928,33 (r = 0,7626)</text>';
      s += axes('Tương quan Q Hà Nội (Y) theo Q Sơn Tây (X) — 1956–1985 (n = 30)', 'Q Hà Nội (m³/s)');
    } else if (type === 'ch8_ext') {
      s += gridY(1800, 3400, 4);
      var pObs = [], pExt = [];
      for (var e = 0; e < 18; e++) {
        var xe = padL + e / 17 * pw;
        var yHat = 0.4904165 * D.sonTay[30 + e] + 928.3257;
        pExt.push(xe.toFixed(1) + ',' + (padT + ph - (yHat - 1800) / 1600 * ph).toFixed(1));
        if (e < 17) {
          pObs.push(xe.toFixed(1) + ',' + (padT + ph - (D.haNoi[30 + e] - 1800) / 1600 * ph).toFixed(1));
        }
        if ((1986 + e) % 2 === 0) s += '<text x="' + xe.toFixed(1) + '" y="' + (H - padB + 15) + '" text-anchor="middle" font-size="10" fill="#475569">' + (1986 + e) + '</text>';
      }
      s += '<polyline fill="none" stroke="#134074" stroke-width="2.2" points="' + pObs.join(' ') + '"/>';
      s += '<polyline fill="none" stroke="#d97706" stroke-width="2.2" stroke-dasharray="6,3" points="' + pExt.join(' ') + '"/>';
      s += '<text x="' + (W - padR - 4) + '" y="' + (padT + 14) + '" text-anchor="end" font-size="10.5"><tspan fill="#134074" font-weight="700">— Thực đo (σ=359)</tspan> &nbsp; <tspan fill="#d97706" font-weight="700">-- Kéo dài HQ (σ=308, bị co!)</tspan></text>';
      s += axes('Đối chiếu Hà Nội kéo dài bằng hồi quy vs Thực đo (1986–2003)', 'Q (m³/s)');
    } else if (type === 'ch9_qb') {
      s += gridY(1250, 1950, 7);
      for (var qx = 2000; qx <= 2600; qx += 100) {
        var xxq = padL + (qx - 2000) / 600 * pw;
        s += '<line x1="' + xxq.toFixed(1) + '" y1="' + padT + '" x2="' + xxq.toFixed(1) + '" y2="' + (H - padB) + '" stroke="#f1f5f9"/>';
        s += '<text x="' + xxq.toFixed(1) + '" y="' + (H - padB + 15) + '" text-anchor="middle" font-size="10" fill="#475569">' + qx + '</text>';
      }
      var xl1 = padL + (2030 - 2000) / 600 * pw, yl1 = padT + ph - (0.91765 * 2030 - 509.54 - 1250) / 700 * ph;
      var xl2 = padL + (2550 - 2000) / 600 * pw, yl2 = padT + ph - (0.91765 * 2550 - 509.54 - 1250) / 700 * ph;
      s += '<line x1="' + xl1.toFixed(1) + '" y1="' + yl1.toFixed(1) + '" x2="' + xl2.toFixed(1) + '" y2="' + yl2.toFixed(1) + '" stroke="#0d9488" stroke-width="2.2"/>';
      D.quangBinh.forEach(function (st) {
        var sx = padL + (st.X0 - 2000) / 600 * pw;
        var sy = padT + ph - (st.Y0 - 1250) / 700 * ph;
        s += '<circle cx="' + sx.toFixed(1) + '" cy="' + sy.toFixed(1) + '" r="4.5" fill="#dc2626"/>';
        s += '<text x="' + (sx + 6).toFixed(1) + '" y="' + (sy + 3).toFixed(1) + '" font-size="9.5" fill="#0f172a">' + st.name + '</text>';
      });
      s += '<text x="' + (padL + 8) + '" y="' + (padT + 16) + '" font-size="11" fill="#0d9488" font-weight="700">Y₀ = 0,9176·X₀ - 509,54 (r = 0,9177)</text>';
      s += axes('Quan hệ chuẩn dòng chảy Y₀ theo chuẩn mưa X₀ — 9 trạm Quảng Bình', 'Y₀ (mm)');
    } else if (type === 'ch9_mass') {
      var meanST = 3486.7708;
      var sm = 0, arr = [0];
      D.sonTay.forEach(function (v) { sm += v / meanST - 1; arr.push(sm); });
      s += gridY(-1.0, 1.0, 4, function (v) { return v.toFixed(1); });
      var y0Line = padT + ph * 0.5;
      s += '<line x1="' + padL + '" y1="' + y0Line.toFixed(1) + '" x2="' + (W - padR) + '" y2="' + y0Line.toFixed(1) + '" stroke="#64748b" stroke-dasharray="4,3"/>';
      var pm = [];
      for (var mi = 0; mi < arr.length; mi++) {
        var xm = padL + mi / 48 * pw;
        var ym_ = padT + ph - (arr[mi] + 1.0) / 2.0 * ph;
        pm.push(xm.toFixed(1) + ',' + ym_.toFixed(1));
        if (mi % 8 === 0) s += '<text x="' + xm.toFixed(1) + '" y="' + (H - padB + 15) + '" text-anchor="middle" font-size="10" fill="#475569">' + (1955 + mi) + '</text>';
      }
      s += '<polyline fill="none" stroke="#134074" stroke-width="2.2" points="' + pm.join(' ') + '"/>';
      s += axes('Đường lũy tích hiệu số Sₘ = Σ(Kᵢ - 1) — Sơn Tây (1956–2003, S₄₈ = 0)', 'Sₘ');
    }
    s += '</svg>';
    return s;
  }

  // ===== 2. ISOLINE MAP CRITIQUE CASES (12 pure maps, delegated to HydroMapCases) =====
  function renderCaseVisual(renderType, showErrors) {
    if (window.HydroMapCases && typeof window.HydroMapCases.render === 'function') {
      return window.HydroMapCases.render(renderType, !!showErrors);
    }
    return '<p style="text-align:center;color:#b91c1c;padding:16px;">Không tải được mô-đun bản đồ (<code>js/map_cases.js</code>).</p>';
  }

  // ===== 3. INTERACTIVE LAB VISUALIZERS =====
  function drawHazenLab(canvasId, xbar, cv, cs) {
    var el = document.getElementById(canvasId);
    if (!el) return;
    var W = 680, H = 310, padL = 58, padR = 26, padT = 26, padB = 42;
    var pw = W - padL - padR, ph = H - padT - padB;
    var pTicks = [0.001, 0.01, 0.05, 0.2, 0.5, 0.8, 0.95, 0.99, 0.999];
    var pLabels = ['0.1%', '1%', '5%', '20%', '50%', '80%', '95%', '99%', '99.9%'];
    var zMin = -3.3, zMax = 3.3; // x maps -normInv(1-P) so small P is on left!
    function px(pExc) {
      var u = -normInv(1 - pExc); // P=0.001 -> -3.09 (left), P=0.999 -> +3.09 (right)
      return padL + (u - zMin) / (zMax - zMin) * pw;
    }
    var yMin = -0.5 * xbar, yMax = 3.5 * xbar;
    function py(val) {
      var clamped = Math.max(yMin, Math.min(yMax, val));
      return padT + ph - (clamped - yMin) / (yMax - yMin) * ph;
    }
    var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" class="viz-svg">';
    s += '<rect width="' + W + '" height="' + H + '" fill="#fff" rx="8"/>';
    // Negative danger zone
    var yZero = py(0);
    s += '<rect x="' + padL + '" y="' + yZero.toFixed(1) + '" width="' + pw + '" height="' + (padT + ph - yZero).toFixed(1) + '" fill="#fee2e2"/>';
    s += '<text x="' + (padL + 8) + '" y="' + (yZero + 14).toFixed(1) + '" font-size="10" fill="#dc2626" font-weight="600">Vùng giá trị âm (x < 0 — phi vật lý!)</text>';
    // Grid P
    pTicks.forEach(function (p, i) {
      var x = px(p);
      s += '<line x1="' + x.toFixed(1) + '" y1="' + padT + '" x2="' + x.toFixed(1) + '" y2="' + (H - padB) + '" stroke="' + (p === 0.5 ? '#94a3b8' : '#e2e8f0') + '" stroke-dasharray="' + (p === 0.5 ? '4,3' : '') + '"/>';
      s += '<text x="' + x.toFixed(1) + '" y="' + (H - padB + 15) + '" text-anchor="middle" font-size="9.5" fill="#475569">' + pLabels[i] + '</text>';
    });
    // Grid Y
    for (var yi = 0; yi <= 4; yi++) {
      var v = yMin + (yMax - yMin) * yi / 4;
      var y = py(v);
      s += '<line x1="' + padL + '" y1="' + y.toFixed(1) + '" x2="' + (W - padR) + '" y2="' + y.toFixed(1) + '" stroke="#e2e8f0"/>';
      s += '<text x="' + (padL - 6) + '" y="' + (y + 3.5).toFixed(1) + '" text-anchor="end" font-size="10" fill="#475569">' + Math.round(v) + '</text>';
    }
    // Reference Normal (Cs = 0)
    var ptsN = [], ptsP3 = [];
    var ps = [0.0008, 0.001, 0.002, 0.005, 0.01, 0.02, 0.05, 0.1, 0.2, 0.35, 0.5, 0.65, 0.8, 0.9, 0.95, 0.98, 0.99, 0.995, 0.998, 0.999];
    ps.forEach(function (p) {
      var z = normInv(1 - p);
      ptsN.push(px(p).toFixed(1) + ',' + py(xbar * (1 + cv * z)).toFixed(1));
      var phi = p3Phi(cs, p);
      var xp = xbar * (1 + cv * phi);
      if (cs > 0.01) {
        var xmin = xbar * (1 - 2 * cv / cs);
        if (xp < xmin) xp = xmin;
      }
      ptsP3.push(px(p).toFixed(1) + ',' + py(xp).toFixed(1));
    });
    s += '<polyline fill="none" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="6,4" points="' + ptsN.join(' ') + '"/>';
    s += '<polyline fill="none" stroke="#0d9488" stroke-width="3" points="' + ptsP3.join(' ') + '"/>';
    s += '<line x1="' + padL + '" y1="' + padT + '" x2="' + padL + '" y2="' + (H - padB) + '" stroke="#0f172a"/>';
    s += '<line x1="' + padL + '" y1="' + (H - padB) + '" x2="' + (W - padR) + '" y2="' + (H - padB) + '" stroke="#0f172a"/>';
    s += '<text x="' + (W / 2) + '" y="' + (H - 8) + '" text-anchor="middle" font-size="10.5" fill="#334155">Tần suất vượt P (%) trên thang giấy Hazen (giãn rộng 2 đầu)</text>';
    s += '<text x="' + (W - padR - 4) + '" y="17" text-anchor="end" font-size="10.5"><tspan fill="#0d9488" font-weight="700">— P.III (hiện tại)</tspan> &nbsp; <tspan fill="#64748b">-- Chuẩn (Cs = 0)</tspan></text>';
    s += '</svg>';
    el.innerHTML = s;
  }

  function drawTTestLab(canvasId, alpha, tObs) {
    var el = document.getElementById(canvasId);
    if (!el) return;
    var W = 640, H = 240, padL = 36, padR = 36, padT = 24, padB = 36;
    var pw = W - padL - padR, ph = H - padT - padB;
    var tCrit = normInv(1 - alpha / 2);
    var xMin = -4.2, xMax = 4.2;
    function px(z) { return padL + (z - xMin) / (xMax - xMin) * pw; }
    function py(d) { return padT + ph - d / 0.43 * ph; }

    var areaL = [px(xMin).toFixed(1) + ',' + (H - padB)], areaR = [px(tCrit).toFixed(1) + ',' + (H - padB)], areaM = [px(-tCrit).toFixed(1) + ',' + (H - padB)];
    var curve = [];
    for (var i = 0; i <= 160; i++) {
      var z = xMin + (xMax - xMin) * i / 160;
      var d = normPdf(z);
      var pt = px(z).toFixed(1) + ',' + py(d).toFixed(1);
      curve.push(pt);
      if (z <= -tCrit) areaL.push(pt);
      if (z >= -tCrit && z <= tCrit) areaM.push(pt);
      if (z >= tCrit) areaR.push(pt);
    }
    areaL.push(px(-tCrit).toFixed(1) + ',' + (H - padB));
    areaM.push(px(tCrit).toFixed(1) + ',' + (H - padB));
    areaR.push(px(xMax).toFixed(1) + ',' + (H - padB));

    var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" class="viz-svg">';
    s += '<rect width="' + W + '" height="' + H + '" fill="#fff" rx="8"/>';
    s += '<polygon points="' + areaM.join(' ') + '" fill="#d1fae5"/>';
    s += '<polygon points="' + areaL.join(' ') + '" fill="#fecaca"/>';
    s += '<polygon points="' + areaR.join(' ') + '" fill="#fecaca"/>';
    s += '<polyline fill="none" stroke="#0f172a" stroke-width="2.2" points="' + curve.join(' ') + '"/>';
    s += '<line x1="' + px(-tCrit).toFixed(1) + '" y1="' + padT + '" x2="' + px(-tCrit).toFixed(1) + '" y2="' + (H - padB) + '" stroke="#dc2626" stroke-dasharray="4,3"/>';
    s += '<line x1="' + px(tCrit).toFixed(1) + '" y1="' + padT + '" x2="' + px(tCrit).toFixed(1) + '" y2="' + (H - padB) + '" stroke="#dc2626" stroke-dasharray="4,3"/>';
    var xObs = px(Math.max(xMin, Math.min(xMax, tObs)));
    var reject = Math.abs(tObs) > tCrit;
    s += '<line x1="' + xObs.toFixed(1) + '" y1="' + padT + '" x2="' + xObs.toFixed(1) + '" y2="' + (H - padB) + '" stroke="' + (reject ? '#b91c1c' : '#047857') + '" stroke-width="3"/>';
    s += '<circle cx="' + xObs.toFixed(1) + '" cy="' + (H - padB) + '" r="5.5" fill="' + (reject ? '#b91c1c' : '#047857') + '"/>';
    s += '<text x="' + xObs.toFixed(1) + '" y="' + (padT - 6) + '" text-anchor="middle" font-size="11" font-weight="700" fill="' + (reject ? '#b91c1c' : '#047857') + '">t = ' + tObs.toFixed(2) + '</text>';
    s += '<line x1="' + padL + '" y1="' + (H - padB) + '" x2="' + (W - padR) + '" y2="' + (H - padB) + '" stroke="#0f172a"/>';
    s += '<text x="' + px(0) + '" y="' + (H - padB - 26) + '" text-anchor="middle" font-size="11" fill="#065f46" font-weight="700">Miền tin cậy β = ' + ((1 - alpha) * 100).toFixed(0) + '%</text>';
    s += '<text x="' + px(tCrit) + '" y="' + (H - padB + 15) + '" text-anchor="middle" font-size="10" fill="#dc2626">+' + tCrit.toFixed(2) + '</text>';
    s += '<text x="' + px(-tCrit) + '" y="' + (H - padB + 15) + '" text-anchor="middle" font-size="10" fill="#dc2626">-' + tCrit.toFixed(2) + '</text>';
    s += '<text x="' + px(0) + '" y="' + (H - padB + 15) + '" text-anchor="middle" font-size="10">0</text>';
    s += '</svg>';
    el.innerHTML = s;
    return { tCrit: tCrit, reject: reject };
  }

  function drawRegLab(canvasId, r) {
    var el = document.getElementById(canvasId);
    if (!el) return;
    var W = 500, H = 290, cx = 250, cy = 148, sc = 42;
    var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" class="viz-svg">';
    s += '<rect width="' + W + '" height="' + H + '" fill="#fff" rx="8"/>';
    s += '<line x1="40" y1="' + cy + '" x2="460" y2="' + cy + '" stroke="#cbd5e1"/>';
    s += '<line x1="' + cx + '" y1="22" x2="' + cx + '" y2="270" stroke="#cbd5e1"/>';
    // Deterministic cloud with correlation r (standardized)
    var s2 = Math.sqrt(Math.max(0, 1 - r * r));
    for (var i = 0; i < 65; i++) {
      var u1 = Math.sin(i * 12.9898) * 43758.5453; u1 -= Math.floor(u1);
      var u2 = Math.sin((i + 71) * 78.233) * 43758.5453; u2 -= Math.floor(u2);
      var z1 = normInv(0.03 + 0.94 * u1);
      var z2 = normInv(0.03 + 0.94 * u2);
      var zx = z1, zy = r * z1 + s2 * z2;
      s += '<circle cx="' + (cx + zx * sc).toFixed(1) + '" cy="' + (cy - zy * sc).toFixed(1) + '" r="3.2" fill="#64748b" opacity="0.55"/>';
    }
    // Correlation line (y = ±x)
    var sgn = r >= 0 ? 1 : -1;
    s += '<line x1="' + (cx - 2.8 * sc) + '" y1="' + (cy + sgn * 2.8 * sc) + '" x2="' + (cx + 2.8 * sc) + '" y2="' + (cy - sgn * 2.8 * sc) + '" stroke="#0d9488" stroke-width="2" stroke-dasharray="6,4"/>';
    // y on x: y = r*x
    s += '<line x1="' + (cx - 2.8 * sc) + '" y1="' + (cy + r * 2.8 * sc) + '" x2="' + (cx + 2.8 * sc) + '" y2="' + (cy - r * 2.8 * sc) + '" stroke="#dc2626" stroke-width="2.6"/>';
    // x on y: x = r*y
    s += '<line x1="' + (cx - r * 2.8 * sc) + '" y1="' + (cy + 2.8 * sc) + '" x2="' + (cx + r * 2.8 * sc) + '" y2="' + (cy - 2.8 * sc) + '" stroke="#1d4ed8" stroke-width="2.6"/>';
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="4.5" fill="#0f172a"/>';
    s += '<text x="488" y="18" text-anchor="end" font-size="10.5"><tspan fill="#dc2626" font-weight="700">— y theo x</tspan> &nbsp; <tspan fill="#1d4ed8" font-weight="700">— x theo y</tspan> &nbsp; <tspan fill="#0d9488" font-weight="700">-- Đường tương quan</tspan></text>';
    s += '<text x="' + (cx + 8) + '" y="' + (cy - 8) + '" font-size="10" fill="#0f172a">(x̄, ȳ)</text>';
    s += '</svg>';
    el.innerHTML = s;
  }

  function drawMassLab(canvasId, startYear, endYear) {
    var el = document.getElementById(canvasId);
    if (!el) return null;
    var D = window.HYDRO_DATA;
    var mean = 3486.770833;
    var sm = [0]; // sm[0] = end of 1955 (before 1956), sm[i] = end of 1955+i
    var acc = 0;
    D.sonTay.forEach(function (v) { acc += v / mean - 1; sm.push(acc); });
    if (endYear <= startYear) endYear = startYear + 1;
    var i1 = startYear - 1956; // S_d = sm[i1] (before startYear)
    var i2 = endYear - 1955;   // S_c = sm[i2] (through endYear)
    var nLen = endYear - startYear + 1;
    var sd = sm[i1], sc_ = sm[i2];
    var dcp = (sc_ - sd) / nLen;
    var kcp = 1 + dcp;

    var W = 680, H = 260, padL = 52, padR = 24, padT = 24, padB = 36;
    var pw = W - padL - padR, ph = H - padT - padB;
    function px(idx) { return padL + idx / 48 * pw; }
    function py(v) { return padT + ph - (v + 1.0) / 2.0 * ph; }

    var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" class="viz-svg">';
    s += '<rect width="' + W + '" height="' + H + '" fill="#fff" rx="8"/>';
    s += '<rect x="' + px(i1).toFixed(1) + '" y="' + padT + '" width="' + (px(i2) - px(i1)).toFixed(1) + '" height="' + ph + '" fill="#e0f2fe" opacity="0.7"/>';
    for (var gv = -1; gv <= 1; gv += 0.5) {
      s += '<line x1="' + padL + '" y1="' + py(gv).toFixed(1) + '" x2="' + (W - padR) + '" y2="' + py(gv).toFixed(1) + '" stroke="' + (gv === 0 ? '#64748b' : '#e2e8f0') + '" stroke-dasharray="' + (gv === 0 ? '4,3' : '') + '"/>';
      s += '<text x="' + (padL - 6) + '" y="' + (py(gv) + 4).toFixed(1) + '" text-anchor="end" font-size="10">' + gv.toFixed(1) + '</text>';
    }
    var pts = [];
    for (var i = 0; i <= 48; i++) {
      pts.push(px(i).toFixed(1) + ',' + py(sm[i]).toFixed(1));
      if (i % 6 === 0) s += '<text x="' + px(i).toFixed(1) + '" y="' + (H - padB + 15) + '" text-anchor="middle" font-size="10">' + (1955 + i) + '</text>';
    }
    s += '<polyline fill="none" stroke="#134074" stroke-width="2.2" points="' + pts.join(' ') + '"/>';
    // Chord
    s += '<line x1="' + px(i1).toFixed(1) + '" y1="' + py(sd).toFixed(1) + '" x2="' + px(i2).toFixed(1) + '" y2="' + py(sc_).toFixed(1) + '" stroke="#dc2626" stroke-width="2.6" stroke-dasharray="6,3"/>';
    s += '<circle cx="' + px(i1).toFixed(1) + '" cy="' + py(sd).toFixed(1) + '" r="5" fill="#dc2626"/>';
    s += '<circle cx="' + px(i2).toFixed(1) + '" cy="' + py(sc_).toFixed(1) + '" r="5" fill="#dc2626"/>';
    s += '<line x1="' + padL + '" y1="' + padT + '" x2="' + padL + '" y2="' + (H - padB) + '" stroke="#0f172a"/>';
    s += '<line x1="' + padL + '" y1="' + (H - padB) + '" x2="' + (W - padR) + '" y2="' + (H - padB) + '" stroke="#0f172a"/>';
    s += '</svg>';
    el.innerHTML = s;
    return { nLen: nLen, sd: sd, sc: sc_, dcp: dcp, kcp: kcp };
  }

  function drawFloodLab(canvasId, rainPeak, kStable, wetness) {
    var el = document.getElementById(canvasId);
    if (!el) return null;
    var W = 640, H = 250, padL = 52, padR = 24, padT = 24, padB = 36;
    var pw = W - padL - padR, ph = H - padT - padB;
    var T = 12, steps = 120, yMax = 120;
    function px(t) { return padL + t / T * pw; }
    function py(v) { return padT + ph - Math.min(yMax, v) / yMax * ph; }
    // Bell-shaped rain storm peaking at t=4.5
    var k0 = kStable + (1 - wetness) * 45;
    var rainPts = [], infPts = [], excessPolyTop = [], excessPolyBot = [];
    var totalRain = 0, totalExcess = 0, t1 = null, t2 = null;
    var dt = T / steps;
    for (var i = 0; i <= steps; i++) {
      var t = i * dt;
      var a = rainPeak * Math.exp(-Math.pow((t - 4.5) / 2.2, 2));
      var kt = kStable + (k0 - kStable) * Math.exp(-0.55 * t);
      totalRain += a * dt;
      rainPts.push(px(t).toFixed(1) + ',' + py(a).toFixed(1));
      infPts.push(px(t).toFixed(1) + ',' + py(kt).toFixed(1));
      if (a > kt) {
        if (t1 === null) t1 = t;
        t2 = t;
        totalExcess += (a - kt) * dt;
        excessPolyTop.push(px(t).toFixed(1) + ',' + py(a).toFixed(1));
        excessPolyBot.unshift(px(t).toFixed(1) + ',' + py(kt).toFixed(1));
      }
    }
    var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" class="viz-svg">';
    s += '<rect width="' + W + '" height="' + H + '" fill="#fff" rx="8"/>';
    for (var gv = 0; gv <= 120; gv += 30) {
      s += '<line x1="' + padL + '" y1="' + py(gv).toFixed(1) + '" x2="' + (W - padR) + '" y2="' + py(gv).toFixed(1) + '" stroke="#e2e8f0"/>';
      s += '<text x="' + (padL - 6) + '" y="' + (py(gv) + 4).toFixed(1) + '" text-anchor="end" font-size="10">' + gv + '</text>';
    }
    if (excessPolyTop.length > 1) {
      s += '<polygon points="' + excessPolyTop.concat(excessPolyBot).join(' ') + '" fill="#38bdf8" opacity="0.5"/>';
      s += '<line x1="' + px(t1).toFixed(1) + '" y1="' + padT + '" x2="' + px(t1).toFixed(1) + '" y2="' + (H - padB) + '" stroke="#0284c7" stroke-dasharray="4,3"/>';
      s += '<line x1="' + px(t2).toFixed(1) + '" y1="' + padT + '" x2="' + px(t2).toFixed(1) + '" y2="' + (H - padB) + '" stroke="#0284c7" stroke-dasharray="4,3"/>';
      s += '<text x="' + px(t1).toFixed(1) + '" y="' + (H - padB + 15) + '" text-anchor="middle" font-size="10" fill="#0284c7" font-weight="700">t₁=' + t1.toFixed(1) + 'h</text>';
      s += '<text x="' + px(t2).toFixed(1) + '" y="' + (H - padB + 15) + '" text-anchor="middle" font-size="10" fill="#0284c7" font-weight="700">t₂=' + t2.toFixed(1) + 'h</text>';
      s += '<text x="' + px(4.5).toFixed(1) + '" y="' + py((rainPeak + kStable) * 0.55).toFixed(1) + '" text-anchor="middle" font-size="11" font-weight="700" fill="#0c4a6e">Dòng mặt Y_Tcn</text>';
    }
    s += '<polyline fill="none" stroke="#1d4ed8" stroke-width="2.5" points="' + rainPts.join(' ') + '"/>';
    s += '<polyline fill="none" stroke="#d97706" stroke-width="2.5" stroke-dasharray="6,3" points="' + infPts.join(' ') + '"/>';
    s += '<line x1="' + padL + '" y1="' + padT + '" x2="' + padL + '" y2="' + (H - padB) + '" stroke="#0f172a"/>';
    s += '<line x1="' + padL + '" y1="' + (H - padB) + '" x2="' + (W - padR) + '" y2="' + (H - padB) + '" stroke="#0f172a"/>';
    s += '<text x="' + (W - padR - 4) + '" y="16" text-anchor="end" font-size="10.5"><tspan fill="#1d4ed8" font-weight="700">— Cường độ mưa a(t)</tspan> &nbsp; <tspan fill="#d97706" font-weight="700">-- Cường độ thấm K(t)</tspan></text>';
    s += '<text x="15" y="' + (H / 2) + '" text-anchor="middle" font-size="10" transform="rotate(-90 15 ' + (H / 2) + ')">mm/giờ</text>';
    s += '</svg>';
    el.innerHTML = s;
    return { totalRain: totalRain, totalExcess: totalExcess, tcn: (t1 !== null ? t2 - t1 : 0), eta: totalRain > 0 ? totalExcess / totalRain : 0 };
  }

  return {
    renderExcelChart: renderExcelChart,
    renderCaseVisual: renderCaseVisual,
    drawHazenLab: drawHazenLab,
    drawTTestLab: drawTTestLab,
    drawRegLab: drawRegLab,
    drawMassLab: drawMassLab,
    drawFloodLab: drawFloodLab
  };
})();
