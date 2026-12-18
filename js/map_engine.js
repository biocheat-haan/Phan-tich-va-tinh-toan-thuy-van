/* ==========================================================================
   GIS / MapInfo-style Hydrological Isoline Map Engine (ES2015-safe)
   Styled after PTTV_Ch9.pdf slides 22–23 (Quảng Bình isohyet/isopleth maps)
   ========================================================================== */
window.HydroMapEngine = (function () {
  'use strict';

  function esc(s) {
    return String(s === undefined || s === null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // Deterministic pseudo-random for organic river twigs
  function rng(seed) {
    var x = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
    return x - Math.floor(x);
  }

  // Handcrafted organic Vietnamese province/basin outlines in normalized [0..100, 0..100]
  // (x: left->right = West->East, y: top->bottom = North->South)
  var SHAPES = {
    // NW-SE coastal province (Hà Tĩnh / Nghệ An style)
    btb: {
      poly: [
        [20, 8], [26, 5], [31, 9], [36, 7], [42, 11], [47, 15], [53, 18],
        [56, 23], [59, 28], [64, 33], [67, 40], [71, 47], [76, 54], [81, 61],
        [86, 68], [90, 75], [87, 80], [82, 84], [78, 89], [74, 93], [68, 91],
        [63, 86], [58, 83], [54, 77], [49, 73], [44, 68], [39, 64], [35, 58],
        [30, 53], [26, 47], [21, 42], [17, 36], [14, 29], [11, 22], [13, 15], [17, 11]
      ],
      rivers: [
        [[24, 15], [33, 21], [42, 26], [51, 30], [61, 32]],
        [[18, 28], [27, 30], [36, 30], [45, 29], [52, 30]],
        [[28, 12], [32, 17], [37, 23]],
        [[29, 44], [39, 46], [50, 48], [61, 49], [70, 47]],
        [[37, 56], [47, 57], [56, 55], [64, 51]],
        [[47, 67], [57, 69], [68, 70], [78, 70], [86, 69]],
        [[56, 79], [66, 80], [75, 78], [82, 74]],
        [[63, 86], [71, 84], [77, 80]]
      ],
      seaPoly: [[42, 0], [100, 0], [100, 100], [74, 100], [74, 93], [78, 89], [82, 84], [87, 80], [90, 75], [86, 68], [81, 61], [76, 54], [71, 47], [67, 40], [64, 33], [59, 28], [56, 23], [53, 18], [47, 15], [42, 11]],
      neighbors: [
        { x: 14, y: 7, text: 'TỈNH THANH HÓA', rot: 0, sz: 10 },
        { x: 24, y: 61, text: 'NƯỚC CHDCND LÀO', rot: 46, sz: 10 },
        { x: 85, y: 40, text: 'BIỂN ĐÔNG', rot: 0, sz: 10.5, sea: true },
        { x: 88, y: 90, text: 'TỈNH QUẢNG BÌNH', rot: -38, sz: 9.5 }
      ]
    },
    // Broad coastal province with curved bay (Quảng Nam / Quảng Ngãi style)
    ntb: {
      poly: [
        [24, 10], [34, 8], [44, 10], [54, 9], [63, 13], [71, 16], [76, 22],
        [75, 29], [77, 37], [81, 45], [85, 53], [88, 62], [86, 71], [82, 79],
        [76, 86], [68, 91], [58, 93], [48, 91], [38, 88], [30, 82], [23, 74],
        [18, 64], [15, 53], [14, 42], [16, 31], [18, 20]
      ],
      rivers: [
        [[25, 22], [38, 25], [51, 27], [64, 29], [75, 29]],
        [[38, 14], [46, 20], [53, 27]],
        [[20, 44], [34, 47], [49, 49], [64, 51], [79, 52], [85, 53]],
        [[28, 35], [39, 41], [49, 49]],
        [[26, 61], [39, 60], [51, 56], [62, 52]],
        [[35, 76], [49, 77], [63, 76], [76, 74], [84, 72]],
        [[48, 87], [59, 83], [69, 79]]
      ],
      seaPoly: [[63, 0], [100, 0], [100, 100], [68, 100], [68, 91], [76, 86], [82, 79], [86, 71], [88, 62], [85, 53], [81, 45], [77, 37], [75, 29], [76, 22], [71, 16], [63, 13]],
      neighbors: [
        { x: 40, y: 5, text: 'TỈNH THỪA THIÊN HUẾ', rot: 0, sz: 9.5 },
        { x: 9, y: 52, text: 'TỈNH KON TUM', rot: -78, sz: 9.5 },
        { x: 91, y: 40, text: 'BIỂN ĐÔNG', rot: 0, sz: 10.5, sea: true },
        { x: 86, y: 90, text: 'TỈNH BÌNH ĐỊNH', rot: -35, sz: 9.5 }
      ]
    },
    // Inland mountain-to-piedmont basin (Sông Mã / Sông Lô style)
    basin: {
      poly: [
        [20, 14], [30, 9], [42, 8], [55, 10], [67, 15], [77, 23], [85, 34],
        [89, 46], [86, 58], [79, 69], [70, 78], [58, 85], [46, 89], [34, 86],
        [24, 78], [16, 67], [12, 54], [11, 40], [14, 26]
      ],
      rivers: [
        [[19, 32], [32, 39], [46, 46], [61, 50], [75, 51], [87, 50]],
        [[34, 15], [41, 27], [47, 38], [52, 47]],
        [[55, 16], [59, 29], [63, 41], [66, 50]],
        [[21, 58], [34, 57], [47, 54], [58, 51]],
        [[35, 77], [47, 71], [58, 63], [67, 55]],
        [[55, 81], [64, 71], [72, 60]]
      ],
      seaPoly: null,
      neighbors: [
        { x: 48, y: 5, text: 'LƯU VỰC SÔNG HỒNG', rot: 0, sz: 9.5 },
        { x: 8, y: 52, text: 'BIÊN GIỚI LÀO', rot: -76, sz: 9.5 },
        { x: 92, y: 50, text: 'HẠ LƯU', rot: 0, sz: 9.5 },
        { x: 78, y: 84, text: 'ĐỒNG BẰNG', rot: -32, sz: 9.5 }
      ]
    },
    // Twin-slope province split by high ridge (Quảng Trị / Thừa Thiên Huế style)
    tth: {
      poly: [
        [28, 8], [38, 11], [48, 16], [58, 22], [68, 29], [77, 38], [85, 48],
        [91, 59], [89, 69], [82, 77], [73, 84], [62, 88], [50, 90], [39, 86],
        [30, 79], [22, 70], [16, 59], [13, 47], [15, 34], [19, 22], [23, 13]
      ],
      rivers: [
        [[22, 26], [33, 30], [45, 33], [57, 34], [69, 33]],
        [[19, 48], [32, 50], [47, 52], [62, 54], [77, 55], [88, 56]],
        [[29, 66], [42, 65], [55, 62], [68, 58]],
        [[41, 80], [54, 78], [67, 74], [78, 70], [87, 66]],
        [[30, 16], [37, 23], [44, 32]]
      ],
      seaPoly: [[28, 0], [100, 0], [100, 100], [82, 100], [82, 77], [89, 69], [91, 59], [85, 48], [77, 38], [68, 29], [58, 22], [48, 16], [38, 11], [28, 8]],
      neighbors: [
        { x: 18, y: 8, text: 'TỈNH QUẢNG BÌNH', rot: 0, sz: 9.5 },
        { x: 18, y: 78, text: 'NƯỚC CHDCND LÀO', rot: 42, sz: 9.5 },
        { x: 82, y: 26, text: 'BIỂN ĐÔNG', rot: 0, sz: 10.5, sea: true },
        { x: 82, y: 90, text: 'TP. ĐÀ NẴNG', rot: -28, sz: 9.5 }
      ]
    }
  };

  // Point-in-polygon (ray casting) in normalized coords
  function pointInPoly(x, y, poly) {
    var inside = false;
    for (var i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      var xi = poly[i][0], yi = poly[i][1];
      var xj = poly[j][0], yj = poly[j][1];
      var intersect = ((yi > y) !== (yj > y)) && (x < (xj - xi) * (y - yi) / (yj - yi + 1e-9) + xi);
      if (intersect) inside = !inside;
    }
    return inside;
  }

  // Marching squares for a single contour level -> array of stitched polylines [[x,y],...]
  function extractContours(grid, nx, ny, x0, y0, dx, dy, level) {
    var segs = [];
    function interp(x1, y1, v1, x2, y2, v2) {
      var d = v2 - v1;
      var t = Math.abs(d) < 1e-9 ? 0.5 : (level - v1) / d;
      if (t < 0) t = 0;
      if (t > 1) t = 1;
      return [x1 + t * (x2 - x1), y1 + t * (y2 - y1)];
    }
    for (var j = 0; j < ny - 1; j++) {
      var py = y0 + j * dy;
      for (var i = 0; i < nx - 1; i++) {
        var px = x0 + i * dx;
        var vTL = grid[j][i];
        var vTR = grid[j][i + 1];
        var vBR = grid[j + 1][i + 1];
        var vBL = grid[j + 1][i];
        var idx = (vTL >= level ? 8 : 0) | (vTR >= level ? 4 : 0) | (vBR >= level ? 2 : 0) | (vBL >= level ? 1 : 0);
        if (idx === 0 || idx === 15) continue;
        var eT = null, eR = null, eB = null, eL = null;
        if ((vTL >= level) !== (vTR >= level)) eT = interp(px, py, vTL, px + dx, py, vTR);
        if ((vTR >= level) !== (vBR >= level)) eR = interp(px + dx, py, vTR, px + dx, py + dy, vBR);
        if ((vBL >= level) !== (vBR >= level)) eB = interp(px, py + dy, vBL, px + dx, py + dy, vBR);
        if ((vTL >= level) !== (vBL >= level)) eL = interp(px, py, vTL, px, py + dy, vBL);
        if (idx === 1 || idx === 14) segs.push([eL, eB]);
        else if (idx === 2 || idx === 13) segs.push([eB, eR]);
        else if (idx === 3 || idx === 12) segs.push([eL, eR]);
        else if (idx === 4 || idx === 11) segs.push([eT, eR]);
        else if (idx === 6 || idx === 9) segs.push([eT, eB]);
        else if (idx === 7 || idx === 8) segs.push([eL, eT]);
        else if (idx === 5) {
          var avg5 = (vTL + vTR + vBR + vBL) * 0.25;
          if (avg5 >= level) { segs.push([eL, eT]); segs.push([eB, eR]); }
          else { segs.push([eL, eB]); segs.push([eT, eR]); }
        } else if (idx === 10) {
          var avg10 = (vTL + vTR + vBR + vBL) * 0.25;
          if (avg10 >= level) { segs.push([eL, eB]); segs.push([eT, eR]); }
          else { segs.push([eL, eT]); segs.push([eB, eR]); }
        }
      }
    }
    // Stitch segments into polylines
    var eps = 0.08;
    function near(a, b) { return Math.abs(a[0] - b[0]) < eps && Math.abs(a[1] - b[1]) < eps; }
    var used = new Array(segs.length);
    var lines = [];
    for (var s = 0; s < segs.length; s++) {
      if (used[s]) continue;
      used[s] = true;
      var chain = [segs[s][0], segs[s][1]];
      var grew = true;
      while (grew) {
        grew = false;
        for (var k = 0; k < segs.length; k++) {
          if (used[k]) continue;
          var sg = segs[k];
          if (near(chain[chain.length - 1], sg[0])) { chain.push(sg[1]); used[k] = true; grew = true; }
          else if (near(chain[chain.length - 1], sg[1])) { chain.push(sg[0]); used[k] = true; grew = true; }
          else if (near(chain[0], sg[1])) { chain.unshift(sg[0]); used[k] = true; grew = true; }
          else if (near(chain[0], sg[0])) { chain.unshift(sg[1]); used[k] = true; grew = true; }
        }
      }
      if (chain.length >= 2) lines.push(chain);
    }
    return lines;
  }

  // Generate smooth river network with organic tributaries
  function buildRiversSvg(shape, mx, my, mw, mh) {
    var out = '';
    var tx = function (u) { return (mx + u * mw / 100).toFixed(1); };
    var ty = function (v) { return (my + v * mh / 100).toFixed(1); };
    shape.rivers.forEach(function (rv, ri) {
      var pts = [];
      for (var i = 0; i < rv.length; i++) {
        pts.push(tx(rv[i][0]) + ',' + ty(rv[i][1]));
        if (i < rv.length - 1) {
          var mxp = (rv[i][0] + rv[i + 1][0]) * 0.5 + (rng(ri * 19 + i) - 0.5) * 1.8;
          var myp = (rv[i][1] + rv[i + 1][1]) * 0.5 + (rng(ri * 31 + i) - 0.5) * 1.8;
          pts.push(tx(mxp) + ',' + ty(myp));
        }
      }
      out += '<polyline fill="none" stroke="#8595a6" stroke-width="' + (ri % 2 === 0 ? '1.25' : '0.95') + '" stroke-linecap="round" stroke-linejoin="round" points="' + pts.join(' ') + '"/>';
      // Small dendritic twigs
      for (var j = 1; j < rv.length - 1; j++) {
        var bx = rv[j][0], by = rv[j][1];
        for (var side = -1; side <= 1; side += 2) {
          var r1 = rng(ri * 53 + j * 11 + side);
          var r2 = rng(ri * 71 + j * 17 + side);
          var len = 3.2 + r1 * 4.5;
          var ang = Math.atan2(rv[j - 1][1] - by, rv[j - 1][0] - bx) + side * (0.55 + r2 * 0.45);
          var ex = bx + Math.cos(ang) * len;
          var ey = by + Math.sin(ang) * len;
          var kx = (bx + ex) * 0.5 + (r1 - 0.5) * 1.4;
          var ky = (by + ey) * 0.5 + (r2 - 0.5) * 1.4;
          out += '<polyline fill="none" stroke="#a0aebc" stroke-width="0.65" points="' + tx(bx) + ',' + ty(by) + ' ' + tx(kx) + ',' + ty(ky) + ' ' + tx(ex) + ',' + ty(ey) + '"/>';
        }
      }
    });
    return out;
  }

  // Draw a single MapInfo-style map inside a sub-rectangle of an SVG
  var clipCounter = 0;
  function renderPanel(cfg, ox, oy, W, H, showErrors) {
    clipCounter++;
    var clipId = 'hm_clip_' + clipCounter;
    var polyClipId = 'hm_pclip_' + clipCounter;
    var shape = SHAPES[cfg.shape || 'btb'];
    var hasTitle = !!cfg.title;
    var topPad = hasTitle ? 48 : 22;
    var botPad = 24;
    var sidePad = 28;
    var mx = ox + sidePad;
    var my = oy + topPad;
    var mw = W - sidePad * 2;
    var mh = H - topPad - botPad;
    var tx = function (u) { return mx + u * mw / 100; };
    var ty = function (v) { return my + v * mh / 100; };

    var s = '';
    // Outer white paper sheet
    s += '<rect x="' + ox + '" y="' + oy + '" width="' + W + '" height="' + H + '" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>';

    // Title (optional — omitted when testing missing title!)
    if (hasTitle) {
      s += '<text x="' + (ox + W / 2).toFixed(1) + '" y="' + (oy + 19) + '" text-anchor="middle" font-size="' + (cfg.titleSize || 12) + '" font-weight="800" fill="#0b2545">' + esc(cfg.title) + '</text>';
      if (cfg.subtitle) {
        s += '<text x="' + (ox + W / 2).toFixed(1) + '" y="' + (oy + 34) + '" text-anchor="middle" font-size="10.2" font-weight="600" fill="#334155">' + esc(cfg.subtitle) + '</text>';
      }
    }

    // Clip paths
    var polyPts = shape.poly.map(function (p) { return tx(p[0]).toFixed(1) + ',' + ty(p[1]).toFixed(1); }).join(' ');
    s += '<defs>';
    s += '<clipPath id="' + clipId + '"><rect x="' + mx + '" y="' + my + '" width="' + mw + '" height="' + mh + '"/></clipPath>';
    s += '<clipPath id="' + polyClipId + '"><polygon points="' + polyPts + '"/></clipPath>';
    s += '</defs>';

    // Inside map frame
    s += '<g clip-path="url(#' + clipId + ')">';
    s += '<rect x="' + mx + '" y="' + my + '" width="' + mw + '" height="' + mh + '" fill="#ffffff"/>';

    // Subtle sea tint (optional, very light like atlas/MapInfo)
    if (shape.seaPoly && cfg.seaTint !== false) {
      var seaPts = shape.seaPoly.map(function (p) { return tx(p[0]).toFixed(1) + ',' + ty(p[1]).toFixed(1); }).join(' ');
      s += '<polygon points="' + seaPts + '" fill="#f2f8fc"/>';
    }

    // Soft pink/peach halo outside province border (signature of PTTV_Ch9 slides 22-23!)
    s += '<polygon points="' + polyPts + '" fill="#ffffff" stroke="#fbd5c2" stroke-width="11" stroke-linejoin="round"/>';
    s += '<polygon points="' + polyPts + '" fill="#ffffff" stroke="#475569" stroke-width="1.2" stroke-linejoin="round"/>';

    // Optional terrain hill-zone shading inside polygon
    s += '<g clip-path="url(#' + polyClipId + ')">';
    if (cfg.highZone) {
      var hz = cfg.highZone;
      s += '<ellipse cx="' + tx(hz.x).toFixed(1) + '" cy="' + ty(hz.y).toFixed(1) + '" rx="' + (hz.rx * mw / 100).toFixed(1) + '" ry="' + (hz.ry * mh / 100).toFixed(1) + '" fill="#f1f5e8" opacity="0.7"/>';
    }
    if (cfg.terrainNote) {
      cfg.terrainNote.forEach(function (tn) {
        s += '<text x="' + tx(tn.x).toFixed(1) + '" y="' + ty(tn.y).toFixed(1) + '" font-size="8.8" fill="#64748b" font-style="italic" font-weight="600" text-anchor="middle">' + esc(tn.text) + '</text>';
      });
    }

    // River network
    s += buildRiversSvg(shape, mx, my, mw, mh);

    // Marching-squares isolines
    var nx = 52, ny = 44;
    var dx = 104 / (nx - 1), dy = 104 / (ny - 1);
    var grid = [];
    for (var j = 0; j < ny; j++) {
      var row = [];
      var vv = -2 + j * dy;
      for (var i = 0; i < nx; i++) {
        var uu = -2 + i * dx;
        row.push(cfg.field(uu, vv));
      }
      grid.push(row);
    }

    var skip = cfg.skipLevels || [];
    var hideLbl = cfg.hideLabelLevels || [];
    var lblOver = cfg.labelOverrides || {};
    var deadEnds = cfg.deadEndLevels || {}; // { level: fractionKeep }
    var noHalo = !!cfg.noHaloLabels;
    var labelBoxes = [];

    (cfg.levels || []).forEach(function (lv) {
      if (skip.indexOf(lv) !== -1) return;
      var chains = extractContours(grid, nx, ny, -2, -2, dx, dy, lv);
      chains.forEach(function (ch) {
        if (deadEnds[lv]) {
          // Truncate polyline inside the polygon to show a dead-end contour!
          var insideIdx = [];
          for (var ii = 0; ii < ch.length; ii++) {
            if (pointInPoly(ch[ii][0], ch[ii][1], shape.poly)) insideIdx.push(ii);
          }
          if (insideIdx.length > 6) {
            var cutAt = insideIdx[Math.floor(insideIdx.length * deadEnds[lv])];
            ch = ch.slice(0, cutAt + 1);
          }
        }
        var dPts = ch.map(function (p) { return tx(p[0]).toFixed(1) + ',' + ty(p[1]).toFixed(1); }).join(' ');
        s += '<polyline fill="none" stroke="#111827" stroke-width="' + (cfg.contourWidth || 1.95) + '" stroke-linecap="round" stroke-linejoin="round" points="' + dPts + '"/>';

        // Place contour label at a clean point inside the polygon
        if (hideLbl.indexOf(lv) !== -1) return;
        var inPts = [];
        for (var k = 0; k < ch.length; k++) {
          if (pointInPoly(ch[k][0], ch[k][1], shape.poly)) inPts.push(ch[k]);
        }
        if (inPts.length < 4) return;
        var disp = lblOver[lv] !== undefined ? String(lblOver[lv]) : String(lv);
        var picks = inPts.length > 26 ? [0.22, 0.78] : [0.5];
        picks.forEach(function (frac) {
          var pt = inPts[Math.floor(inPts.length * frac)];
          var lx = tx(pt[0]), ly = ty(pt[1]);
          // Avoid stacking labels too close
          var clash = labelBoxes.some(function (b) { return Math.abs(b[0] - lx) < 28 && Math.abs(b[1] - ly) < 14; });
          if (clash) return;
          labelBoxes.push([lx, ly]);
          var halo = noHalo ? '' : ' stroke="#ffffff" stroke-width="3.2" paint-order="stroke" stroke-linejoin="round"';
          s += '<text x="' + lx.toFixed(1) + '" y="' + (ly + 3.2).toFixed(1) + '" text-anchor="middle" font-size="9.6" font-weight="700" fill="#111827"' + halo + '>' + esc(disp) + '</text>';
        });
      });
    });

    // Optional extra custom paths (e.g., crossing contour or straight-across ridge contours)
    (cfg.extraPaths || []).forEach(function (ep) {
      var epPts = ep.pts.map(function (p) { return tx(p[0]).toFixed(1) + ',' + ty(p[1]).toFixed(1); }).join(' ');
      s += '<polyline fill="none" stroke="' + (ep.color || '#111827') + '" stroke-width="' + (ep.w || 2.0) + '"' + (ep.dash ? ' stroke-dasharray="' + ep.dash + '"' : '') + ' stroke-linecap="round" points="' + epPts + '"/>';
      if (ep.label && ep.lp) {
        s += '<text x="' + tx(ep.lp[0]).toFixed(1) + '" y="' + ty(ep.lp[1]).toFixed(1) + '" text-anchor="middle" font-size="9.6" font-weight="700" fill="' + (ep.color || '#111827') + '" stroke="#ffffff" stroke-width="3" paint-order="stroke">' + esc(ep.label) + '</text>';
      }
    });

    // Optional watershed divide ridge line
    if (cfg.divide) {
      var dvPts = cfg.divide.pts.map(function (p) { return tx(p[0]).toFixed(1) + ',' + ty(p[1]).toFixed(1); }).join(' ');
      s += '<polyline fill="none" stroke="#92400e" stroke-width="3.2" stroke-dasharray="9,4,2,4" stroke-linecap="round" points="' + dvPts + '"/>';
      if (cfg.divide.label && cfg.divide.lp) {
        s += '<text x="' + tx(cfg.divide.lp[0]).toFixed(1) + '" y="' + ty(cfg.divide.lp[1]).toFixed(1) + '" text-anchor="middle" font-size="9" font-weight="800" fill="#78350f" stroke="#ffffff" stroke-width="3" paint-order="stroke">' + esc(cfg.divide.label) + '</text>';
      }
    }

    s += '</g>'; // end poly clip

    // Crisp province border on top of clipped contours
    s += '<polygon points="' + polyPts + '" fill="none" stroke="#1f2937" stroke-width="1.25" stroke-linejoin="round"/>';

    // Dotted lat/lon graticule
    var gCols = 6, gRows = 5;
    for (var gi = 1; gi < gCols; gi++) {
      var gx = mx + mw * gi / gCols;
      s += '<line x1="' + gx.toFixed(1) + '" y1="' + my + '" x2="' + gx.toFixed(1) + '" y2="' + (my + mh) + '" stroke="#334155" stroke-width="0.65" stroke-dasharray="1.6,3.4" opacity="0.65"/>';
    }
    for (var gj = 1; gj < gRows; gj++) {
      var gy = my + mh * gj / gRows;
      s += '<line x1="' + mx + '" y1="' + gy.toFixed(1) + '" x2="' + (mx + mw) + '" y2="' + gy.toFixed(1) + '" stroke="#334155" stroke-width="0.65" stroke-dasharray="1.6,3.4" opacity="0.65"/>';
    }

    // Neighbor labels (BIỂN ĐÔNG, LÀO, adjacent provinces)
    var nbrs = cfg.neighbors || shape.neighbors || [];
    nbrs.forEach(function (nb) {
      var nx1 = tx(nb.x).toFixed(1), ny1 = ty(nb.y).toFixed(1);
      var tr = nb.rot ? ' transform="rotate(' + nb.rot + ' ' + nx1 + ' ' + ny1 + ')"' : '';
      s += '<text x="' + nx1 + '" y="' + ny1 + '" text-anchor="middle" font-size="' + (nb.sz || 9.5) + '" font-weight="700" font-style="' + (nb.sea ? 'italic' : 'normal') + '" fill="' + (nb.sea ? '#0369a1' : '#1e293b') + '" letter-spacing="0.4"' + tr + '>' + esc(nb.text) + '</text>';
    });

    // Optional mystery stray text (like 'G3' or 'K2' missing from legend)
    (cfg.strayTexts || []).forEach(function (st) {
      s += '<text x="' + tx(st.x).toFixed(1) + '" y="' + ty(st.y).toFixed(1) + '" font-size="11" font-weight="800" fill="#111827" stroke="#ffffff" stroke-width="2.2" paint-order="stroke">' + esc(st.text) + '</text>';
    });

    // Stations
    (cfg.stations || []).forEach(function (st) {
      var sx = tx(st.x), sy = ty(st.y);
      if (st.type === 'tv') {
        s += '<polygon points="' + (sx - 5).toFixed(1) + ',' + (sy - 4.2).toFixed(1) + ' ' + (sx + 5).toFixed(1) + ',' + (sy - 4.2).toFixed(1) + ' ' + sx.toFixed(1) + ',' + (sy + 5).toFixed(1) + '" fill="#dc2626" stroke="#111" stroke-width="0.9"/>';
      } else if (st.type === 'kt') {
        var star = [];
        for (var sp = 0; sp < 10; sp++) {
          var rad = sp % 2 === 0 ? 5.6 : 2.5;
          var ang = -Math.PI / 2 + sp * Math.PI / 5;
          star.push((sx + Math.cos(ang) * rad).toFixed(1) + ',' + (sy + Math.sin(ang) * rad).toFixed(1));
        }
        s += '<polygon points="' + star.join(' ') + '" fill="#dc2626" stroke="#111" stroke-width="0.7"/>';
      } else if (st.type === 'centroid') {
        s += '<circle cx="' + sx.toFixed(1) + '" cy="' + sy.toFixed(1) + '" r="4.8" fill="#ffffff" stroke="#0d9488" stroke-width="1.6"/>';
        s += '<line x1="' + (sx - 3.6).toFixed(1) + '" y1="' + sy.toFixed(1) + '" x2="' + (sx + 3.6).toFixed(1) + '" y2="' + sy.toFixed(1) + '" stroke="#0d9488" stroke-width="1.6"/>';
        s += '<line x1="' + sx.toFixed(1) + '" y1="' + (sy - 3.6).toFixed(1) + '" x2="' + sx.toFixed(1) + '" y2="' + (sy + 3.6).toFixed(1) + '" stroke="#0d9488" stroke-width="1.6"/>';
      } else {
        s += '<circle cx="' + sx.toFixed(1) + '" cy="' + sy.toFixed(1) + '" r="4.1" fill="#dc2626" stroke="#111" stroke-width="0.9"/>';
      }
      if (st.name) {
        var dxL = st.dx !== undefined ? st.dx : 7;
        var dyL = st.dy !== undefined ? st.dy : 3.5;
        var anc = st.anchor || 'start';
        var lblHalo = st.noHalo ? '' : ' stroke="#ffffff" stroke-width="2.8" paint-order="stroke" stroke-linejoin="round"';
        s += '<text x="' + (sx + dxL).toFixed(1) + '" y="' + (sy + dyL).toFixed(1) + '" text-anchor="' + anc + '" font-size="9.2" font-weight="700" fill="' + (st.type === 'centroid' ? '#0f766e' : '#111827') + '"' + lblHalo + '>' + esc(st.name) + '</text>';
      }
    });

    // North arrow
    if (cfg.northArrow !== false) {
      var naX = mx + mw - 24, naY = my + 34;
      s += '<g transform="translate(' + naX.toFixed(1) + ',' + naY.toFixed(1) + ')">';
      s += '<circle cx="0" cy="0" r="15" fill="rgba(255,255,255,0.9)" stroke="#94a3b8" stroke-width="0.8"/>';
      s += '<polygon points="0,-12 -5,6 0,2" fill="#0f172a"/>';
      s += '<polygon points="0,-12 5,6 0,2" fill="#ffffff" stroke="#0f172a" stroke-width="0.9"/>';
      s += '<text x="0" y="-17" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0f172a" stroke="#fff" stroke-width="2" paint-order="stroke">B</text>';
      s += '</g>';
    }

    // Legend box (CHÚ GIẢI)
    if (cfg.legend && cfg.legend.length) {
      var legW = cfg.legendW || 176;
      var rowH = 16;
      var legH = 26 + cfg.legend.length * rowH;
      var lx0 = cfg.legendPos === 'tr' ? (mx + mw - legW - 8) : (mx + 6);
      var ly0 = cfg.legendPos === 'tr' ? (my + 60) : (my + mh - legH - 6);
      s += '<rect x="' + lx0 + '" y="' + ly0 + '" width="' + legW + '" height="' + legH + '" fill="rgba(255,255,255,0.96)" stroke="#111827" stroke-width="1.1"/>';
      s += '<text x="' + (lx0 + legW / 2) + '" y="' + (ly0 + 15) + '" text-anchor="middle" font-size="10.2" font-weight="800" fill="#111827">CHÚ GIẢI</text>';
      cfg.legend.forEach(function (it, li) {
        var ry = ly0 + 30 + li * rowH;
        var ix = lx0 + 16;
        if (it.kind === 'river') s += '<path d="M' + (ix - 8) + ',' + (ry + 1) + ' Q' + ix + ',' + (ry - 4) + ' ' + (ix + 10) + ',' + (ry + 1) + '" fill="none" stroke="#64748b" stroke-width="1.2"/>';
        else if (it.kind === 'contour') s += '<path d="M' + (ix - 8) + ',' + (ry + 1) + ' Q' + ix + ',' + (ry - 4) + ' ' + (ix + 10) + ',' + (ry + 1) + '" fill="none" stroke="#111827" stroke-width="2.1"/>';
        else if (it.kind === 'border') s += '<line x1="' + (ix - 8) + '" y1="' + ry + '" x2="' + (ix + 10) + '" y2="' + ry + '" stroke="#fbd5c2" stroke-width="5"/><line x1="' + (ix - 8) + '" y1="' + ry + '" x2="' + (ix + 10) + '" y2="' + ry + '" stroke="#1f2937" stroke-width="1.1"/>';
        else if (it.kind === 'divide') s += '<line x1="' + (ix - 8) + '" y1="' + ry + '" x2="' + (ix + 10) + '" y2="' + ry + '" stroke="#92400e" stroke-width="2.6" stroke-dasharray="5,2,1.5,2"/>';
        else if (it.kind === 'tv') s += '<polygon points="' + (ix - 4.5) + ',' + (ry - 3.5) + ' ' + (ix + 4.5) + ',' + (ry - 3.5) + ' ' + ix + ',' + (ry + 4.2) + '" fill="#dc2626" stroke="#111" stroke-width="0.8"/>';
        else if (it.kind === 'kt') {
          var stp = [];
          for (var q = 0; q < 10; q++) {
            var rr = q % 2 === 0 ? 4.8 : 2.1;
            var aa = -Math.PI / 2 + q * Math.PI / 5;
            stp.push((ix + Math.cos(aa) * rr).toFixed(1) + ',' + (ry + Math.sin(aa) * rr).toFixed(1));
          }
          s += '<polygon points="' + stp.join(' ') + '" fill="#dc2626" stroke="#111" stroke-width="0.6"/>';
        } else if (it.kind === 'centroid') {
          s += '<circle cx="' + ix + '" cy="' + ry + '" r="4" fill="#fff" stroke="#0d9488" stroke-width="1.4"/><line x1="' + (ix - 3) + '" y1="' + ry + '" x2="' + (ix + 3) + '" y2="' + ry + '" stroke="#0d9488" stroke-width="1.4"/><line x1="' + ix + '" y1="' + (ry - 3) + '" x2="' + ix + '" y2="' + (ry + 3) + '" stroke="#0d9488" stroke-width="1.4"/>';
        } else {
          s += '<circle cx="' + ix + '" cy="' + ry + '" r="3.6" fill="#dc2626" stroke="#111" stroke-width="0.8"/>';
        }
        s += '<text x="' + (ix + 16) + '" y="' + (ry + 3) + '" font-size="9" fill="#1e293b">' + esc(it.text) + '</text>';
      });
    }

    // Optional note box (e.g., wrong averaging formula)
    if (cfg.noteBox) {
      var nb = cfg.noteBox;
      var nx0 = tx(nb.x), ny0 = ty(nb.y), nw = nb.w || 168, nh = 22 + nb.lines.length * 14;
      s += '<rect x="' + nx0.toFixed(1) + '" y="' + ny0.toFixed(1) + '" width="' + nw + '" height="' + nh + '" fill="rgba(255,251,235,0.96)" stroke="#b45309" stroke-width="1"/>';
      s += '<text x="' + (nx0 + nw / 2).toFixed(1) + '" y="' + (ny0 + 13).toFixed(1) + '" text-anchor="middle" font-size="8.6" font-weight="800" fill="#92400e">' + esc(nb.title) + '</text>';
      nb.lines.forEach(function (ln, li) {
        s += '<text x="' + (nx0 + nw / 2).toFixed(1) + '" y="' + (ny0 + 27 + li * 14).toFixed(1) + '" text-anchor="middle" font-size="8.8" font-weight="600" fill="#1e293b">' + esc(ln) + '</text>';
      });
    }

    // Scale bar (MapInfo double-striped style)
    if (cfg.scaleBar !== false) {
      var sbX = cfg.scaleX !== undefined ? (mx + cfg.scaleX) : (mx + (cfg.legend && cfg.legendPos !== 'tr' ? (cfg.legendW || 176) + 22 : 18));
      var sbY = my + mh - 24;
      var sbW = 96;
      s += '<rect x="' + (sbX - 6) + '" y="' + (sbY - 12) + '" width="' + (sbW + 38) + '" height="' + (cfg.scaleText ? 30 : 21) + '" fill="rgba(255,255,255,0.9)" rx="2"/>';
      s += '<rect x="' + sbX + '" y="' + sbY + '" width="' + (sbW / 4) + '" height="3" fill="#111"/>';
      s += '<rect x="' + (sbX + sbW / 4) + '" y="' + sbY + '" width="' + (sbW / 4) + '" height="3" fill="#fff" stroke="#111" stroke-width="0.6"/>';
      s += '<rect x="' + (sbX + sbW / 2) + '" y="' + sbY + '" width="' + (sbW / 2) + '" height="3" fill="#111"/>';
      s += '<rect x="' + sbX + '" y="' + (sbY + 3) + '" width="' + (sbW / 4) + '" height="3" fill="#fff" stroke="#111" stroke-width="0.6"/>';
      s += '<rect x="' + (sbX + sbW / 4) + '" y="' + (sbY + 3) + '" width="' + (sbW / 4) + '" height="3" fill="#111"/>';
      s += '<rect x="' + (sbX + sbW / 2) + '" y="' + (sbY + 3) + '" width="' + (sbW / 2) + '" height="3" fill="#fff" stroke="#111" stroke-width="0.6"/>';
      s += '<rect x="' + sbX + '" y="' + sbY + '" width="' + sbW + '" height="6" fill="none" stroke="#111" stroke-width="0.8"/>';
      s += '<text x="' + sbX + '" y="' + (sbY - 3) + '" font-size="8.2" fill="#111">0</text>';
      s += '<text x="' + (sbX + sbW / 2) + '" y="' + (sbY - 3) + '" text-anchor="middle" font-size="8.2" fill="#111">' + (cfg.scaleMid || 15) + '</text>';
      s += '<text x="' + (sbX + sbW) + '" y="' + (sbY - 3) + '" text-anchor="middle" font-size="8.2" fill="#111">' + (cfg.scaleMax || 30) + ' (Km)</text>';
      if (cfg.scaleText) {
        s += '<text x="' + (sbX + sbW / 2) + '" y="' + (sbY + 15) + '" text-anchor="middle" font-size="8" fill="#475569">' + esc(cfg.scaleText) + '</text>';
      }
    }

    s += '</g>'; // end inner frame clip

    // Zebra neatline border (exact MapInfo style!)
    var bw = 4.5;
    s += '<rect x="' + mx + '" y="' + my + '" width="' + mw + '" height="' + mh + '" fill="none" stroke="#111" stroke-width="1"/>';
    s += '<rect x="' + (mx - bw) + '" y="' + (my - bw) + '" width="' + (mw + bw * 2) + '" height="' + (mh + bw * 2) + '" fill="none" stroke="#111" stroke-width="1.2"/>';
    for (var zi = 0; zi < gCols; zi++) {
      var zx = mx + mw * zi / gCols;
      var zw = mw / gCols;
      if (zi % 2 === 0) {
        s += '<rect x="' + zx.toFixed(1) + '" y="' + (my - bw) + '" width="' + zw.toFixed(1) + '" height="' + bw + '" fill="#111"/>';
        s += '<rect x="' + zx.toFixed(1) + '" y="' + (my + mh) + '" width="' + zw.toFixed(1) + '" height="' + bw + '" fill="#111"/>';
      }
    }
    for (var zj = 0; zj < gRows; zj++) {
      var zy = my + mh * zj / gRows;
      var zh = mh / gRows;
      if (zj % 2 === 0) {
        s += '<rect x="' + (mx - bw) + '" y="' + zy.toFixed(1) + '" width="' + bw + '" height="' + zh.toFixed(1) + '" fill="#111"/>';
        s += '<rect x="' + (mx + mw) + '" y="' + zy.toFixed(1) + '" width="' + bw + '" height="' + zh.toFixed(1) + '" fill="#111"/>';
      }
    }

    // Lat/lon tick labels
    var lons = cfg.lons || ["105°00'Đ", "105°30'Đ", "106°00'Đ", "106°30'Đ"];
    var lats = cfg.lats || ["18°30'B", "18°00'B", "17°30'B"];
    lons.forEach(function (ln, li) {
      var lx = mx + mw * (li * 2) / gCols;
      if (lx > mx + mw + 1) return;
      s += '<text x="' + lx.toFixed(1) + '" y="' + (my - bw - 3) + '" text-anchor="middle" font-size="7.6" fill="#334155">' + esc(ln) + '</text>';
      s += '<text x="' + lx.toFixed(1) + '" y="' + (my + mh + bw + 9) + '" text-anchor="middle" font-size="7.6" fill="#334155">' + esc(ln) + '</text>';
    });
    lats.forEach(function (lt, li) {
      var ly = my + mh * (li * 2 + 0.5) / gRows;
      s += '<text x="' + (mx - bw - 3) + '" y="' + ly.toFixed(1) + '" text-anchor="middle" font-size="7.6" fill="#334155" transform="rotate(-90 ' + (mx - bw - 3) + ' ' + ly.toFixed(1) + ')">' + esc(lt) + '</text>';
      s += '<text x="' + (mx + mw + bw + 8) + '" y="' + ly.toFixed(1) + '" text-anchor="middle" font-size="7.6" fill="#334155" transform="rotate(90 ' + (mx + mw + bw + 8) + ' ' + ly.toFixed(1) + ')">' + esc(lt) + '</text>';
    });

    // Revealed error markers
    if (showErrors && cfg.errors) {
      cfg.errors.forEach(function (er) {
        var ex = er.abs ? (ox + er.x) : tx(er.x);
        var ey = er.abs ? (oy + er.y) : ty(er.y);
        var rx = er.rx || er.r || 24;
        var ry = er.ry || er.r || 24;
        s += '<ellipse cx="' + ex.toFixed(1) + '" cy="' + ey.toFixed(1) + '" rx="' + rx + '" ry="' + ry + '" fill="rgba(220,38,38,0.14)" stroke="#dc2626" stroke-width="2.4" stroke-dasharray="5,3"/>';
        if (er.label) {
          var ly2 = er.pillY !== undefined ? (oy + er.pillY) : (er.below ? (ey + ry + 13) : (ey - ry - 6));
          var tw = er.label.length * 5.6 + 12;
          var px0 = ex - tw / 2;
          if (px0 < ox + 4) px0 = ox + 4;
          if (px0 + tw > ox + W - 4) px0 = ox + W - 4 - tw;
          s += '<rect x="' + px0.toFixed(1) + '" y="' + (ly2 - 10).toFixed(1) + '" width="' + tw.toFixed(1) + '" height="14" rx="7" fill="#b91c1c"/>';
          s += '<text x="' + (px0 + tw / 2).toFixed(1) + '" y="' + ly2.toFixed(1) + '" text-anchor="middle" font-size="8.8" font-weight="700" fill="#ffffff">' + esc(er.label) + '</text>';
        }
      });
    }

    return s;
  }

  function renderSingle(cfg, showErrors) {
    var W = 640, H = 520;
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" class="case-svg map-svg">' +
      renderPanel(cfg, 0, 0, W, H, showErrors) + '</svg>';
  }

  function renderPair(leftCfg, rightCfg, showErrors) {
    var W = 1120, H = 490;
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" class="case-svg map-svg-pair">' +
      renderPanel(leftCfg, 0, 0, 556, H, showErrors) +
      renderPanel(rightCfg, 564, 0, 556, H, showErrors) + '</svg>';
  }

  function gauss(x, y, cx, cy, sx, sy, amp) {
    var dx = (x - cx) / sx, dy = (y - cy) / sy;
    return amp * Math.exp(-0.5 * (dx * dx + dy * dy));
  }

  return {
    renderSingle: renderSingle,
    renderPair: renderPair,
    gauss: gauss
  };
})();
