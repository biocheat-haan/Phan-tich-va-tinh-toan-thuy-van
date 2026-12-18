/* ==========================================================================
   12 Authentic MapInfo-style Isoline Map Cases (PTTV_Ch9 slides 22–23 style)
   ========================================================================== */
window.HydroMapCases = (function () {
  'use strict';

  function E() { return window.HydroMapEngine; }
  function g(x, y, cx, cy, sx, sy, a) { return E().gauss(x, y, cx, cy, sx, sy, a); }

  function baseLegend(contourText, opts) {
    opts = opts || {};
    var items = [
      { kind: 'river', text: 'Sông suối' },
      { kind: 'contour', text: contourText }
    ];
    if (opts.border) items.push({ kind: 'border', text: 'Ranh giới tỉnh / QG' });
    if (opts.divide) items.push({ kind: 'divide', text: 'Đường phân lưu chính' });
    if (opts.centroid) items.push({ kind: 'centroid', text: 'Tâm hình học lưu vực' });
    items.push({ kind: 'tv', text: 'Trạm Thủy văn' });
    items.push({ kind: 'kt', text: 'Trạm Khí tượng' });
    if (opts.mua !== false) items.push({ kind: 'mua', text: 'Trạm đo mưa' });
    return items;
  }

  // Exact numeric definitions for the 9 custom GIS-rendered map cases
  function getConfigs() {
    var cfgs = {};

    // Ca 4 (GOOD): M0 chuẩn (l/s·km²), btb, 1961-2015, đầy đủ mọi yếu tố, tâm hình học (+)
    var fGoodM0 = function (x, y) {
      return 64 - 0.62 * (x - 16) - 0.08 * (y - 50)
        + g(x, y, 26, 24, 16, 16, 14)
        + g(x, y, 52, 72, 18, 15, 16);
    };
    cfgs.map_good_m0 = {
      kind: 'single',
      cfg: {
        shape: 'btb',
        title: 'BẢN ĐỒ ĐƯỜNG ĐẲNG TRỊ CHUẨN MÔ-ĐUN DÒNG CHẢY NĂM M₀ (l/s·km²)',
        subtitle: 'Tỉnh Bắc Trung Bộ mẫu · Thời kỳ tính toán: 1961–2015 (55 năm)',
        titleSize: 11.2,
        field: fGoodM0,
        levels: [20, 30, 40, 50, 60, 70],
        lons: ["104°30'Đ", "105°00'Đ", "105°30'Đ", "106°00'Đ"],
        lats: ["19°30'B", "19°00'B", "18°30'B"],
        scaleMid: 15, scaleMax: 30, scaleText: 'Tỷ lệ 1 : 750.000',
        highZone: { x: 28, y: 26, rx: 14, ry: 12 },
        terrainNote: [{ x: 30, y: 40, text: 'Vùng núi cao Tây' }, { x: 65, y: 50, text: 'Đồng bằng ven biển' }],
        legend: baseLegend('Đẳng trị M₀ (l/s·km²)', { border: true, centroid: true }),
        legendW: 178,
        stations: [
          { x: 26, y: 24, type: 'centroid', name: 'LV1 (74)', dx: 7, dy: -4 },
          { x: 35, y: 31, type: 'centroid', name: 'LV2 (65)', dx: 7, dy: 4 },
          { x: 47, y: 45, type: 'centroid', name: 'LV3 (51)', dx: 7, dy: 4 },
          { x: 62, y: 57, type: 'centroid', name: 'LV4 (43)', dx: -52, dy: -6 },
          { x: 54, y: 72, type: 'centroid', name: 'LV5 (55)', dx: -52, dy: 12 },
          { x: 75, y: 72, type: 'tv', name: 'Cửa Hội', dx: -48, dy: 13 },
          { x: 57, y: 30, type: 'kt', name: 'Diễn Châu', dx: 7, dy: 3 }
        ]
      }
    };

    // Ca 5 (ERR): Y0 (mm), ntb — thiếu thời đoạn, 2 đường cắt nhau (1500 & 1600), 1 đường dừng cụt (1800)
    var fCrossDead = function (x, y) {
      return 1980 - 9.2 * (x - 20) + 1.8 * (y - 50)
        + g(x, y, 28, 30, 18, 20, 140);
    };
    cfgs.map_err_cross_dead = {
      kind: 'single',
      cfg: {
        shape: 'ntb',
        title: 'BẢN ĐỒ ĐƯỜNG ĐẲNG TRỊ LỚP DÒNG CHẢY NĂM Y₀ (mm)',
        subtitle: 'Tỉnh Nam Trung Bộ mẫu (khu vực B)',
        field: fCrossDead,
        levels: [1400, 1500, 1600, 1700, 1800, 1900, 2000],
        skipLevels: [1600],
        deadEndLevels: { 1800: 0.48 },
        extraPaths: [
          // Crossing 1600 line sweeping clearly across 1500 into the 1400-1500 band!
          { pts: [[51, 9], [56, 26], [64, 43], [76, 58], [82, 74]], label: '1600', lp: [59, 32], w: 2.0 }
        ],
        lons: ["107°30'Đ", "108°00'Đ", "108°30'Đ", "109°00'Đ"],
        lats: ["16°00'B", "15°30'B", "15°00'B"],
        scaleMid: 15, scaleMax: 30, scaleText: 'Tỷ lệ 1 : 750.000',
        legend: baseLegend('Đẳng trị Y₀ (mm)', { border: true }),
        legendW: 168,
        stations: [
          { x: 26, y: 26, type: 'mua', name: 'Trà My', dx: 6, dy: 3 },
          { x: 34, y: 52, type: 'tv', name: 'Nông Sơn', dx: 6, dy: 3 },
          { x: 54, y: 31, type: 'tv', name: 'Hiệp Đức', dx: 6, dy: -4 },
          { x: 74, y: 38, type: 'kt', name: 'Tam Kỳ', dx: -46, dy: -5 },
          { x: 73, y: 69, type: 'tv', name: 'Câu Lâu', dx: -48, dy: 12 },
          { x: 46, y: 78, type: 'mua', name: 'Tiên Phước', dx: 6, dy: 3 }
        ],
        errors: [
          { x: 428, y: 32, rx: 105, ry: 11, abs: true, label: 'Thiếu thời đoạn tính toán!', below: true },
          { x: 73, y: 55, rx: 28, ry: 26, label: '1500 & 1600 CẮT NHAU!' },
          { x: 45, y: 49, rx: 25, ry: 22, label: 'Đường 1800 DỪNG CỤT!' }
        ]
      }
    };

    // Ca 6 (ERR): Sai đại lượng Q0 (m³/s), nhảy cóc 40 -> 70, chấm tại trạm đo cửa ra
    var fQ0 = function (x, y) {
      return 18 + 0.88 * (x - 16) + 0.1 * (y - 48)
        + g(x, y, 76, 52, 22, 24, 12);
    };
    cfgs.map_err_q0_jump = {
      kind: 'single',
      cfg: {
        shape: 'basin',
        title: 'BẢN ĐỒ ĐƯỜNG ĐẲNG TRỊ CHUẨN LƯU LƯỢNG NĂM Q₀ (m³/s)',
        subtitle: 'Lưu vực sông C · Thời kỳ tính toán: 1965–2015 (51 năm)',
        titleSize: 11.4,
        field: fQ0,
        levels: [20, 30, 40, 50, 60, 70, 80],
        skipLevels: [50, 60],
        lons: ["104°00'Đ", "104°30'Đ", "105°00'Đ", "105°30'Đ"],
        lats: ["21°00'B", "20°30'B", "20°00'B"],
        scaleMid: 10, scaleMax: 20, scaleText: 'Tỷ lệ 1 : 500.000',
        terrainNote: [{ x: 25, y: 24, text: 'Thượng lưu' }, { x: 74, y: 34, text: 'Hạ lưu' }],
        legend: baseLegend('Đẳng trị Q₀ (m³/s)', { border: true }),
        legendW: 168,
        stations: [
          { x: 24, y: 35, type: 'tv', name: 'Xã Là (24 m³/s)', dx: 6, dy: -5 },
          { x: 42, y: 44, type: 'tv', name: 'Cẩm Thủy (44 m³/s)', dx: -32, dy: 14 },
          { x: 65, y: 50, type: 'tv', name: 'Hồi Xuân (72 m³/s)', dx: -36, dy: -9 },
          { x: 86, y: 50, type: 'tv', name: 'Cửa ra (90 m³/s)', dx: -92, dy: 15 },
          { x: 48, y: 22, type: 'mua', name: 'Mường Lát', dx: 6, dy: 3 }
        ],
        errors: [
          { x: 416, y: 15, rx: 76, ry: 10, abs: true, label: 'Sai đại lượng Q₀ (phải là M₀/Y₀)!', pillY: 57 },
          { x: 56, y: 36, rx: 38, ry: 26, label: 'Nhảy cóc 40 → 70 (thiếu 50, 60)!' },
          { x: 84, y: 51, rx: 28, ry: 24, label: 'Chấm tại trạm cửa ra!', below: true }
        ]
      }
    };

    // Ca 7 (ERR): Cặp X0 & Y0 mâu thuẫn cân bằng nước (Y0 > X0 ở phía Tây!), thiếu Bắc & tỷ lệ
    var fPairBadX = function (x, y) {
      return 2020 - 6.8 * (x - 20) + g(x, y, 28, 34, 22, 22, 90);
    };
    var fPairBadY = function (x, y) {
      return 2280 - 14.5 * (x - 20) + g(x, y, 28, 34, 20, 20, 120);
    };
    cfgs.map_err_pair_y_gt_x = {
      kind: 'pair',
      left: {
        shape: 'tth',
        title: 'BẢN ĐỒ LƯỢNG MƯA NĂM X₀ (mm)',
        subtitle: 'Tỉnh D (lưu vực kín) · 1970–2015',
        field: fPairBadX,
        levels: [1600, 1700, 1800, 1900, 2000],
        northArrow: false,
        scaleBar: false,
        legend: baseLegend('Đẳng trị mưa X₀ (mm)', { mua: true }),
        legendW: 162,
        stations: [
          { x: 26, y: 34, type: 'mua', name: 'A Lưới (2070)', dx: 6, dy: -4 },
          { x: 46, y: 48, type: 'tv', name: 'Kim Long (1895)', dx: 6, dy: 4 },
          { x: 72, y: 54, type: 'kt', name: 'Phú Bài (1675)', dx: -52, dy: -7 },
          { x: 54, y: 74, type: 'mua', name: 'Nam Đông (1795)', dx: 6, dy: 4 }
        ],
        errors: [
          { x: 28, y: 34, rx: 46, ry: 52, label: 'Mưa X₀ chỉ ~1900–2070' }
        ]
      },
      right: {
        shape: 'tth',
        title: 'BẢN ĐỒ LỚP DÒNG CHẢY NĂM Y₀ (mm)',
        subtitle: 'Tỉnh D (lưu vực kín) · 1970–2015',
        field: fPairBadY,
        levels: [1300, 1500, 1700, 1900, 2100, 2300],
        northArrow: false,
        scaleBar: false,
        legend: baseLegend('Đẳng trị dòng chảy Y₀ (mm)', { mua: false }),
        legendW: 174,
        stations: [
          { x: 26, y: 34, type: 'tv', name: 'A Lưới (2310)', dx: 6, dy: -4 },
          { x: 46, y: 48, type: 'tv', name: 'Kim Long (1965)', dx: 6, dy: 4 },
          { x: 72, y: 54, type: 'kt', name: 'Phú Bài (1530)', dx: -52, dy: -7 },
          { x: 54, y: 74, type: 'tv', name: 'Nam Đông (1790)', dx: 6, dy: 4 }
        ],
        errors: [
          { x: 30, y: 38, rx: 52, ry: 58, label: 'Y₀ > X₀ (2310 > 2070)!' },
          { x: 492, y: 80, rx: 22, ry: 22, abs: true, label: 'Thiếu Bắc & tỷ lệ!', below: true }
        ]
      }
    };

    // Ca 8 (ERR): Cắt thẳng ngang đường phân lưu & trạm ghi số trị nằm sai khoảng
    var fDivide = function () { return 0; };
    cfgs.map_err_divide = {
      kind: 'single',
      cfg: {
        shape: 'tth',
        title: 'BẢN ĐỒ ĐƯỜNG ĐẲNG TRỊ MÔ-ĐUN DÒNG CHẢY NĂM M₀ (l/s·km²)',
        subtitle: 'Khu vực E (có dãy núi phân lưu cao 1.800 m) · 1965–2015',
        titleSize: 11.2,
        field: fDivide,
        levels: [],
        divide: {
          pts: [[14, 48], [32, 46], [52, 45], [70, 47], [88, 50]],
          label: '▲▲ ĐƯỜNG PHÂN LƯU / SỐNG NÚI (1800 m) ▲▲',
          lp: [50, 41]
        },
        extraPaths: [
          { pts: [[26, 8], [26, 90]], label: '60', lp: [26, 22], w: 2.0 },
          { pts: [[42, 8], [42, 90]], label: '50', lp: [42, 22], w: 2.0 },
          { pts: [[58, 8], [58, 90]], label: '40', lp: [58, 28], w: 2.0 },
          { pts: [[74, 8], [74, 90]], label: '30', lp: [74, 34], w: 2.0 }
        ],
        lons: ["106°30'Đ", "107°00'Đ", "107°30'Đ", "108°00'Đ"],
        lats: ["17°00'B", "16°30'B", "16°00'B"],
        scaleMid: 15, scaleMax: 30, scaleText: 'Tỷ lệ 1 : 600.000',
        legend: baseLegend('Đẳng trị M₀ (l/s·km²)', { border: true, divide: true, centroid: true }),
        legendW: 176,
        stations: [
          { x: 34, y: 31, type: 'centroid', name: 'LV1 (55)', dx: 6, dy: 3 },
          { x: 50, y: 32, type: 'centroid', name: 'LV2 (45)', dx: 6, dy: 3 },
          { x: 66, y: 62, type: 'centroid', name: 'T1 (56)', dx: 6, dy: 4 },
          { x: 49, y: 74, type: 'centroid', name: 'T2 (28)', dx: 6, dy: 4 },
          { x: 80, y: 62, type: 'kt', name: 'Đông Hà', dx: -48, dy: 12 }
        ],
        errors: [
          { x: 42, y: 46, rx: 56, ry: 22, label: 'Cắt thẳng ngang đường phân lưu!' },
          { x: 66, y: 62, rx: 24, ry: 22, label: 'T1=56 nằm giữa 30–40!' },
          { x: 49, y: 74, rx: 24, ry: 22, label: 'T2=28 nằm giữa 40–50!', below: true }
        ]
      }
    };

    // Ca 9 (GOOD): Cặp bản đồ X0 & Y0 chuẩn cân bằng nước + tâm cao khép kín CÓ trạm khống chế
    var fGoodPairX = function (x, y) {
      return 2160 - 6.8 * (x - 24)
        + g(x, y, 30, 28, 13, 13, 360)
        + g(x, y, 56, 72, 14, 13, 480);
    };
    var fGoodPairY = function (x, y) {
      return 1340 - 6.2 * (x - 24)
        + g(x, y, 30, 28, 13, 13, 350)
        + g(x, y, 56, 72, 14, 13, 470);
    };
    cfgs.map_good_pair_xy = {
      kind: 'pair',
      left: {
        shape: 'btb',
        title: 'BẢN ĐỒ CHUẨN LƯỢNG MƯA NĂM X₀ (mm)',
        subtitle: 'Tỉnh F · Thời kỳ: 1960–2015 (56 năm)',
        field: fGoodPairX,
        levels: [1900, 2000, 2100, 2200, 2300, 2400],
        scaleMid: 15, scaleMax: 30, scaleText: '1 : 1.000.000',
        highZone: { x: 56, y: 72, rx: 12, ry: 10 },
        neighbors: [
          { x: 14, y: 7, text: 'TỈNH NGHỆ AN', rot: 0, sz: 10 },
          { x: 24, y: 61, text: 'NƯỚC CHDCND LÀO', rot: 46, sz: 10 },
          { x: 85, y: 40, text: 'BIỂN ĐÔNG', rot: 0, sz: 10.5, sea: true },
          { x: 88, y: 90, text: 'TỈNH QUẢNG BÌNH', rot: -38, sz: 9.5 }
        ],
        legend: baseLegend('Đẳng trị mưa X₀ (mm)', { border: true }),
        legendW: 162,
        stations: [
          { x: 30, y: 28, type: 'mua', name: 'Sơn Kim (2480)', dx: -20, dy: -8 },
          { x: 56, y: 72, type: 'mua', name: 'Kỳ Anh (2420)', dx: -52, dy: 12 },
          { x: 48, y: 45, type: 'kt', name: 'Hương Khê (2105)', dx: 6, dy: 4 },
          { x: 66, y: 49, type: 'kt', name: 'Hà Tĩnh (1955)', dx: -64, dy: -7 },
          { x: 78, y: 70, type: 'mua', name: 'Vũng Áng (1930)', dx: -66, dy: 13 }
        ]
      },
      right: {
        shape: 'btb',
        title: 'BẢN ĐỒ CHUẨN LỚP DÒNG CHẢY NĂM Y₀ (mm)',
        subtitle: 'Tỉnh F · Thời kỳ: 1960–2015 (56 năm)',
        field: fGoodPairY,
        levels: [1100, 1200, 1300, 1400, 1500, 1600],
        scaleMid: 15, scaleMax: 30, scaleText: '1 : 1.000.000',
        highZone: { x: 56, y: 72, rx: 12, ry: 10 },
        neighbors: [
          { x: 14, y: 7, text: 'TỈNH NGHỆ AN', rot: 0, sz: 10 },
          { x: 24, y: 61, text: 'NƯỚC CHDCND LÀO', rot: 46, sz: 10 },
          { x: 85, y: 40, text: 'BIỂN ĐÔNG', rot: 0, sz: 10.5, sea: true },
          { x: 88, y: 90, text: 'TỈNH QUẢNG BÌNH', rot: -38, sz: 9.5 }
        ],
        legend: baseLegend('Đẳng trị dòng chảy Y₀ (mm)', { border: true, centroid: true }),
        legendW: 174,
        stations: [
          { x: 30, y: 28, type: 'centroid', name: 'LV1 (1650)', dx: -16, dy: -8 },
          { x: 56, y: 72, type: 'centroid', name: 'LV2 (1610)', dx: -44, dy: 12 },
          { x: 48, y: 45, type: 'centroid', name: 'LV3 (1295)', dx: 6, dy: 4 },
          { x: 66, y: 49, type: 'centroid', name: 'LV4 (1160)', dx: -52, dy: -7 },
          { x: 78, y: 70, type: 'centroid', name: 'LV5 (1140)', dx: -54, dy: 13 }
        ]
      }
    };

    // Ca 10 (ERR): Đối chiếu bản đồ Y0 với bảng số liệu 5 trạm (kiểu Slide 21–22!)
    var fTbl = function (x, y) {
      return 1920 - 8.5 * (x - 20) + 1.2 * (y - 50) + g(x, y, 28, 62, 16, 16, 140);
    };
    cfgs.map_err_table_mismatch = {
      kind: 'single',
      cfg: {
        shape: 'ntb',
        title: 'BẢN ĐỒ CHUẨN LỚP DÒNG CHẢY NĂM Y₀ (mm) — KÈM BẢNG TRẠM',
        subtitle: 'Tỉnh G · Thời kỳ tính toán: 1961–2015 (55 năm)',
        titleSize: 11.4,
        field: fTbl,
        levels: [1400, 1500, 1600, 1700, 1800, 1900, 2000],
        lons: ["108°00'Đ", "108°30'Đ", "109°00'Đ", "109°30'Đ"],
        lats: ["15°30'B", "15°00'B", "14°30'B"],
        scaleMid: 15, scaleMax: 30, scaleText: 'Tỷ lệ 1 : 750.000',
        legend: baseLegend('Đẳng trị Y₀ (mm)', { border: true, centroid: true }),
        legendW: 170,
        stations: [
          { x: 26, y: 60, type: 'centroid', name: 'Sơn Hà', dx: 6, dy: 3 },       // field ~ 2020 (table says 2015 - OK)
          { x: 40, y: 38, type: 'centroid', name: 'Trà Khúc', dx: 6, dy: -4 },    // field ~ 1758 (table says 1540 - WRONG!)
          { x: 52, y: 54, type: 'centroid', name: 'An Chỉ', dx: 6, dy: 4 },       // field ~ 1680 (table says 1675 - OK)
          { x: 72, y: 48, type: 'centroid', name: 'Châu Ổ', dx: -44, dy: -6 }     // field ~ 1478 (table says 1720 - WRONG!)
          // Note: "Ba Tơ" in table is MISSING on the map!
        ],
        errors: [
          { x: 40, y: 38, rx: 28, ry: 22, label: 'Trà Khúc: bảng 1540 ≠ dải 1700–1800!' },
          { x: 72, y: 48, rx: 28, ry: 22, label: 'Châu Ổ: bảng 1720 ≠ dải 1400–1500!', below: true }
        ]
      }
    };

    // Ca 11 (ERR): Ngược quy luật địa hình (ven biển 2300, núi 1400) + ký hiệu lạ K2 + trạm thiếu tên + thiếu nhãn
    var fTopo = function (x, y) {
      return 1420 + 6.5 * (x - 18) + g(x, y, 74, 62, 11, 11, 520);
    };
    cfgs.map_err_topo_bullseye = {
      kind: 'single',
      cfg: {
        shape: 'btb',
        title: 'BẢN ĐỒ CHUẨN LỚP DÒNG CHẢY NĂM Y₀ (mm)',
        subtitle: 'Tỉnh H · Thời kỳ tính toán: 1961–2015 (55 năm)',
        field: fTopo,
        levels: [1500, 1600, 1700, 1800, 1900, 2000, 2100, 2200],
        hideLabelLevels: [1900, 2100],
        lons: ["105°00'Đ", "105°30'Đ", "106°00'Đ", "106°30'Đ"],
        lats: ["19°00'B", "18°30'B", "18°00'B"],
        scaleMid: 15, scaleMax: 30, scaleText: 'Tỷ lệ 1 : 750.000',
        highZone: { x: 28, y: 26, rx: 14, ry: 12 },
        terrainNote: [{ x: 28, y: 34, text: 'Núi cao đón gió' }, { x: 74, y: 74, text: 'Đồng bằng khô' }],
        strayTexts: [{ x: 52, y: 30, text: 'K2' }],
        legend: baseLegend('Đẳng trị Y₀ (mm)', { border: true }),
        legendW: 168,
        stations: [
          { x: 28, y: 24, type: 'tv', name: 'Mường Xén', dx: 6, dy: 3 },
          { x: 48, y: 48, type: 'tv', name: 'Con Cuông', dx: 6, dy: 3 },
          { x: 64, y: 43, type: 'kt', name: '' }, // Unnamed star!
          { x: 58, y: 78, type: 'mua', name: 'Đô Lương', dx: -52, dy: 12 }
        ],
        errors: [
          { x: 74, y: 62, rx: 38, ry: 34, label: 'Tâm cao 2200 ở đồng bằng, không trạm!', below: true },
          { x: 54, y: 30, rx: 20, ry: 18, label: 'K2 không có trong chú giải!' },
          { x: 64, y: 43, rx: 18, ry: 18, label: 'Trạm thiếu tên!', below: true }
        ]
      }
    };

    // Ca 12 (ERR): Bẫy tinh vi — chuỗi chỉ 10 năm ≠ chuẩn, ghi nhầm nhãn trùng 40-40, bình quân không gia quyền fi
    var fSubtle = function (x, y) {
      return 64 - 0.65 * (x - 18) + g(x, y, 28, 52, 20, 22, 8);
    };
    cfgs.map_err_subtle_short = {
      kind: 'single',
      cfg: {
        shape: 'ntb',
        title: 'BẢN ĐỒ CHUẨN MÔ-ĐUN DÒNG CHẢY NĂM M₀ (l/s·km²)',
        subtitle: 'Tỉnh K · Thời kỳ tính toán: 2012–2021 (10 năm)',
        titleSize: 11.4,
        field: fSubtle,
        levels: [20, 30, 40, 50, 60],
        labelOverrides: { 50: '40' }, // Duplicate label 40!
        lons: ["108°00'Đ", "108°30'Đ", "109°00'Đ", "109°30'Đ"],
        lats: ["14°30'B", "14°00'B", "13°30'B"],
        scaleMid: 15, scaleMax: 30, scaleText: 'Tỷ lệ 1 : 750.000',
        legend: baseLegend('Đẳng trị M₀ (l/s·km²)', { border: true, centroid: true }),
        legendW: 170,
        noteBox: {
          x: 68, y: 74, w: 162,
          title: 'TÍNH M₀ TRUNG BÌNH TỈNH',
          lines: ['M₀ = (20+30+40+50+60)/5', '= 40,0 l/s·km²']
        },
        stations: [
          { x: 26, y: 46, type: 'centroid', name: 'LV1 (66)', dx: 6, dy: 3 },
          { x: 40, y: 50, type: 'centroid', name: 'LV2 (56)', dx: 6, dy: 3 },
          { x: 56, y: 48, type: 'centroid', name: 'LV3 (42)', dx: 6, dy: 3 },
          { x: 68, y: 46, type: 'centroid', name: 'LV4 (32)', dx: -44, dy: -6 },
          { x: 79, y: 60, type: 'kt', name: 'Quy Nhơn', dx: -52, dy: 12 }
        ],
        errors: [
          { x: 380, y: 32, rx: 68, ry: 11, abs: true, label: 'Chỉ 10 năm ≠ "CHUẨN"!', below: true },
          { x: 44, y: 28, rx: 24, ry: 18, label: 'Ghi nhầm 50 thành 40 (trùng nhãn)!' },
          { x: 82, y: 80, rx: 58, ry: 24, label: 'Phải gia quyền theo diện tích fᵢ!' }
        ]
      }
    };

    return cfgs;
  }

  function renderCompanionTable(showErrors) {
    var rows = [
      { stt: 1, name: 'Sơn Hà', F: 820, X0: 2810, Y0: 2015, a: '0,72', m0: '63,88', note: '' },
      { stt: 2, name: 'Trà Khúc', F: 1450, X0: 2340, Y0: 1540, a: '0,66', m0: '48,82', bad: true },
      { stt: 3, name: 'An Chỉ', F: 1120, X0: 2460, Y0: 1675, a: '0,68', m0: '53,10', note: '' },
      { stt: 4, name: 'Châu Ổ', F: 640, X0: 2510, Y0: 1720, a: '0,69', m0: '54,52', bad: true },
      { stt: 5, name: 'Ba Tơ', F: 530, X0: 2680, Y0: 1860, a: '0,69', m0: '58,96', miss: true }
    ];
    var h = '<div class="data-table-wrap" style="margin-top:10px;"><table class="data-table" style="font-size:12.6px;"><thead><tr>';
    h += '<th>STT</th><th>Trạm</th><th>F (km²)</th><th>X<sub>0</sub> (mm)</th><th>Y<sub>0</sub> (mm)</th><th>α<sub>0</sub></th>';
    h += '<th' + (showErrors ? ' style="background:#b91c1c;"' : '') + '>Q<sub>0</sub> (m³/s)' + (showErrors ? ' ⚠ Sai! Là M<sub>0</sub>' : '') + '</th>';
    h += '</tr></thead><tbody>';
    rows.forEach(function (r) {
      var bg = '';
      var tag = '';
      if (showErrors && r.bad) { bg = ' style="background:#fef2f2;"'; tag = ' <span class="badge badge-red">Lệch bản đồ!</span>'; }
      if (showErrors && r.miss) { bg = ' style="background:#fffbeb;"'; tag = ' <span class="badge badge-amber">Thiếu trên bản đồ!</span>'; }
      h += '<tr' + bg + '><td>' + r.stt + '</td><td><strong>' + r.name + '</strong>' + tag + '</td><td>' + r.F + '</td><td>' + r.X0 + '</td><td><strong>' + r.Y0 + '</strong></td><td>' + r.a + '</td><td>' + r.m0 + '</td></tr>';
    });
    h += '</tbody></table></div>';
    return h;
  }

  function render(renderType, showErrors) {
    if (renderType === 'img_s22') {
      return '<div class="case-img-wrap" style="max-width:680px;margin:0 auto;"><img src="assets/ch9_s22_mua.png" alt="Slide 22 PTTV_Ch9" class="case-img"/>' +
        (showErrors ?
          '<div class="err-badge" style="left:50%;top:4%">Thiếu tên / Bắc / thời đoạn</div>' +
          '<div class="err-badge" style="left:57%;top:25%">Ký hiệu G3 thiếu chú giải</div>' +
          '<div class="err-badge" style="left:60%;top:33%">Ba Đồn 2166 ∈ 2000–2100!</div>' +
          '<div class="err-badge" style="left:46%;top:39%">3 vòng kín mờ chữ, không trạm</div>' +
          '<div class="err-badge" style="left:72%;top:53%">Thiếu tên Đồng Hới</div>'
          : '') +
        '</div>';
    }
    if (renderType === 'img_s23') {
      return '<div class="case-img-wrap" style="max-width:680px;margin:0 auto;"><img src="assets/ch9_s23_dongchay.png" alt="Slide 23 PTTV_Ch9" class="case-img"/>' +
        (showErrors ?
          '<div class="err-badge" style="left:50%;top:4%">Thiếu tên / Bắc / thời đoạn</div>' +
          '<div class="err-badge" style="left:59%;top:22%">Thiếu 1400 &amp; G3!</div>' +
          '<div class="err-badge" style="left:36%;top:31%">Mai Hoá 1712 ∈ 1600–1700!</div>' +
          '<div class="err-badge" style="left:53%;top:44%">Troóc (1367) trên viền 1400</div>' +
          '<div class="err-badge" style="left:72%;top:55%">Thiếu tên Đồng Hới</div>'
          : '') +
        '</div>';
    }
    if (renderType === 'img_pair_s22_s23') {
      return '<div class="grid-2 pair-img-grid" style="gap:10px;">' +
        '<div><div style="text-align:center;font-size:12px;font-weight:700;color:#0b2545;margin-bottom:4px;">Slide 22: Lượng mưa năm X<sub>0</sub> (mm)</div>' + render('img_s22', showErrors) + '</div>' +
        '<div><div style="text-align:center;font-size:12px;font-weight:700;color:#0b2545;margin-bottom:4px;">Slide 23: Lớp dòng chảy năm Y<sub>0</sub> (mm)</div>' + render('img_s23', showErrors) + '</div>' +
        '</div>';
    }
    var cfgs = getConfigs();
    var entry = cfgs[renderType];
    if (!entry) return '';
    var svg = entry.kind === 'pair'
      ? E().renderPair(entry.left, entry.right, showErrors)
      : '<div style="max-width:680px;margin:0 auto;">' + E().renderSingle(entry.cfg, showErrors) + '</div>';
    if (renderType === 'map_err_table_mismatch') {
      svg += renderCompanionTable(showErrors);
    }
    return svg;
  }

  return {
    render: render,
    getConfigs: getConfigs
  };
})();
