/* ==========================================================================
   Ôn thi Vấn đáp — Phân tích Thủy văn (HMO3501)
   Main SPA Controller (ES2015-safe, zero build, file:// compatible)
   ========================================================================== */
(function () {
  'use strict';

  var STORAGE_KEY = 'pttv_study_v1';
  var EXCLUDED_IDS = [5, 6, 14, 15, 27, 28, 31, 38, 43, 44, 45, 47];

  var RAW_ALL = window.THEORY_RAW || [];
  var QUESTIONS = RAW_ALL.filter(function (q) {
    return EXCLUDED_IDS.indexOf(Number(q.id)) === -1;
  });
  var Q_MAP = {};
  QUESTIONS.forEach(function (q) { Q_MAP[q.id] = q; });

  var EXTRA = window.THEORY_EXTRA || {};
  var TYPOS = window.TEXTBOOK_TYPOS || [];
  var EXCEL_CHAPTERS = window.EXCEL_CHAPTERS || [];
  var HYDRO_DATA = window.HYDRO_DATA || {};
  var FRAMEWORK = window.CHART_FRAMEWORK || [];
  var MAP_TRAPS = window.MAP_TRAPS || [];
  var SLIDES = window.CH9_SLIDES_DETAIL || {};
  var ORAL_SCRIPT = window.ORAL_SCRIPT_S22_23 || [];
  var CHART_CASES = window.CHART_CASES || [];

  var LAB_META = {
    hazen: 'Đường tần suất Pearson III (Hazen)',
    ttest: 'Kiểm định giả thuyết thống kê (Student / Z)',
    reg: 'Hai đường hồi quy & đường tương quan',
    mass: 'Đường lũy tích sai chuẩn Sơn Tây',
    flood: 'Hình thành dòng chảy mặt (Mưa − Thấm)'
  };

  /* ---------- Persistent State ---------- */
  function defaultStore() {
    return { status: {}, stars: {}, chartSolved: {}, examHistory: [] };
  }

  function loadStore() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultStore();
      var parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') return defaultStore();
      return {
        status: parsed.status && typeof parsed.status === 'object' ? parsed.status : {},
        stars: parsed.stars && typeof parsed.stars === 'object' ? parsed.stars : {},
        chartSolved: parsed.chartSolved && typeof parsed.chartSolved === 'object' ? parsed.chartSolved : {},
        examHistory: Array.isArray(parsed.examHistory) ? parsed.examHistory : []
      };
    } catch (e) {
      return defaultStore();
    }
  }

  function saveStore() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    } catch (e) {
      // Ignore storage quota / private mode errors
    }
    updateSidebarStats();
  }

  var store = loadStore();

  /* ---------- UI State ---------- */
  var ui = {
    view: 'dashboard',
    // Theory
    qSearch: '',
    qPart: 'all',     // 'all' | '1' | '2' | '3'
    qFilter: 'all',   // 'all' | 'none' | 'learning' | 'mastered' | 'starred'
    qSelectedId: QUESTIONS.length ? QUESTIONS[0].id : 1,
    qTab: 'short',    // 'short' | 'full' | 'deep'
    flashMode: false,
    flashIdx: 0,
    flashFlipped: false,
    // Excel
    excelChId: EXCEL_CHAPTERS.length ? EXCEL_CHAPTERS[0].id : 'ch4',
    // Charts
    chartTab: 'ch9_slides', // 'framework' | 'ch9_slides' | 'practice'
    showPins22: true,
    showPins23: true,
    activePin22: 1,
    activePin23: 2,
    caseIdx: 0,
    caseState: {}, // { [cid]: { verdict: null|'correct'|'wrong', checked: [], submitted: false, result: null } }
    // Lab params
    lab: {
      xbar: 2000, cv: 0.35, cs: 0.70,
      alpha: 0.05, tObs: 1.65,
      r: 0.85,
      startYear: 1961, endYear: 1990,
      rainPeak: 75, kStable: 18, wetness: 0.40
    },
    // Exam
    examOpts: { diffPart: true, preferUnmastered: true },
    exam: null, // { q1, q2, excel, chart, reveal: {q1,q2,excel,chart}, scores: {q1,q2,excel,chart}, saved }
    timerSec: 900,
    timerRunning: false,
    timerHandle: null
  };

  /* ---------- Helpers ---------- */
  function esc(s) {
    return String(s === undefined || s === null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function foldVi(s) {
    var str = String(s || '').toLowerCase();
    try {
      str = str.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    } catch (e) { /* older runtime */ }
    return str.replace(/đ/g, 'd');
  }

  function md(s) {
    return window.MathMD ? window.MathMD.render(s) : '<p>' + esc(s) + '</p>';
  }

  function mdi(s) {
    return window.MathMD ? window.MathMD.renderInline(s) : esc(s);
  }

  function getStatus(qid) {
    return store.status[qid] || 'none';
  }

  function isStarred(qid) {
    return !!store.stars[qid];
  }

  function statusLabel(st) {
    if (st === 'mastered') return 'Đã thuộc';
    if (st === 'learning') return 'Đang ôn';
    return 'Chưa học';
  }

  function verdictLabel(v) {
    return v === 'correct' ? 'Đúng chuẩn (không lỗi nghiêm trọng)' : 'Có lỗi sai / thiếu sót';
  }

  function partLabel(p) {
    if (Number(p) === 1) return 'Phần I · Khái niệm & PP chung';
    if (Number(p) === 2) return 'Phần II · Xác suất & Thống kê';
    return 'Phần III · Tính toán dòng chảy';
  }

  function diffStars(n) {
    var c = Math.max(1, Math.min(3, Number(n) || 1));
    var out = '';
    for (var i = 0; i < 3; i++) out += i < c ? '★' : '☆';
    return out;
  }

  function fmtTime(sec) {
    var s = Math.max(0, Math.floor(sec));
    var m = Math.floor(s / 60);
    var r = s % 60;
    return (m < 10 ? '0' : '') + m + ':' + (r < 10 ? '0' : '') + r;
  }

  var toastTimer = null;
  function showToast(msg) {
    var el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.remove('hidden');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.classList.add('hidden');
    }, 2400);
  }

  function openLightbox(src, caption) {
    var lb = document.getElementById('lightbox');
    var img = document.getElementById('lightbox-img');
    var cap = document.getElementById('lightbox-caption');
    if (!lb || !img) return;
    img.src = src;
    img.alt = caption || '';
    if (cap) cap.textContent = caption || '';
    lb.classList.remove('hidden');
  }

  function closeLightbox() {
    var lb = document.getElementById('lightbox');
    if (lb) lb.classList.add('hidden');
  }

  function closeMobileMenu() {
    var sb = document.getElementById('sidebar');
    var bd = document.getElementById('sidebar-backdrop');
    if (sb) sb.classList.remove('open');
    if (bd) bd.classList.remove('open');
  }

  function computeStats() {
    var mastered = 0, learning = 0, starred = 0;
    var byPart = { 1: { total: 0, done: 0 }, 2: { total: 0, done: 0 }, 3: { total: 0, done: 0 } };
    QUESTIONS.forEach(function (q) {
      var st = getStatus(q.id);
      if (st === 'mastered') mastered++;
      else if (st === 'learning') learning++;
      if (isStarred(q.id)) starred++;
      var bp = byPart[q.part];
      if (bp) {
        bp.total++;
        if (st === 'mastered') bp.done++;
      }
    });
    var chartPass = 0, chartAttempt = 0;
    CHART_CASES.forEach(function (c) {
      var r = store.chartSolved[c.id];
      if (r) chartAttempt++;
      if (r === 'pass') chartPass++;
    });
    var totalSheets = 0;
    EXCEL_CHAPTERS.forEach(function (ch) { totalSheets += (ch.sheets || []).length; });
    return {
      total: QUESTIONS.length,
      mastered: mastered,
      learning: learning,
      none: QUESTIONS.length - mastered - learning,
      starred: starred,
      pct: QUESTIONS.length ? Math.round(mastered * 100 / QUESTIONS.length) : 0,
      byPart: byPart,
      chartTotal: CHART_CASES.length,
      chartPass: chartPass,
      chartAttempt: chartAttempt,
      examCount: store.examHistory.length,
      totalSheets: totalSheets
    };
  }

  function updateSidebarStats() {
    var st = computeStats();
    var nbT = document.getElementById('nb-theory');
    var nbC = document.getElementById('nb-charts');
    var nbE = document.getElementById('nb-exam');
    var sfPct = document.getElementById('sf-pct');
    var sfFill = document.getElementById('sf-bar-fill');
    if (nbT) nbT.textContent = st.mastered + '/' + st.total;
    if (nbC) nbC.textContent = st.chartPass + '/' + st.chartTotal;
    if (nbE) nbE.textContent = st.examCount + ' lượt';
    if (sfPct) sfPct.textContent = st.pct + '%';
    if (sfFill) sfFill.style.width = st.pct + '%';
  }

  function updateMathIndicator() {
    var el = document.getElementById('math-status');
    if (!el) return;
    if (window.katex && typeof window.katex.renderToString === 'function') {
      el.textContent = 'Toán: KaTeX';
      el.classList.add('online');
    } else {
      el.textContent = 'Toán: Offline';
      el.classList.remove('online');
    }
  }

  /* ---------- Navigation ---------- */
  function navigate(view, opts) {
    opts = opts || {};
    ui.view = view;
    if (view === 'theory') {
      if (opts.qid && Q_MAP[opts.qid]) {
        ui.qSelectedId = Number(opts.qid);
        ui.qSearch = '';
        ui.qPart = 'all';
        ui.qFilter = 'all';
        ui.flashMode = false;
      }
      if (opts.qTab) ui.qTab = opts.qTab;
      if (opts.flashMode !== undefined) ui.flashMode = !!opts.flashMode;
    }
    if (view === 'charts' && opts.chartTab) {
      ui.chartTab = opts.chartTab;
    }
    if (view === 'excel' && opts.chId) {
      ui.excelChId = opts.chId;
    }
    if (view === 'exam' && opts.drawNew) {
      drawNewExam();
    }

    var btns = document.querySelectorAll('.nav-btn');
    for (var i = 0; i < btns.length; i++) {
      var b = btns[i];
      if (b.getAttribute('data-view') === view) b.classList.add('active');
      else b.classList.remove('active');
    }
    closeMobileMenu();
    render(false);

    if (view === 'lab' && opts.labId) {
      setTimeout(function () {
        var target = document.getElementById('lab-' + opts.labId);
        if (target && target.scrollIntoView) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    } else if (!opts.keepScroll) {
      window.scrollTo(0, 0);
    }
  }

  /* ========================================================================
     VIEW 1: DASHBOARD
     ======================================================================== */
  function renderDashboard() {
    var st = computeStats();
    var unmastered = QUESTIONS.filter(function (q) { return getStatus(q.id) !== 'mastered'; });
    var unmasteredSample = unmastered.slice(0, 12);
    var starredQs = QUESTIONS.filter(function (q) { return isStarred(q.id); });

    var avgScore = '—';
    if (store.examHistory.length) {
      var sum = 0;
      store.examHistory.forEach(function (h) { sum += Number(h.total) || 0; });
      avgScore = (sum / store.examHistory.length).toFixed(1) + '/10';
    }

    var html = '';
    html += '<div class="hero-banner">';
    html += '  <div>';
    html += '    <h1>Ôn thi Vấn đáp · Phân tích Thủy văn</h1>';
    html += '    <p>Học phần <strong>HMO3501</strong> (ĐHKHTN – ĐHQGHN). Đầy đủ <strong>35 câu lý thuyết</strong> (đã loại 12 câu bỏ), <strong>5 file bài tập Excel</strong> (' + st.totalSheets + ' sheet), <strong>ảnh gốc bản đồ slide 22–23 Chương 9</strong> kèm 12 ca soi lỗi bản đồ đẳng trị (và đối chiếu <code>TCVN 13615:2022</code>), phòng lab tương tác và giả lập bốc đề.</p>';
    html += '  </div>';
    html += '  <div class="hero-actions">';
    html += '    <button type="button" class="btn btn-primary btn-lg" data-go="exam" data-draw="1">🎯 Bốc đề thi thử ngay</button>';
    html += '    <button type="button" class="btn btn-lg" style="background:rgba(255,255,255,0.14);color:#fff;border-color:rgba(255,255,255,0.35);" data-go="charts" data-ctab="ch9_slides">🗺️ Soi Slide 22–23</button>';
    html += '  </div>';
    html += '</div>';

    // 4 KPI stats
    html += '<div class="grid-4" style="margin-bottom:16px;">';
    html += '  <div class="stat-card"><div class="stat-label">Lý thuyết đã thuộc</div><div class="stat-val">' + st.mastered + '<span style="font-size:15px;color:#64748b;">/' + st.total + '</span></div><div class="progress-track"><div class="progress-fill" style="width:' + st.pct + '%"></div></div><div class="stat-sub" style="margin-top:6px;">Đang ôn: <strong>' + st.learning + '</strong> · Chưa học: <strong>' + st.none + '</strong></div></div>';
    html += '  <div class="stat-card"><div class="stat-label">Soi lỗi bản đồ Ch9</div><div class="stat-val">' + st.chartPass + '<span style="font-size:15px;color:#64748b;">/' + st.chartTotal + '</span></div><div class="progress-track"><div class="progress-fill" style="width:' + Math.round(st.chartPass * 100 / Math.max(1, st.chartTotal)) + '%"></div></div><div class="stat-sub" style="margin-top:6px;">Đã thử: <strong>' + st.chartAttempt + '/' + st.chartTotal + '</strong> bản đồ</div></div>';
    html += '  <div class="stat-card"><div class="stat-label">Bài tập Excel (Ket_qua)</div><div class="stat-val">5 <span style="font-size:15px;color:#64748b;">file</span></div><div class="stat-sub"><strong>' + st.totalSheets + ' sheet</strong> · 2.385 công thức đã kiểm tra<br>Ch4, Ch5, Ch7, Ch8, Ch9</div></div>';
    html += '  <div class="stat-card"><div class="stat-label">Lịch sử thi thử</div><div class="stat-val">' + avgScore + '</div><div class="stat-sub">Đã hoàn thành: <strong>' + st.examCount + ' lượt</strong><br>Đã gắn sao: <strong>' + st.starred + ' câu</strong></div></div>';
    html += '</div>';

    // Exam format cards
    html += '<div class="grid-3" style="margin-bottom:16px;">';
    html += '  <div class="card exam-part-card ep-navy"><div><span class="badge badge-navy">Phần 1 · 2 câu</span><h3 class="card-title" style="margin-top:8px;">2 câu lý thuyết (Cau hoi.doc)</h3><p style="margin:0;font-size:13.5px;color:#475569;">Bốc trong đúng <strong>35 câu hợp lệ</strong>: Phần I (' + st.byPart[1].done + '/' + st.byPart[1].total + '), Phần II (' + st.byPart[2].done + '/' + st.byPart[2].total + '), Phần III (' + st.byPart[3].done + '/' + st.byPart[3].total + '). Có chế độ <em>Ngắn gọn</em> để nói trôi chảy, <em>Đầy đủ</em> để đào sâu và <em>Hiểu bản chất</em> cho câu hỏi vặn.</p></div><button type="button" class="btn btn-soft btn-sm" data-go="theory">Vào học 35 câu →</button></div>';
    html += '  <div class="card exam-part-card"><div><span class="badge badge-teal">Phần 2 · Thực hành</span><h3 class="card-title" style="margin-top:8px;">Hỏi bảo vệ bài tập Excel</h3><p style="margin:0;font-size:13.5px;color:#475569;">Thầy hỏi cách làm, ý nghĩa cột trung gian, tại sao chọn công thức đó và nhận xét kết quả trong 5 file ở thư mục <code>Ket_qua/</code>. Kèm biểu đồ SVG từ số liệu thật và bộ câu hỏi vặn.</p></div><button type="button" class="btn btn-soft btn-sm" data-go="excel">Xem hướng dẫn bảo vệ →</button></div>';
    html += '  <div class="card exam-part-card ep-amber"><div><span class="badge badge-amber">Phần 3 · 1 câu</span><h3 class="card-title" style="margin-top:8px;">Nhận xét bản đồ đẳng trị Ch9</h3><p style="margin:0;font-size:13.5px;color:#475569;">100% <strong>bản đồ đường đẳng trị</strong> kiểu <strong>slide 22–23 PTTV_Ch9</strong> — <strong>kể cả bản đồ vẽ sai</strong>! Gồm khung 5 bước, 10 bẫy kinh điển, ghim soi lỗi trực tiếp trên ảnh gốc, đối chiếu TCVN 13615:2022 và 12 ca luyện mắt.</p></div><button type="button" class="btn btn-soft btn-sm" data-go="charts" data-ctab="practice">Luyện soi lỗi (12 ca) →</button></div>';
    html += '</div>';

    // Excluded 12 strip
    html += '<div class="excluded-strip">';
    html += '  <strong style="color:#b91c1c;">🚫 12 câu ĐÃ LOẠI (không thi, không xuất hiện trong ngân hàng &amp; bốc đề):</strong>';
    EXCLUDED_IDS.forEach(function (id) {
      html += '<span class="excluded-chip">Câu ' + id + '</span>';
    });
    html += '</div>';

    // Quick study shortcuts
    html += '<div class="grid-2" style="margin-bottom:16px;">';
    html += '  <div class="card">';
    html += '    <h3 class="card-title">⚡ Luyện nhanh câu chưa thuộc (' + unmastered.length + ' câu)</h3>';
    if (!unmastered.length) {
      html += '<div class="callout callout-emerald">Tuyệt vời! Bạn đã đánh dấu thuộc cả 35/35 câu. Hãy chuyển sang <strong>Flashcard</strong> hoặc <strong>Thi thử Vấn đáp</strong> để giữ phong độ!</div>';
    } else {
      html += '<p style="margin:0;font-size:13px;color:#64748b;">Bấm vào bất kỳ câu nào để mở ngay phần tóm tắt nói &amp; hỏi vặn:</p>';
      html += '<div class="quick-q-list">';
      unmasteredSample.forEach(function (q) {
        var stq = getStatus(q.id);
        html += '<button type="button" class="quick-q-chip" data-open-q="' + q.id + '" title="' + esc(q.title) + '">Câu ' + q.id + (stq === 'learning' ? ' (đang ôn)' : '') + '</button>';
      });
      if (unmastered.length > unmasteredSample.length) {
        html += '<button type="button" class="quick-q-chip" data-go="theory">+' + (unmastered.length - unmasteredSample.length) + ' câu khác →</button>';
      }
      html += '</div>';
    }
    html += '  </div>';

    html += '  <div class="card">';
    html += '    <h3 class="card-title">⭐ Câu đã gắn sao (' + starredQs.length + ') &amp; Lối tắt</h3>';
    if (starredQs.length) {
      html += '<div class="quick-q-list" style="margin-bottom:10px;">';
      starredQs.forEach(function (q) {
        html += '<button type="button" class="quick-q-chip" data-open-q="' + q.id + '" title="' + esc(q.title) + '">★ Câu ' + q.id + '</button>';
      });
      html += '</div>';
    } else {
      html += '<p style="margin:0 0 10px;font-size:13px;color:#64748b;">Chưa có câu nào được gắn sao. Khi học, hãy bấm nút <strong>☆</strong> ở những câu hay quên hoặc thầy hay hỏi vặn.</p>';
    }
    html += '    <div style="display:flex;flex-wrap:wrap;gap:8px;">';
    html += '      <button type="button" class="btn btn-sm" data-go="theory" data-flash="1">🃏 Lật Flashcard</button>';
    html += '      <button type="button" class="btn btn-sm" data-go="lab">🧪 Mở 5 Phòng lab</button>';
    html += '      <button type="button" class="btn btn-sm" data-go="charts" data-ctab="framework">📋 Khung 5 bước nhận xét</button>';
    html += '    </div>';
    html += '  </div>';
    html += '</div>';

    // Textbook typos table
    html += '<div class="card">';
    html += '  <h3 class="card-title">⚠️ Bảng tổng hợp lỗi in / khác biệt trong slide &amp; giáo trình (nên nhớ để không mất điểm oan!)</h3>';
    html += '  <p style="margin:0 0 10px;font-size:13.5px;color:#475569;">Khi thầy hỏi công thức mà bạn chỉ ra được chỗ giáo trình/slide gõ nhầm và nêu đúng dạng chuẩn, rất dễ ghi điểm cộng hiểu bản chất:</p>';
    html += '  <div class="data-table-wrap"><table class="data-table"><thead><tr><th style="width:20%;">Vị trí</th><th style="width:24%;">In trong slide / sách</th><th style="width:24%;">Dạng đúng / chuẩn</th><th>Giải thích ngắn</th></tr></thead><tbody>';
    TYPOS.forEach(function (t) {
      html += '<tr>';
      html += '<td><strong>' + esc(t.where) + '</strong></td>';
      html += '<td style="color:#b91c1c;">' + mdi(t.printed) + '</td>';
      html += '<td style="color:#047857;font-weight:600;">' + mdi(t.correct) + '</td>';
      html += '<td>' + mdi(t.why) + '</td>';
      html += '</tr>';
    });
    html += '  </tbody></table></div>';
    html += '</div>';

    return html;
  }

  /* ========================================================================
     VIEW 2: THEORY & FLASHCARDS
     ======================================================================== */
  function getFilteredQuestions() {
    var kw = foldVi(ui.qSearch).trim();
    return QUESTIONS.filter(function (q) {
      if (ui.qPart !== 'all' && String(q.part) !== ui.qPart) return false;
      var st = getStatus(q.id);
      if (ui.qFilter === 'starred' && !isStarred(q.id)) return false;
      if (ui.qFilter !== 'all' && ui.qFilter !== 'starred' && st !== ui.qFilter) return false;
      if (kw) {
        var ex = EXTRA[q.id] || {};
        var hay = foldVi('cau ' + q.id + ' ' + q.title + ' ' + (ex.chapter || '') + ' ' + (ex.flashKeys || []).join(' '));
        if (hay.indexOf(kw) === -1) return false;
      }
      return true;
    });
  }

  function renderTheoryBody() {
    var list = getFilteredQuestions();
    var countEl = document.getElementById('theory-count');
    if (countEl) countEl.textContent = 'Hiển thị ' + list.length + '/' + QUESTIONS.length + ' câu';

    if (!list.length) {
      return '<div class="card" style="text-align:center;padding:32px;"><p style="margin:0 0 10px;">Không tìm thấy câu hỏi nào khớp bộ lọc hiện tại.</p><button type="button" class="btn btn-sm" id="btn-clear-qfilter">Xóa bộ lọc</button></div>';
    }

    if (ui.flashMode) {
      if (ui.flashIdx >= list.length) ui.flashIdx = 0;
      if (ui.flashIdx < 0) ui.flashIdx = list.length - 1;
      var fq = list[ui.flashIdx];
      var fex = EXTRA[fq.id] || {};
      var fst = getStatus(fq.id);
      var fstar = isStarred(fq.id);
      var fh = '<div class="flash-wrap">';
      fh += '  <div class="flash-controls" style="margin-bottom:6px;">';
      fh += '    <span class="badge badge-navy">Thẻ ' + (ui.flashIdx + 1) + ' / ' + list.length + ' · ' + esc(fex.chapter || ('Phần ' + fq.part)) + '</span>';
      fh += '    <div style="display:flex;gap:6px;align-items:center;">';
      fh += '      <span class="badge ' + (fst === 'mastered' ? 'badge-emerald' : (fst === 'learning' ? 'badge-amber' : 'badge-slate')) + '">' + statusLabel(fst) + '</span>';
      fh += '      <button type="button" class="star-btn ' + (fstar ? 'starred' : '') + '" data-star="' + fq.id + '" title="Gắn sao">' + (fstar ? '★' : '☆') + '</button>';
      fh += '    </div>';
      fh += '  </div>';
      fh += '  <div class="flash-scene" id="flash-scene" title="Bấm hoặc nhấn phím Space để lật thẻ">';
      fh += '    <div class="flash-card ' + (ui.flashFlipped ? 'flipped' : '') + '">';
      fh += '      <div class="flash-face flash-front">';
      fh += '        <div style="display:flex;justify-content:space-between;align-items:center;"><span class="badge badge-teal">Câu ' + fq.id + '</span><span style="font-size:12px;color:#d97706;">Độ khó: ' + diffStars(fex.difficulty) + '</span></div>';
      fh += '        <div class="flash-q">' + mdi(fq.title) + '</div>';
      fh += '        <div class="flash-hint">👆 Bấm vào thẻ (hoặc nhấn <strong>Space</strong>) để lật xem ý chính</div>';
      fh += '      </div>';
      fh += '      <div class="flash-face flash-back">';
      fh += '        <div>';
      fh += '          <div style="font-weight:700;color:#0f766e;margin-bottom:8px;">🔑 Từ khóa &amp; khung ý trả lời nhanh (Câu ' + fq.id + '):</div>';
      fh += '          <div class="flash-keys">';
      (fex.flashKeys || []).forEach(function (k) {
        fh += '<span class="flash-key-pill">' + mdi(k) + '</span>';
      });
      fh += '          </div>';
      if (fex.keyTip) {
        fh += '<div class="callout callout-amber" style="margin-top:8px;"><div class="callout-title">💡 Mẹo ăn điểm</div>' + mdi(fex.keyTip) + '</div>';
      }
      fh += '        </div>';
      fh += '        <div style="display:flex;justify-content:space-between;align-items:center;margin-top:12px;flex-wrap:wrap;gap:8px;">';
      fh += '          <button type="button" class="btn btn-sm" id="btn-flash-read" data-qid="' + fq.id + '">Đọc bài chi tiết →</button>';
      fh += '          <span class="flash-hint">Bấm lại để úp thẻ</span>';
      fh += '        </div>';
      fh += '      </div>';
      fh += '    </div>';
      fh += '  </div>';
      fh += '  <div class="flash-controls">';
      fh += '    <button type="button" class="btn" id="btn-flash-prev">← Thẻ trước</button>';
      fh += '    <div class="status-btns">';
      fh += '      <button type="button" class="st-btn ' + (fst === 'none' ? 'active-none' : '') + '" data-set-st="none" data-qid="' + fq.id + '">Chưa học</button>';
      fh += '      <button type="button" class="st-btn ' + (fst === 'learning' ? 'active-learning' : '') + '" data-set-st="learning" data-qid="' + fq.id + '">Đang ôn</button>';
      fh += '      <button type="button" class="st-btn ' + (fst === 'mastered' ? 'active-mastered' : '') + '" data-set-st="mastered" data-qid="' + fq.id + '">✓ Đã thuộc</button>';
      fh += '    </div>';
      fh += '    <button type="button" class="btn btn-primary" id="btn-flash-next">Thẻ sau →</button>';
      fh += '  </div>';
      fh += '</div>';
      return fh;
    }

    // Normal split view
    var curIdx = -1;
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === ui.qSelectedId) { curIdx = i; break; }
    }
    if (curIdx === -1) {
      curIdx = 0;
      ui.qSelectedId = list[0].id;
    }
    var q = list[curIdx];
    var ex = EXTRA[q.id] || {};
    var st = getStatus(q.id);
    var starred = isStarred(q.id);

    var h = '<div class="theory-layout">';
    // Left list
    h += '<div class="q-list-panel" id="q-list-panel">';
    list.forEach(function (item) {
      var ist = getStatus(item.id);
      var active = item.id === q.id ? ' active' : '';
      h += '<button type="button" class="q-item' + active + '" data-sel-q="' + item.id + '">';
      h += '  <span class="q-num st-' + ist + '">' + item.id + '</span>';
      h += '  <span class="q-item-text">' + mdi(item.title) + '</span>';
      if (isStarred(item.id)) h += '<span class="q-star-ind" title="Đã gắn sao">★</span>';
      h += '</button>';
    });
    h += '</div>';

    // Right detail
    h += '<div class="q-detail-card">';
    h += '  <div class="q-detail-meta">';
    h += '    <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;">';
    h += '      <span class="badge badge-navy">Câu ' + q.id + '</span>';
    h += '      <span class="badge badge-slate">' + esc(partLabel(q.part)) + '</span>';
    if (ex.chapter) h += '      <span class="badge badge-teal">' + esc(ex.chapter) + '</span>';
    h += '      <span class="badge badge-amber" title="Mức độ khó">Khó: ' + diffStars(ex.difficulty) + '</span>';
    h += '    </div>';
    h += '    <div style="display:flex;gap:6px;align-items:center;">';
    h += '      <button type="button" class="star-btn ' + (starred ? 'starred' : '') + '" data-star="' + q.id + '" title="Gắn sao câu này">' + (starred ? '★ Đã sao' : '☆ Gắn sao') + '</button>';
    h += '    </div>';
    h += '  </div>';

    h += '  <h2 class="q-detail-title">' + mdi(q.title) + '</h2>';

    h += '  <div class="tabs-bar">';
    h += '    <button type="button" class="tab-btn ' + (ui.qTab === 'short' ? 'active' : '') + '" data-qtab="short">⚡ Ngắn gọn (thi nói)</button>';
    h += '    <button type="button" class="tab-btn ' + (ui.qTab === 'full' ? 'active' : '') + '" data-qtab="full">📖 Đầy đủ (ôn sâu)</button>';
    h += '    <button type="button" class="tab-btn ' + (ui.qTab === 'deep' ? 'active' : '') + '" data-qtab="deep">🧠 Hiểu bản chất &amp; Vấn đáp</button>';
    h += '  </div>';

    if (ui.qTab === 'short') {
      if (ex.keyTip) {
        h += '<div class="callout callout-amber"><div class="callout-title">💡 Chốt nhanh trước khi nói</div>' + mdi(ex.keyTip) + '</div>';
      }
      h += '<div class="md-body">' + md(q.shortMd) + '</div>';
    } else if (ui.qTab === 'full') {
      h += '<div class="md-body">' + md(q.fullMd) + '</div>';
    } else {
      if (ex.flashKeys && ex.flashKeys.length) {
        h += '<div style="margin-bottom:12px;"><strong style="font-size:13px;color:#475569;">Từ khóa xương sống:</strong><div class="flash-keys">';
        ex.flashKeys.forEach(function (k) { h += '<span class="flash-key-pill">' + mdi(k) + '</span>'; });
        h += '</div></div>';
      }
      if (ex.intuition) {
        h += '<div class="callout callout-teal"><div class="callout-title">🌊 Giải thích trực giác (dễ hiểu bản chất)</div><div class="md-body">' + md(ex.intuition) + '</div></div>';
      }
      if (ex.keyTip) {
        h += '<div class="callout callout-amber"><div class="callout-title">💡 Mẹo ghi điểm &amp; tránh bẫy</div><div class="md-body">' + md(ex.keyTip) + '</div></div>';
      }
      if (ex.labLink && LAB_META[ex.labLink]) {
        h += '<div style="margin:12px 0;"><button type="button" class="btn btn-soft" data-go-lab="' + esc(ex.labLink) + '">🧪 Mở mô phỏng tương tác: ' + esc(LAB_META[ex.labLink]) + ' →</button></div>';
      }
      var probes = ex.probes || [];
      h += '<h3 class="card-title" style="margin-top:16px;">🎤 Thầy hỏi vặn — Mình trả lời (' + probes.length + ' câu)</h3>';
      if (probes.length) {
        probes.forEach(function (pr) {
          h += '<details class="accordion-item"><summary><span>' + mdi(pr.q) + '</span></summary><div class="accordion-body md-body">' + md(pr.a) + '</div></details>';
        });
      } else {
        h += '<p style="color:#64748b;font-size:13.5px;">Xem thêm tab Đầy đủ để nắm các chi tiết chứng minh.</p>';
      }
    }

    h += '  <div class="status-bar">';
    h += '    <div class="status-btns">';
    h += '      <button type="button" class="st-btn ' + (st === 'none' ? 'active-none' : '') + '" data-set-st="none" data-qid="' + q.id + '">Chưa học</button>';
    h += '      <button type="button" class="st-btn ' + (st === 'learning' ? 'active-learning' : '') + '" data-set-st="learning" data-qid="' + q.id + '">Đang ôn</button>';
    h += '      <button type="button" class="st-btn ' + (st === 'mastered' ? 'active-mastered' : '') + '" data-set-st="mastered" data-qid="' + q.id + '">✓ Đã thuộc</button>';
    h += '    </div>';
    h += '    <div style="display:flex;gap:8px;align-items:center;">';
    h += '      <span style="font-size:12px;color:#64748b;">Phím ← / →</span>';
    h += '      <button type="button" class="btn btn-sm" id="btn-q-prev"' + (curIdx <= 0 ? ' disabled' : '') + '>← Câu trước</button>';
    h += '      <button type="button" class="btn btn-primary btn-sm" id="btn-q-next"' + (curIdx >= list.length - 1 ? ' disabled' : '') + '>Câu sau →</button>';
    h += '    </div>';
    h += '  </div>';
    h += '</div>'; // detail
    h += '</div>'; // layout
    return h;
  }

  function renderTheory() {
    var st = computeStats();
    var html = '<div class="page-head">';
    html += '  <div><h1 class="page-title">📘 Ngân hàng 35 câu Lý thuyết</h1><p class="page-sub">Đã loại đúng 12 câu bỏ (5, 6, 14, 15, 27, 28, 31, 38, 43, 44, 45, 47). Hỗ trợ tìm không dấu &amp; phím ←/→.</p></div>';
    html += '  <div style="display:flex;gap:8px;">';
    html += '    <button type="button" class="btn ' + (ui.flashMode ? 'btn-navy' : '') + '" id="btn-toggle-flash">' + (ui.flashMode ? '📖 Quay lại chế độ đọc' : '🃏 Chế độ Flashcard') + '</button>';
    html += '  </div>';
    html += '</div>';

    html += '<div class="theory-toolbar">';
    html += '  <input type="search" id="q-search" class="search-input" placeholder="Tìm theo số câu hoặc từ khóa (VD: 21, pearson, tuong quan, hazen...)" value="' + esc(ui.qSearch) + '">';
    html += '  <select id="q-filter" class="select-input" aria-label="Lọc trạng thái">';
    html += '    <option value="all"' + (ui.qFilter === 'all' ? ' selected' : '') + '>Mọi trạng thái</option>';
    html += '    <option value="none"' + (ui.qFilter === 'none' ? ' selected' : '') + '>Chưa học (' + st.none + ')</option>';
    html += '    <option value="learning"' + (ui.qFilter === 'learning' ? ' selected' : '') + '>Đang ôn (' + st.learning + ')</option>';
    html += '    <option value="mastered"' + (ui.qFilter === 'mastered' ? ' selected' : '') + '>Đã thuộc (' + st.mastered + ')</option>';
    html += '    <option value="starred"' + (ui.qFilter === 'starred' ? ' selected' : '') + '>Đã gắn sao (' + st.starred + ')</option>';
    html += '  </select>';
    html += '  <span id="theory-count" class="badge badge-slate"></span>';
    html += '</div>';

    html += '<div class="pill-group">';
    html += '  <button type="button" class="pill-btn ' + (ui.qPart === 'all' ? 'active' : '') + '" data-qpart="all">Tất cả (' + st.total + ')</button>';
    html += '  <button type="button" class="pill-btn ' + (ui.qPart === '1' ? 'active' : '') + '" data-qpart="1">Phần I (' + st.byPart[1].total + ')</button>';
    html += '  <button type="button" class="pill-btn ' + (ui.qPart === '2' ? 'active' : '') + '" data-qpart="2">Phần II (' + st.byPart[2].total + ')</button>';
    html += '  <button type="button" class="pill-btn ' + (ui.qPart === '3' ? 'active' : '') + '" data-qpart="3">Phần III (' + st.byPart[3].total + ')</button>';
    html += '</div>';

    html += '<div id="theory-body">' + renderTheoryBody() + '</div>';
    return html;
  }

  /* ========================================================================
     VIEW 3: EXCEL DEFENSE
     ======================================================================== */
  function renderExcel() {
    var ch = EXCEL_CHAPTERS[0];
    for (var i = 0; i < EXCEL_CHAPTERS.length; i++) {
      if (EXCEL_CHAPTERS[i].id === ui.excelChId) { ch = EXCEL_CHAPTERS[i]; break; }
    }
    var html = '<div class="page-head">';
    html += '  <div><h1 class="page-title">📊 Bảo vệ bài tập Excel</h1><p class="page-sub">Giải thích chi tiết cách làm, lý do tạo cột trung gian, công thức, biểu đồ số liệu thật và câu thầy hay hỏi vặn cho cả 5 file trong <code>Ket_qua/</code>.</p></div>';
    html += '</div>';

    html += '<div class="tabs-bar">';
    EXCEL_CHAPTERS.forEach(function (c) {
      html += '<button type="button" class="tab-btn ' + (c.id === ch.id ? 'active' : '') + '" data-ech="' + esc(c.id) + '">' + esc(c.label) + ' (' + c.sheets.length + ' sheet)</button>';
    });
    html += '</div>';

    var excelRel = ch.file.replace(/^Ket_qua[\\/]/i, '');
    html += '<div class="callout callout-teal" style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;">';
    html += '  <div><div class="callout-title">📁 ' + mdi(ch.title) + '</div><div>File gốc: <a href="../Ket_qua/' + encodeURIComponent(excelRel) + '" target="_blank" rel="noopener"><code>Ket_qua/' + esc(excelRel) + '</code></a> (mở song song khi luyện trình bày)</div></div>';
    html += '  <span class="badge badge-teal">' + ch.sheets.length + ' sheet</span>';
    html += '</div>';

    ch.sheets.forEach(function (sh, idx) {
      html += '<div class="card">';
      html += '  <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;">';
      html += '    <span class="badge badge-navy">Sheet ' + (idx + 1) + ': ' + esc(sh.name) + '</span>';
      html += '  </div>';
      html += '  <h2 class="card-title" style="font-size:17.5px;">' + mdi(sh.title) + '</h2>';
      if (sh.prompt) {
        html += '  <div class="callout" style="margin-top:6px;"><div class="callout-title">📝 Đề bài</div>' + mdi(sh.prompt) + '</div>';
      }

      if (sh.kpis && sh.kpis.length) {
        html += '  <div class="kpi-grid">';
        sh.kpis.forEach(function (k) {
          html += '<div class="kpi-box"><div class="kpi-lbl">' + mdi(k.label) + '</div><div class="kpi-v">' + mdi(k.val) + '</div></div>';
        });
        html += '  </div>';
      }

      if (sh.chartType && window.HydroViz) {
        html += '  <div class="chart-frame">' + window.HydroViz.renderExcelChart(sh.chartType) + '</div>';
      }

      if (sh.steps && sh.steps.length) {
        html += '  <h3 class="card-title" style="margin-top:14px;">🔧 Các cột trung gian &amp; công thức Excel</h3>';
        html += '  <div class="data-table-wrap"><table class="data-table"><thead><tr><th style="width:22%;">Cột / Bước</th><th style="width:32%;">Công thức / Hàm Excel</th><th>Tại sao làm vậy?</th></tr></thead><tbody>';
        sh.steps.forEach(function (sp) {
          html += '<tr>';
          html += '<td><strong>' + mdi(sp.col) + '</strong></td>';
          html += '<td><span class="formula-code">' + esc(sp.formula) + '</span></td>';
          html += '<td>' + mdi(sp.why) + '</td>';
          html += '</tr>';
        });
        html += '  </tbody></table></div>';
      }

      if (sh.conclusion) {
        html += '  <div class="callout callout-emerald"><div class="callout-title">✅ Nhận xét &amp; kết luận (nói với thầy)</div><div class="md-body">' + md(sh.conclusion) + '</div></div>';
      }

      if (sh.qa && sh.qa.length) {
        html += '  <h3 class="card-title" style="margin-top:14px;">🎤 Thầy hỏi vặn — Mình trả lời</h3>';
        sh.qa.forEach(function (item) {
          html += '<details class="accordion-item"><summary><span>' + mdi(item.q) + '</span></summary><div class="accordion-body md-body">' + md(item.a) + '</div></details>';
        });
      }
      html += '</div>';
    });

    return html;
  }

  /* ========================================================================
     VIEW 4: CHARTS CH9 & ERROR-SPOTTING
     ======================================================================== */
  function getCaseState(cid) {
    if (!ui.caseState[cid]) {
      ui.caseState[cid] = { verdict: null, checked: [], submitted: false, result: null };
    }
    return ui.caseState[cid];
  }

  function renderSlidePinPanel(key, showPins, activePinId) {
    var sl = SLIDES[key];
    if (!sl) return '';
    var pins = sl.pins || [];
    var activePin = pins[0];
    for (var i = 0; i < pins.length; i++) {
      if (pins[i].id === activePinId) { activePin = pins[i]; break; }
    }
    var h = '<div class="card" style="margin-top:0;">';
    h += '  <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;margin-bottom:8px;">';
    h += '    <h3 class="card-title" style="margin:0;font-size:15.5px;">' + esc(sl.title) + '</h3>';
    h += '    <button type="button" class="btn btn-sm" data-toggle-pins="' + key + '">' + (showPins ? 'Ẩn ghim' : 'Hiện ghim') + '</button>';
    h += '  </div>';
    h += '  <div class="pin-legend">';
    h += '    <span><span class="pin-dot" style="background:#dc2626;"></span>Lỗi/thiếu</span>';
    h += '    <span><span class="pin-dot" style="background:#d97706;"></span>Cần lưu ý</span>';
    h += '    <span><span class="pin-dot" style="background:#059669;"></span>Đúng chuẩn</span>';
    h += '    <span style="color:#64748b;margin-left:auto;">Bấm ảnh để phóng to</span>';
    h += '  </div>';
    h += '  <div class="map-stage">';
    h += '    <img src="' + esc(sl.img) + '" alt="' + esc(sl.title) + '" data-zoom-src="' + esc(sl.img) + '" data-zoom-cap="' + esc(sl.title) + '">';
    if (showPins) {
      pins.forEach(function (p) {
        var cls = 'map-pin pin-' + p.kind + (activePin && p.id === activePin.id ? ' active' : '');
        h += '<button type="button" class="' + cls + '" style="left:' + p.x + '%;top:' + p.y + '%;" data-pin-slide="' + key + '" data-pin-id="' + p.id + '" title="' + esc(p.title) + '">' + p.id + '</button>';
      });
    }
    h += '  </div>';
    if (activePin) {
      var kindLbl = activePin.kind === 'err' ? '❌ Lỗi / thiếu sót' : (activePin.kind === 'warn' ? '⚠️ Cần lưu ý' : '✅ Điểm đúng chuẩn');
      h += '  <div class="pin-detail-box pd-' + activePin.kind + '">';
      h += '    <div style="font-weight:700;margin-bottom:4px;">Ghim #' + activePin.id + ' · ' + kindLbl + ': ' + mdi(activePin.title) + '</div>';
      h += '    <div style="font-size:13.5px;">' + mdi(activePin.text) + '</div>';
      h += '  </div>';
    }
    h += '</div>';
    return h;
  }

  function renderChartsFramework() {
    var h = '<div class="card">';
    h += '  <h2 class="card-title">🧭 Khung 5 bước vàng để nhận xét MỌI bản đồ đường đẳng trị thủy văn</h2>';
    h += '  <p style="margin:0 0 12px;font-size:13.8px;color:#475569;">Khi thầy vừa mở một bản đồ đẳng trị X<sub>0</sub>, Y<sub>0</sub> hay M<sub>0</sub> (kiểu slide 22–23), đừng cuống đọc ngay con số. Hãy đi đúng 5 bước sau — vừa không sót lỗi, vừa thể hiện tư duy chuyên ngành:</p>';
    h += '  <div style="display:flex;flex-direction:column;gap:10px;">';
    FRAMEWORK.forEach(function (f) {
      h += '<div class="step-card"><div class="step-num">' + f.step + '</div><div><strong style="color:#0b2545;font-size:14.5px;">' + mdi(f.title) + '</strong><p style="margin:3px 0 0;font-size:13.6px;color:#334155;">' + mdi(f.desc) + '</p></div></div>';
    });
    h += '  </div>';
    h += '</div>';

    h += '<div class="card">';
    h += '  <h2 class="card-title">🚩 Checklist 10 cái bẫy kinh điển (thầy có thể đưa hình vẽ sai!)</h2>';
    h += '  <div class="grid-2">';
    MAP_TRAPS.forEach(function (tr, i) {
      h += '<div class="trap-card"><strong>' + (i + 1) + '. ' + mdi(tr.title) + '</strong><p>' + mdi(tr.detail) + '</p></div>';
    });
    h += '  </div>';
    h += '</div>';
    return h;
  }

  function renderChartsSlides() {
    var h = '<div class="callout callout-amber"><div class="callout-title">🔍 Ảnh gốc trích xuất trực tiếp từ <code>PTTV_Ch9.pdf</code> (không nén)</div>Bấm vào từng <strong>ghim số</strong> trên bản đồ Slide 22 &amp; 23 để xem lỗi/đặc điểm tại đúng vị trí, hoặc bấm vào ảnh để phóng to toàn màn hình. Lưu ý: thanh thước tỷ lệ ở góc dưới đọc là <strong>30 (Km)</strong> (đường kinh tuyến chấm chạy qua chữ <code>m</code>), và đường gần Ba Đồn là <strong>2100</strong> (không phải 2150).</div>';

    h += '<div class="grid-2" style="margin-bottom:16px;">';
    h += renderSlidePinPanel('s22', ui.showPins22, ui.activePin22);
    h += renderSlidePinPanel('s23', ui.showPins23, ui.activePin23);
    h += '</div>';

    // Slide 21 table comparison
    var qbNotes = {
      'Minh Hoá': 'Có tên trên bản đồ; $Z_0 = 698$ mm',
      'Troóc': '⚠️ Slide 23: $Y_0 = 1367$ nằm **đè trực tiếp** lên viền vòng kín `1400`',
      'Đồng Tâm': 'Tây Bắc (thượng nguồn sông Gianh), $Y_0$ cao nhất (1829 mm)',
      'Mai Hoá': '⚠️ Slide 23: $Y_0 = 1712$ nhưng chấm đỏ nằm giữa `1600–1700` (dưới đường `1700`)! Slide 22: 3 vòng kín về phía Troóc',
      'Ba Đồn': '⚠️ Slide 22: $X_0 = 2166$ nhưng sao nằm giữa `2000–2100`!',
      'Lệ Thuỷ': 'Trung/hạ lưu Kiến Giang (tây nam Đồng Hới)',
      'Kiến Giang': 'Mưa cao (2503 mm), $Z_0 = 837$ mm',
      'Tám Lu': '❌ Có ở bảng slide 21 nhưng KHÔNG có tên trên bản đồ 22–23',
      'Đồng Hới': '⚠️ Có chấm sao đỏ (nam Việt Trung) nhưng THIẾU tên trạm'
    };
    h += '<div class="card">';
    h += '  <h3 class="card-title">📋 Đối chiếu bảng Slide 21 (9 trạm Quảng Bình) với Bản đồ Slide 22–23</h3>';
    h += '  <div class="callout callout-red" style="margin-top:4px;"><div class="callout-title">⚠️ Lỗi tiêu đề cột ở Slide 21!</div>' + mdi('Cột cuối trong slide ghi nhầm là **$Q_0$ (m³/s)**, nhưng thực chất mọi giá trị đều bằng $Y_0 / 31{,}546$ → đó là **mô-đun dòng chảy $M_0$ (l/s·km²)**! Lưu lượng thực $Q_0 = M_0 \\cdot F / 1000$ được tính bổ sung ở cột bên cạnh.') + '</div>';
    h += '  <div class="data-table-wrap"><table class="data-table"><thead><tr><th>STT</th><th>Sông</th><th>Trạm</th><th>F (km²)</th><th>X<sub>0</sub> (mm)</th><th>Y<sub>0</sub> (mm)</th><th>Z<sub>0</sub> (mm)</th><th>α<sub>0</sub></th><th>M<sub>0</sub> (l/s·km²)<br><small style="font-weight:400;">(slide ghi Q<sub>0</sub>)</small></th><th>Q<sub>0</sub> thực<br>(m³/s)</th><th>Đối chiếu bản đồ 22–23</th></tr></thead><tbody>';
    (HYDRO_DATA.quangBinh || []).forEach(function (r) {
      var z0 = r.X0 - r.Y0;
      h += '<tr>';
      h += '<td>' + r.stt + '</td>';
      h += '<td>' + esc(r.river) + '</td>';
      h += '<td><strong>' + esc(r.name) + '</strong></td>';
      h += '<td>' + r.F + '</td>';
      h += '<td>' + r.X0 + '</td>';
      h += '<td>' + r.Y0 + '</td>';
      h += '<td>' + z0 + '</td>';
      h += '<td>' + r.a.toFixed(2) + '</td>';
      h += '<td><strong>' + r.m0 + '</strong></td>';
      h += '<td>' + r.q0 + '</td>';
      h += '<td style="font-size:12.6px;">' + mdi(qbNotes[r.name] || '') + '</td>';
      h += '</tr>';
    });
    h += '  </tbody></table></div>';
    h += '</div>';

    // Oral script
    h += '<div class="card">';
    h += '  <h3 class="card-title">🎤 Bài nói mẫu 2 phút cho cặp Slide 22–23 (học thuộc dàn ý này!)</h3>';
    h += '  <div class="callout callout-emerald">';
    ORAL_SCRIPT.forEach(function (para, idx) {
      h += '<div class="md-body" style="' + (idx > 0 ? 'margin-top:10px;padding-top:10px;border-top:1px dashed #a7f3d0;' : '') + '">' + md(para) + '</div>';
    });
    h += '  </div>';
    h += '</div>';

    // Real national isoline maps from TCVN 13615:2022
    h += '<div class="card" style="margin-top:16px;">';
    h += '  <h3 class="card-title">🇻🇳 Tham khảo bản đồ đường đẳng trị toàn quốc thật trong <code>TCVN 13615:2022</code></h3>';
    h += '  <p style="margin:0 0 12px;font-size:13.4px;color:#475569;">Trích xuất trực tiếp từ <code>TCVNTV_2022.pdf</code> (tr. 125 &amp; tr. 141) để đối chiếu bố cục bản đồ chuẩn và kiểm tra nhanh dải giá trị của tỉnh Quảng Bình. <em>Bấm vào từng bản đồ để phóng to đọc nhãn số.</em></p>';
    h += '  <div class="grid-2">';
    ['tcvn_a2', 'tcvn_b1'].forEach(function (k) {
      var sl = SLIDES[k];
      if (!sl) return;
      h += '<div class="card" style="margin-top:0;background:#f8fafc;">';
      h += '  <h4 style="margin:0 0 8px;font-size:14.2px;color:#0b2545;">' + esc(sl.title) + '</h4>';
      h += '  <div class="chart-frame" style="padding:6px;background:#fff;"><img src="' + esc(sl.img) + '" alt="' + esc(sl.title) + '" class="tcvn-img" data-zoom-src="' + esc(sl.img) + '" data-zoom-cap="' + esc(sl.title) + '"></div>';
      h += '  <ul class="md-list" style="padding-left:18px;font-size:13px;margin-bottom:0;">';
      (sl.points || []).forEach(function (pt) {
        h += '<li style="margin-bottom:5px;">' + mdi(pt) + '</li>';
      });
      h += '  </ul>';
      h += '</div>';
    });
    h += '  </div>';
    h += '</div>';

    // Slide 7 & 13 (secondary non-map figures, collapsed)
    h += '<details class="accordion-item" style="margin-top:16px;">';
    h += '  <summary><span>📎 Tham khảo thêm 2 hình phụ khác trong PTTV_Ch9 (Slide 7 &amp; Slide 13 — không phải bản đồ đẳng trị)</span></summary>';
    h += '  <div class="accordion-body">';
    h += '    <div class="grid-2">';
    ['s07', 's13'].forEach(function (k) {
      var sl = SLIDES[k];
      if (!sl) return;
      h += '<div class="card" style="margin-top:0;">';
      h += '  <h3 class="card-title" style="font-size:15px;">' + esc(sl.title) + '</h3>';
      h += '  <div class="chart-frame" style="padding:6px;"><img src="' + esc(sl.img) + '" alt="' + esc(sl.title) + '" style="width:100%;border-radius:6px;cursor:zoom-in;" data-zoom-src="' + esc(sl.img) + '" data-zoom-cap="' + esc(sl.title) + '"></div>';
      h += '  <ul class="md-list" style="padding-left:18px;font-size:13.2px;">';
      (sl.points || []).forEach(function (pt) {
        h += '<li style="margin-bottom:6px;">' + mdi(pt) + '</li>';
      });
      h += '  </ul>';
      h += '</div>';
    });
    h += '    </div>';
    h += '  </div>';
    h += '</details>';
    return h;
  }

  function renderChartsPractice() {
    var st = computeStats();
    var c = CHART_CASES[ui.caseIdx] || CHART_CASES[0];
    var cs = getCaseState(c.id);

    var nOk = CHART_CASES.filter(function (x) { return x.isCorrect; }).length;
    var nErr = CHART_CASES.length - nOk;
    var h = '<div class="card" style="margin-bottom:14px;">';
    h += '  <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:10px;">';
    h += '    <div><strong>Chọn tình huống luyện tập (' + CHART_CASES.length + ' bản đồ đẳng trị: ' + nOk + ' đúng chuẩn, ' + nErr + ' có lỗi/thiếu sót)</strong></div>';
    h += '    <span class="badge badge-teal">Đạt chuẩn: ' + st.chartPass + ' / ' + st.chartTotal + '</span>';
    h += '  </div>';
    h += '  <div class="case-strip">';
    CHART_CASES.forEach(function (item, idx) {
      var prev = store.chartSolved[item.id];
      var cls = 'case-chip' + (idx === ui.caseIdx ? ' active' : '') + (prev ? ' solved-' + prev : '');
      var mark = prev === 'pass' ? ' ✓' : (prev === 'partial' ? ' ~' : (prev === 'fail' ? ' ✗' : ''));
      h += '<button type="button" class="' + cls + '" data-case-idx="' + idx + '">Ca ' + (idx + 1) + mark + '</button>';
    });
    h += '  </div>';
    h += '</div>';

    h += '<div class="card">';
    h += '  <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;">';
    h += '    <span class="badge badge-navy">' + esc(c.category) + '</span>';
    h += '    <span style="font-size:12.5px;color:#64748b;">Ca ' + (ui.caseIdx + 1) + ' / ' + CHART_CASES.length + '</span>';
    h += '  </div>';
    h += '  <h2 class="card-title" style="font-size:18px;">' + mdi(c.title) + '</h2>';

    h += '  <div class="chart-frame" style="background:#fff;padding:10px;">' + window.HydroViz.renderCaseVisual(c.renderType, !!cs.submitted) + '</div>';
    if (c.renderType.indexOf('img_') === 0) {
      h += '  <div style="text-align:center;font-size:12px;color:#64748b;margin:-10px 0 10px;">💡 Mẹo: bấm trực tiếp vào ảnh gốc để phóng to soi rõ từng đường đẳng trị &amp; tên trạm.</div>';
    }

    h += '  <p style="font-weight:600;color:#0b2545;margin:12px 0 6px;">' + mdi(c.question) + '</p>';
    h += '  <div style="font-size:13px;color:#475569;margin-bottom:6px;"><strong>Bước 1:</strong> Đánh giá tổng thể bản đồ này:</div>';
    h += '  <div class="verdict-row">';
    h += '    <button type="button" class="verdict-btn ' + (cs.verdict === 'correct' ? 'sel-correct' : '') + '" data-verdict="correct"' + (cs.submitted ? ' disabled' : '') + '>✅ Đúng chuẩn (không lỗi nghiêm trọng)</button>';
    h += '    <button type="button" class="verdict-btn ' + (cs.verdict === 'wrong' ? 'sel-wrong' : '') + '" data-verdict="wrong"' + (cs.submitted ? ' disabled' : '') + '>❌ Có lỗi sai / thiếu sót</button>';
    h += '  </div>';

    var dimOpts = (!cs.submitted && cs.verdict === 'correct');
    h += '  <div style="font-size:13px;color:#475569;margin-bottom:6px;"><strong>Bước 2:</strong> ' + (dimOpts ? 'Bạn đang chọn <em>Đúng chuẩn</em> nên không cần tick lỗi sai. Bấm <strong>Kiểm tra đáp án</strong> bên dưới.' : 'Nếu chọn <em>Có lỗi sai</em>, hãy tick <strong>tất cả</strong> các nhận định mô tả <strong>LỖI SAI</strong> của bản đồ:') + '</div>';
    h += '  <div class="opt-list' + (dimOpts ? ' dimmed' : '') + '">';
    c.options.forEach(function (o) {
      var isChk = cs.checked.indexOf(o.id) !== -1;
      var rowCls = 'opt-row';
      var tag = '';
      if (cs.submitted) {
        if (c.isCorrect) {
          rowCls += ' opt-info';
          if (isChk) tag = ' <span class="badge badge-amber">Bản đồ này đúng chuẩn</span>';
        } else {
          if (o.isDefect && isChk) { rowCls += ' opt-hit'; tag = ' <span class="badge badge-emerald">✓ Bắt đúng lỗi</span>'; }
          else if (o.isDefect && !isChk) { rowCls += ' opt-miss'; tag = ' <span class="badge badge-amber">⚠ Bạn bỏ sót lỗi này</span>'; }
          else if (!o.isDefect && isChk) { rowCls += ' opt-fp'; tag = ' <span class="badge badge-red">✗ Không phải lỗi</span>'; }
          else { rowCls += ' opt-info'; tag = ' <span class="badge badge-slate">Không phải lỗi</span>'; }
        }
      }
      h += '<label class="' + rowCls + '"><input type="checkbox" data-case-opt="' + esc(o.id) + '"' + (isChk ? ' checked' : '') + ((cs.submitted || dimOpts) ? ' disabled' : '') + '><span>' + mdi(o.text) + tag + '</span></label>';
    });
    h += '  </div>';

    h += '  <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;">';
    if (!cs.submitted) {
      h += '<button type="button" class="btn btn-primary" id="btn-check-case">✔ Kiểm tra đáp án</button>';
    } else {
      h += '<button type="button" class="btn" id="btn-retry-case">↻ Làm lại ca này</button>';
    }
    if (ui.caseIdx > 0) h += '<button type="button" class="btn" data-case-idx="' + (ui.caseIdx - 1) + '">← Ca trước</button>';
    if (ui.caseIdx < CHART_CASES.length - 1) h += '<button type="button" class="btn btn-navy" data-case-idx="' + (ui.caseIdx + 1) + '">Ca tiếp theo →</button>';
    h += '  </div>';

    if (cs.submitted) {
      var callCls = cs.result === 'pass' ? 'callout-emerald' : (cs.result === 'partial' ? 'callout-amber' : 'callout-red');
      var headTxt = cs.result === 'pass' ? '🎉 Chính xác! ' : (cs.result === 'partial' ? '👍 Đúng kết luận nhưng soát chưa đủ/nhầm lỗi phụ. ' : '❌ Chưa chính xác! ');
      h += '  <div class="callout ' + callCls + '" style="margin-top:16px;">';
      h += '    <div class="callout-title">' + headTxt + 'Đáp án: ' + verdictLabel(c.correctVerdict) + '</div>';
      h += '    <div class="md-body" style="margin-top:6px;">' + md(c.explanation) + '</div>';
      h += '  </div>';
      h += '  <div class="callout callout-teal">';
      h += '    <div class="callout-title">🎤 Câu trả lời mẫu khi thi vấn đáp</div>';
      h += '    <div class="md-body" style="font-style:italic;">' + md(c.oralSample) + '</div>';
      h += '  </div>';
    }
    h += '</div>';
    return h;
  }

  function renderCharts() {
    var html = '<div class="page-head">';
    html += '  <div><h1 class="page-title">🗺️ Bản đồ đường đẳng trị Ch9 &amp; Luyện soi lỗi</h1><p class="page-sub">Trọng tâm <strong>slide 22–23 <code>PTTV_Ch9.pdf</code></strong> — 100% bản đồ đường đẳng trị chuẩn mưa/dòng chảy năm (kèm <code>TCVN 13615:2022</code>) để nhận xét chuẩn và phát hiện bản đồ vẽ sai.</p></div>';
    html += '</div>';

    html += '<div class="tabs-bar">';
    html += '  <button type="button" class="tab-btn ' + (ui.chartTab === 'ch9_slides' ? 'active' : '') + '" data-ctab="ch9_slides">🗺️ Soi Slide 22–23 &amp; TCVN (ảnh gốc)</button>';
    html += '  <button type="button" class="tab-btn ' + (ui.chartTab === 'framework' ? 'active' : '') + '" data-ctab="framework">📋 Khung 5 bước &amp; 10 bẫy</button>';
    html += '  <button type="button" class="tab-btn ' + (ui.chartTab === 'practice' ? 'active' : '') + '" data-ctab="practice">🎯 Quiz soi lỗi bản đồ (' + CHART_CASES.length + ' ca)</button>';
    html += '</div>';

    if (ui.chartTab === 'framework') html += renderChartsFramework();
    else if (ui.chartTab === 'practice') html += renderChartsPractice();
    else html += renderChartsSlides();
    return html;
  }

  /* ========================================================================
     VIEW 5: INTERACTIVE LAB
     ======================================================================== */
  function renderLab() {
    var L = ui.lab;
    var h = '<div class="page-head">';
    h += '  <div><h1 class="page-title">🧪 Phòng thí nghiệm Trực quan</h1><p class="page-sub">Kéo thanh trượt để thấy ngay bản chất các khái niệm hay bị trừu tượng trong giáo trình — nhớ cực lâu khi thầy hỏi vặn!</p></div>';
    h += '</div>';

    // Lab 1: Hazen P.III
    h += '<div class="card lab-card" id="lab-hazen">';
    h += '  <h2 class="card-title">1. Đường tần suất Pearson III trên giấy xác suất Hazen <span class="badge badge-teal">Câu 16, 17, 21, 22</span></h2>';
    h += '  <p style="margin:0 0 12px;font-size:13.5px;color:#475569;">' + mdi('Quan sát: $\\bar{x}$ nâng/hạ đường, $C_v$ làm dốc/thoải đường, còn $C_s$ làm cong đuôi. Thử kéo **$C_s < 2C_v$** để thấy đuôi phải chui xuống vùng âm (phi vật lý)!') + '</p>';
    h += '  <div class="lab-grid">';
    h += '    <div class="lab-controls">';
    h += '      <div class="slider-row"><label><span>Trung bình $\\bar{x}$</span><strong id="lv-xbar">' + L.xbar + '</strong></label><input type="range" id="ls-xbar" min="500" max="4000" step="100" value="' + L.xbar + '"></div>';
    h += '      <div class="slider-row"><label><span>Hệ số biến đổi $C_v$</span><strong id="lv-cv">' + L.cv.toFixed(2) + '</strong></label><input type="range" id="ls-cv" min="0.05" max="0.80" step="0.05" value="' + L.cv + '"></div>';
    h += '      <div class="slider-row"><label><span>Hệ số thiên lệch $C_s$</span><strong id="lv-cs">' + L.cs.toFixed(2) + '</strong></label><input type="range" id="ls-cs" min="-1.00" max="2.80" step="0.10" value="' + L.cs + '"></div>';
    h += '      <div style="display:flex;flex-wrap:wrap;gap:6px;">';
    h += '        <button type="button" class="btn btn-sm" data-preset-hazen="2000,0.35,0">Chuẩn (Cs=0)</button>';
    h += '        <button type="button" class="btn btn-sm" data-preset-hazen="2000,0.35,0.7">Cs = 2Cv</button>';
    h += '        <button type="button" class="btn btn-sm" data-preset-hazen="2000,0.45,1.8">Lũ (Cs = 4Cv)</button>';
    h += '      </div>';
    h += '    </div>';
    h += '    <div><div class="chart-frame" style="margin:0;"><div id="viz-hazen"></div></div><div class="lab-readout" id="lr-hazen"></div></div>';
    h += '  </div>';
    h += '</div>';

    // Lab 2: t-test
    h += '<div class="card lab-card" id="lab-ttest">';
    h += '  <h2 class="card-title">2. Kiểm định giả thuyết hai phía (Miền bác bỏ vs Miền tin cậy) <span class="badge badge-teal">Câu 25, 26 · Excel Ch7</span></h2>';
    h += '  <p style="margin:0 0 12px;font-size:13.5px;color:#475569;">Thử chọn mức ý nghĩa $\\alpha$ (1%, 5%, 10%) và kéo giá trị quan sát $t$ (VD trong Excel Ch7 BT3 ta có $t = 2{,}17$).</p>';
    h += '  <div class="lab-grid">';
    h += '    <div class="lab-controls">';
    h += '      <div class="slider-row"><label><span>Mức ý nghĩa $\\alpha$</span><strong id="lv-alpha">' + (L.alpha * 100).toFixed(0) + '%</strong></label><input type="range" id="ls-alpha" min="0.01" max="0.20" step="0.01" value="' + L.alpha + '"></div>';
    h += '      <div class="slider-row"><label><span>Thống kê tính được $t$</span><strong id="lv-tobs">' + L.tObs.toFixed(2) + '</strong></label><input type="range" id="ls-tobs" min="-3.80" max="3.80" step="0.05" value="' + L.tObs + '"></div>';
    h += '      <div style="display:flex;flex-wrap:wrap;gap:6px;">';
    h += '        <button type="button" class="btn btn-sm" data-preset-t="0.05,1.65">Chấp nhận H₀</button>';
    h += '        <button type="button" class="btn btn-sm" data-preset-t="0.05,2.17">t = 2,17 (BT3)</button>';
    h += '        <button type="button" class="btn btn-sm" data-preset-t="0.01,2.17">α = 1%, t = 2,17</button>';
    h += '      </div>';
    h += '    </div>';
    h += '    <div><div class="chart-frame" style="margin:0;"><div id="viz-ttest"></div></div><div class="lab-readout" id="lr-ttest"></div></div>';
    h += '  </div>';
    h += '</div>';

    // Lab 3: Regression
    h += '<div class="card lab-card" id="lab-reg">';
    h += '  <h2 class="card-title">3. Hai đường hồi quy &amp; Đường tương quan <span class="badge badge-teal">Câu 32, 33 · Excel Ch8</span></h2>';
    h += '  <p style="margin:0 0 12px;font-size:13.5px;color:#475569;">Khi $|r| = 1$, cả 3 đường chập làm 1. Khi $r = 0$, 2 đường hồi quy <strong>vuông góc nhau</strong>! Kéo $r$ để thấy góc giữa chúng thay đổi.</p>';
    h += '  <div class="lab-grid">';
    h += '    <div class="lab-controls">';
    h += '      <div class="slider-row"><label><span>Hệ số tương quan $r$</span><strong id="lv-r">' + L.r.toFixed(2) + '</strong></label><input type="range" id="ls-r" min="-0.99" max="0.99" step="0.01" value="' + L.r + '"></div>';
    h += '      <div style="display:flex;flex-wrap:wrap;gap:6px;">';
    h += '        <button type="button" class="btn btn-sm" data-preset-r="0">r = 0</button>';
    h += '        <button type="button" class="btn btn-sm" data-preset-r="0.60">r = 0,60</button>';
    h += '        <button type="button" class="btn btn-sm" data-preset-r="0.80">r = 0,80 (ngưỡng)</button>';
    h += '        <button type="button" class="btn btn-sm" data-preset-r="0.96">r = 0,96</button>';
    h += '      </div>';
    h += '    </div>';
    h += '    <div><div class="chart-frame" style="margin:0;"><div id="viz-reg"></div></div><div class="lab-readout" id="lr-reg"></div></div>';
    h += '  </div>';
    h += '</div>';

    // Lab 4: Mass curve Son Tay
    h += '<div class="card lab-card" id="lab-mass">';
    h += '  <h2 class="card-title">4. Đường lũy tích sai chuẩn $\\sum(K_i - 1)$ — Sơn Tây (1956–2003) <span class="badge badge-teal">Câu 34 · Excel Ch9</span></h2>';
    h += '  <p style="margin:0 0 12px;font-size:13.5px;color:#475569;">Chọn năm đầu và năm cuối bất kỳ: dây cung đỏ nằm ngang ($S_c \\approx S_\\text{đ}$) là <strong>chu kỳ kín</strong> ($K_{tb} \\approx 1$), đi lên là nhiều nước, đi xuống là ít nước.</p>';
    h += '  <div class="lab-grid">';
    h += '    <div class="lab-controls">';
    h += '      <div class="slider-row"><label><span>Năm bắt đầu</span><strong id="lv-sy">' + L.startYear + '</strong></label><input type="range" id="ls-sy" min="1956" max="2002" step="1" value="' + L.startYear + '"></div>';
    h += '      <div class="slider-row"><label><span>Năm kết thúc</span><strong id="lv-ey">' + L.endYear + '</strong></label><input type="range" id="ls-ey" min="1957" max="2003" step="1" value="' + L.endYear + '"></div>';
    h += '      <div style="display:flex;flex-wrap:wrap;gap:6px;">';
    h += '        <button type="button" class="btn btn-sm" data-preset-mass="1956,2003">Toàn chuỗi (48 năm)</button>';
    h += '        <button type="button" class="btn btn-sm" data-preset-mass="1968,1971">1968–1971 (lũ lớn)</button>';
    h += '        <button type="button" class="btn btn-sm" data-preset-mass="1977,1993">1977–1993 (khô)</button>';
    h += '      </div>';
    h += '    </div>';
    h += '    <div><div class="chart-frame" style="margin:0;"><div id="viz-mass"></div></div><div class="lab-readout" id="lr-mass"></div></div>';
    h += '  </div>';
    h += '</div>';

    // Lab 5: Flood runoff excess
    h += '<div class="card lab-card" id="lab-flood">';
    h += '  <h2 class="card-title">5. Quá trình hình thành dòng chảy mặt (Mưa $a(t)$ − Thấm $K(t)$) <span class="badge badge-teal">Câu 37, 46</span></h2>';
    h += '  <p style="margin:0 0 12px;font-size:13.5px;color:#475569;">Dòng chảy mặt chỉ sinh ra trong khoảng $[t_1, t_2]$ khi $a(t) > K(t)$. Thử tăng độ ẩm đất ban đầu (sau nhiều ngày mưa dầm) để thấy $T_{cn}$ mở rộng và hệ số dòng chảy $\\eta$ tăng vọt!</p>';
    h += '  <div class="lab-grid">';
    h += '    <div class="lab-controls">';
    h += '      <div class="slider-row"><label><span>Đỉnh mưa $a_{max}$ (mm/h)</span><strong id="lv-rp">' + L.rainPeak + '</strong></label><input type="range" id="ls-rp" min="15" max="115" step="5" value="' + L.rainPeak + '"></div>';
    h += '      <div class="slider-row"><label><span>Thấm ổn định $K_{ôđ}$ (mm/h)</span><strong id="lv-ks">' + L.kStable + '</strong></label><input type="range" id="ls-ks" min="5" max="55" step="1" value="' + L.kStable + '"></div>';
    h += '      <div class="slider-row"><label><span>Độ ẩm đất ban đầu</span><strong id="lv-wet">' + Math.round(L.wetness * 100) + '%</strong></label><input type="range" id="ls-wet" min="0" max="1" step="0.05" value="' + L.wetness + '"></div>';
    h += '      <div style="display:flex;flex-wrap:wrap;gap:6px;">';
    h += '        <button type="button" class="btn btn-sm" data-preset-flood="35,22,0.1">Đất khô · mưa nhỏ</button>';
    h += '        <button type="button" class="btn btn-sm" data-preset-flood="75,18,0.85">Đất bão hòa · mưa to</button>';
    h += '        <button type="button" class="btn btn-sm" data-preset-flood="90,6,0.7">Đô thị bê tông</button>';
    h += '      </div>';
    h += '    </div>';
    h += '    <div><div class="chart-frame" style="margin:0;"><div id="viz-flood"></div></div><div class="lab-readout" id="lr-flood"></div></div>';
    h += '  </div>';
    h += '</div>';

    return mdiInlinePass(h);
  }

  // Only convert inline $...$ inside static lab labels without disturbing tags
  function mdiInlinePass(html) {
    return html.replace(/\$([^$<]+?)\$/g, function (_, tex) {
      return window.MathMD ? window.MathMD.renderInline('$' + tex + '$') : tex;
    });
  }

  function updateAllLabs() {
    if (!window.HydroViz) return;
    var L = ui.lab;

    // 1. Hazen
    window.HydroViz.drawHazenLab('viz-hazen', L.xbar, L.cv, L.cs);
    var rh = document.getElementById('lr-hazen');
    if (rh) {
      var ratio = (L.cs / L.cv).toFixed(2);
      var xmin = L.cs > 0.01 ? L.xbar * (1 - 2 * L.cv / L.cs) : null;
      var warnNeg = L.cs < 2 * L.cv - 0.001;
      rh.innerHTML =
        '<div class="readout-pill">Tỷ số C<sub>s</sub>/C<sub>v</sub> = <strong>' + ratio + '</strong></div>' +
        '<div class="readout-pill">Cận dưới x<sub>min</sub> = <strong>' + (xmin !== null ? xmin.toFixed(0) : '−∞') + '</strong></div>' +
        '<div class="readout-pill" style="background:' + (warnNeg ? '#fef2f2;border-color:#fca5a5;color:#b91c1c;' : '#ecfdf5;border-color:#a7f3d0;color:#047857;') + '">' +
        (warnNeg ? '⚠ C<sub>s</sub> &lt; 2C<sub>v</sub>: có giá trị âm (x &lt; 0)!' : '✓ C<sub>s</sub> ≥ 2C<sub>v</sub>: luôn không âm (x<sub>min</sub> ≥ 0)') + '</div>';
    }

    // 2. t-test
    var tr = window.HydroViz.drawTTestLab('viz-ttest', L.alpha, L.tObs);
    var rt = document.getElementById('lr-ttest');
    if (rt && tr) {
      rt.innerHTML =
        '<div class="readout-pill">Ngưỡng tới hạn ±t<sub>th</sub> = <strong>±' + tr.tCrit.toFixed(2) + '</strong></div>' +
        '<div class="readout-pill">Độ tin cậy β = <strong>' + ((1 - L.alpha) * 100).toFixed(0) + '%</strong></div>' +
        '<div class="readout-pill" style="background:' + (tr.reject ? '#fef2f2;border-color:#fca5a5;color:#b91c1c;' : '#ecfdf5;border-color:#a7f3d0;color:#047857;') + '"><strong>' +
        (tr.reject ? '✗ |t| > t_th → BÁC BỎ H₀' : '✓ |t| ≤ t_th → CHẤP NHẬN H₀') + '</strong></div>';
    }

    // 3. Reg
    window.HydroViz.drawRegLab('viz-reg', L.r);
    var rr = document.getElementById('lr-reg');
    if (rr) {
      var ar = Math.abs(L.r);
      var r2 = (L.r * L.r * 100).toFixed(1);
      var grade = ar >= 0.8 ? 'Đạt chuẩn kéo dài chuỗi (|r| ≥ 0,8)' : (ar >= 0.5 ? 'Trung bình (chưa đủ chắc kéo dài)' : 'Yếu / không liên hệ tuyến tính');
      rr.innerHTML =
        '<div class="readout-pill">r² = <strong>' + (L.r * L.r).toFixed(3) + '</strong> (' + r2 + '% phương sai)</div>' +
        '<div class="readout-pill" style="background:' + (ar >= 0.8 ? '#ecfdf5;border-color:#a7f3d0;color:#047857;' : '#fffbeb;border-color:#fde68a;color:#b45309;') + '"><strong>' + grade + '</strong></div>';
    }

    // 4. Mass
    if (L.endYear <= L.startYear) {
      L.endYear = Math.min(2003, L.startYear + 1);
      var eyEl = document.getElementById('ls-ey');
      var eyV = document.getElementById('lv-ey');
      if (eyEl) eyEl.value = L.endYear;
      if (eyV) eyV.textContent = L.endYear;
    }
    var mr = window.HydroViz.drawMassLab('viz-mass', L.startYear, L.endYear);
    var rm = document.getElementById('lr-mass');
    if (rm && mr) {
      var lbl = Math.abs(mr.dcp) < 0.025 ? '≈ Chu kỳ kín (đại biểu tốt!)' : (mr.dcp > 0 ? 'Nhóm năm NHIỀU nước' : 'Nhóm năm ÍT nước');
      rm.innerHTML =
        '<div class="readout-pill">Độ dài m = <strong>' + mr.nLen + ' năm</strong></div>' +
        '<div class="readout-pill">S<sub>đ</sub> = <strong>' + mr.sd.toFixed(3) + '</strong> · S<sub>c</sub> = <strong>' + mr.sc.toFixed(3) + '</strong></div>' +
        '<div class="readout-pill">K<sub>tb</sub> = <strong>' + mr.kcp.toFixed(3) + '</strong> (' + (mr.dcp >= 0 ? '+' : '') + (mr.dcp * 100).toFixed(1) + '%)</div>' +
        '<div class="readout-pill"><strong>' + lbl + '</strong></div>';
    }

    // 5. Flood
    var fr = window.HydroViz.drawFloodLab('viz-flood', L.rainPeak, L.kStable, L.wetness);
    var rf = document.getElementById('lr-flood');
    if (rf && fr) {
      rf.innerHTML =
        '<div class="readout-pill">Tổng mưa X = <strong>' + fr.totalRain.toFixed(1) + ' mm</strong></div>' +
        '<div class="readout-pill">Dòng mặt Y<sub>Tcn</sub> = <strong>' + fr.totalExcess.toFixed(1) + ' mm</strong></div>' +
        '<div class="readout-pill">T<sub>cn</sub> = <strong>' + fr.tcn.toFixed(1) + ' giờ</strong></div>' +
        '<div class="readout-pill">Hệ số η = Y/X = <strong>' + fr.eta.toFixed(2) + '</strong></div>';
    }
  }

  /* ========================================================================
     VIEW 6: MOCK ORAL EXAM
     ======================================================================== */
  function pickRandom(arr) {
    if (!arr || !arr.length) return null;
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function drawNewExam() {
    stopTimer();
    ui.timerSec = 900;

    var pool = QUESTIONS.slice();
    if (ui.examOpts.preferUnmastered) {
      var unm = pool.filter(function (q) { return getStatus(q.id) !== 'mastered'; });
      if (unm.length >= 2) pool = unm;
    }

    var q1 = pickRandom(pool);
    var pool2 = pool.filter(function (q) {
      if (q.id === q1.id) return false;
      if (ui.examOpts.diffPart && q.part === q1.part) return false;
      return true;
    });
    if (!pool2.length) {
      // Relax diffPart inside pool, else fall back to all QUESTIONS with diffPart
      var fallback = QUESTIONS.filter(function (q) {
        return q.id !== q1.id && (!ui.examOpts.diffPart || q.part !== q1.part);
      });
      pool2 = fallback.length ? fallback : QUESTIONS.filter(function (q) { return q.id !== q1.id; });
    }
    var q2 = pickRandom(pool2);

    // Flatten Excel Q&A
    var excelPool = [];
    EXCEL_CHAPTERS.forEach(function (ch) {
      ch.sheets.forEach(function (sh) {
        (sh.qa || []).forEach(function (item) {
          excelPool.push({ chLabel: ch.label, file: ch.file, sheetName: sh.name, sheetTitle: sh.title, q: item.q, a: item.a });
        });
      });
    });
    var exItem = pickRandom(excelPool);

    // Chart case (weighted slightly to include s22/s23 as well as 12 cases)
    var chartCase = pickRandom(CHART_CASES);

    ui.exam = {
      q1: q1,
      q2: q2,
      excel: exItem,
      chart: chartCase,
      reveal: { q1: false, q2: false, excel: false, chart: false },
      scores: { q1: 2.5, q2: 2.5, excel: 1.5, chart: 1.5 },
      saved: false
    };
    return ui.exam;
  }

  function startTimer() {
    if (ui.timerRunning) return;
    if (ui.timerSec <= 0) ui.timerSec = 900;
    ui.timerRunning = true;
    ui.timerHandle = setInterval(function () {
      ui.timerSec--;
      syncTimerDom();
      if (ui.timerSec <= 0) {
        stopTimer();
        showToast('⏰ Hết 15 phút chuẩn bị! Hãy bắt đầu trình bày vấn đáp.');
      }
    }, 1000);
    syncTimerDom();
  }

  function stopTimer() {
    ui.timerRunning = false;
    if (ui.timerHandle) {
      clearInterval(ui.timerHandle);
      ui.timerHandle = null;
    }
    syncTimerDom();
  }

  function syncTimerDom() {
    var box = document.getElementById('exam-timer-box');
    var val = document.getElementById('exam-timer-val');
    var btn = document.getElementById('btn-timer-toggle');
    if (val) val.textContent = fmtTime(ui.timerSec);
    if (box) {
      box.classList.remove('warn', 'danger');
      if (ui.timerSec <= 60) box.classList.add('danger');
      else if (ui.timerSec <= 300) box.classList.add('warn');
    }
    if (btn) btn.textContent = ui.timerRunning ? '⏸ Tạm dừng' : '▶ Bắt đầu';
  }

  function renderExam() {
    var h = '<div class="page-head">';
    h += '  <div><h1 class="page-title">🎯 Thi thử Vấn đáp (Giả lập phòng thi)</h1><p class="page-sub">Đúng cấu trúc: <strong>2 câu lý thuyết</strong> (trừ 12 câu bỏ) + <strong>1 câu bảo vệ Excel</strong> + <strong>1 bản đồ đường đẳng trị Ch9</strong> (kiểu slide 22–23). Đồng hồ 15 phút chuẩn bị &amp; thang chấm tự đánh giá 10 điểm.</p></div>';
    h += '</div>';

    h += '<div class="card">';
    h += '  <div class="exam-bar">';
    h += '    <div class="exam-opts">';
    h += '      <label><input type="checkbox" id="ex-opt-diff"' + (ui.examOpts.diffPart ? ' checked' : '') + '> 2 câu lý thuyết khác phần</label>';
    h += '      <label><input type="checkbox" id="ex-opt-unm"' + (ui.examOpts.preferUnmastered ? ' checked' : '') + '> Ưu tiên câu chưa thuộc</label>';
    h += '      <button type="button" class="btn btn-primary" id="btn-draw-exam">🎲 Bốc đề mới</button>';
    h += '    </div>';
    var tCls = ui.timerSec <= 60 ? ' danger' : (ui.timerSec <= 300 ? ' warn' : '');
    h += '    <div class="timer-box' + tCls + '" id="exam-timer-box">';
    h += '      <span class="timer-val" id="exam-timer-val">' + fmtTime(ui.timerSec) + '</span>';
    h += '      <button type="button" class="btn btn-sm" id="btn-timer-toggle">' + (ui.timerRunning ? '⏸ Tạm dừng' : '▶ Bắt đầu') + '</button>';
    h += '      <button type="button" class="btn btn-sm" id="btn-timer-reset">↻ 15:00</button>';
    h += '    </div>';
    h += '  </div>';
    h += '</div>';

    if (!ui.exam) {
      h += '<div class="card" style="text-align:center;padding:42px 20px;">';
      h += '  <p style="font-size:16px;margin:0 0 14px;color:#334155;">Chưa có đề thi nào đang mở. Bấm <strong>Bốc đề mới</strong> để nhận phiếu thi ngẫu nhiên!</p>';
      h += '  <button type="button" class="btn btn-primary btn-lg" id="btn-draw-exam-empty">🎲 Bốc đề thi thử ngay</button>';
      h += '</div>';
    } else {
      var E = ui.exam;
      // Theory 1 & 2
      [
        { key: 'q1', q: E.q1, label: 'Câu 1 · Lý thuyết', max: 3 },
        { key: 'q2', q: E.q2, label: 'Câu 2 · Lý thuyết', max: 3 }
      ].forEach(function (slot) {
        var q = slot.q;
        var ex = EXTRA[q.id] || {};
        var rev = !!E.reveal[slot.key];
        h += '<div class="card">';
        h += '  <div class="exam-q-head">';
        h += '    <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;"><span class="badge badge-navy">' + slot.label + ' (/' + slot.max + 'đ)</span><span class="badge badge-teal">Câu ' + q.id + '</span><span class="badge badge-slate">' + esc(ex.chapter || partLabel(q.part)) + '</span></div>';
        h += '    <button type="button" class="btn btn-sm ' + (rev ? '' : 'btn-soft') + '" data-ex-rev="' + slot.key + '">' + (rev ? '🙈 Ẩn đáp án' : '👁 Hiện đáp án') + '</button>';
        h += '  </div>';
        h += '  <h3 style="margin:0;font-size:16.5px;color:#0b2545;">' + mdi(q.title) + '</h3>';
        if (rev) {
          h += '  <div class="answer-reveal">';
          h += '    <div class="md-body">' + md(q.shortMd) + '</div>';
          if (ex.probes && ex.probes.length) {
            h += '    <div style="margin-top:10px;padding-top:10px;border-top:1px dashed #cbd5e1;"><strong>Câu hỏi phụ có thể gặp:</strong>';
            ex.probes.forEach(function (pr) {
              h += '<details class="accordion-item" style="margin-top:6px;"><summary><span>' + mdi(pr.q) + '</span></summary><div class="accordion-body md-body">' + md(pr.a) + '</div></details>';
            });
            h += '    </div>';
          }
          h += '  </div>';
        }
        h += '</div>';
      });

      // Excel
      if (E.excel) {
        var revE = !!E.reveal.excel;
        h += '<div class="card">';
        h += '  <div class="exam-q-head">';
        h += '    <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;"><span class="badge badge-teal">Câu 3 · Bảo vệ Excel (/2đ)</span><span class="badge badge-slate">' + esc(E.excel.chLabel) + ' · ' + esc(E.excel.sheetName) + '</span></div>';
        h += '    <button type="button" class="btn btn-sm ' + (revE ? '' : 'btn-soft') + '" data-ex-rev="excel">' + (revE ? '🙈 Ẩn đáp án' : '👁 Hiện đáp án') + '</button>';
        h += '  </div>';
        h += '  <div style="font-size:12.8px;color:#64748b;margin-bottom:4px;">File <code>' + esc(E.excel.file.replace(/^Ket_qua[\\/]/i, '')) + '</code> — ' + mdi(E.excel.sheetTitle) + '</div>';
        h += '  <h3 style="margin:0;font-size:16px;color:#0b2545;">' + mdi(E.excel.q) + '</h3>';
        if (revE) {
          h += '  <div class="answer-reveal md-body">' + md(E.excel.a) + '</div>';
        }
        h += '</div>';
      }

      // Chart
      if (E.chart) {
        var revC = !!E.reveal.chart;
        h += '<div class="card">';
        h += '  <div class="exam-q-head">';
        h += '    <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;"><span class="badge badge-amber">Câu 4 · Bản đồ đường đẳng trị (/2đ)</span><span class="badge badge-slate">' + esc(E.chart.category) + '</span></div>';
        h += '    <button type="button" class="btn btn-sm ' + (revC ? '' : 'btn-soft') + '" data-ex-rev="chart">' + (revC ? '🙈 Ẩn đáp án' : '👁 Hiện đáp án &amp; khoanh lỗi') + '</button>';
        h += '  </div>';
        h += '  <h3 style="margin:0 0 8px;font-size:16px;color:#0b2545;">' + mdi(E.chart.question) + '</h3>';
        h += '  <div class="chart-frame" style="background:#fff;">' + window.HydroViz.renderCaseVisual(E.chart.renderType, revC) + '</div>';
        if (E.chart.renderType.indexOf('img_') === 0) {
          h += '  <div style="text-align:center;font-size:12px;color:#64748b;margin:-10px 0 8px;">💡 Bấm vào ảnh gốc để phóng to soi rõ đường đẳng trị &amp; tên trạm.</div>';
        }
        if (revC) {
          h += '  <div class="answer-reveal">';
          h += '    <div class="callout ' + (E.chart.isCorrect ? 'callout-emerald' : 'callout-red') + '"><div class="callout-title">' + (E.chart.isCorrect ? '✅ ' : '❌ ') + 'Đáp án: ' + verdictLabel(E.chart.correctVerdict) + '</div><div class="md-body">' + md(E.chart.explanation) + '</div></div>';
          h += '    <div class="callout callout-teal"><div class="callout-title">🎤 Cách nói mẫu</div><div class="md-body" style="font-style:italic;">' + md(E.chart.oralSample) + '</div></div>';
          h += '  </div>';
        }
        h += '</div>';
      }

      // Rubric
      var tot = (Number(E.scores.q1) + Number(E.scores.q2) + Number(E.scores.excel) + Number(E.scores.chart)).toFixed(1);
      h += '<div class="card">';
      h += '  <h3 class="card-title">📝 Tự chấm điểm &amp; Lưu lịch sử</h3>';
      h += '  <div class="rubric-grid">';
      h += '    <div class="rubric-item"><label for="sc-q1">Lý thuyết 1 (0–3)</label><input type="number" id="sc-q1" class="score-input" min="0" max="3" step="0.5" value="' + E.scores.q1 + '"></div>';
      h += '    <div class="rubric-item"><label for="sc-q2">Lý thuyết 2 (0–3)</label><input type="number" id="sc-q2" class="score-input" min="0" max="3" step="0.5" value="' + E.scores.q2 + '"></div>';
      h += '    <div class="rubric-item"><label for="sc-excel">Bảo vệ Excel (0–2)</label><input type="number" id="sc-excel" class="score-input" min="0" max="2" step="0.5" value="' + E.scores.excel + '"></div>';
      h += '    <div class="rubric-item"><label for="sc-chart">Bản đồ Ch9 (0–2)</label><input type="number" id="sc-chart" class="score-input" min="0" max="2" step="0.5" value="' + E.scores.chart + '"></div>';
      h += '  </div>';
      h += '  <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-top:10px;">';
      h += '    <div style="font-size:18px;font-weight:800;color:#0b2545;">Tổng điểm: <span id="sc-total" style="color:#0d9488;">' + tot + '</span> / 10</div>';
      h += '    <button type="button" class="btn btn-primary" id="btn-save-exam"' + (E.saved ? ' disabled' : '') + '>' + (E.saved ? '✓ Đã lưu kết quả' : '💾 Lưu kết quả lượt thi') + '</button>';
      h += '  </div>';
      h += '</div>';
    }

    // History
    h += '<div class="card">';
    h += '  <h3 class="card-title">📈 Lịch sử các lượt thi thử (' + store.examHistory.length + ')</h3>';
    if (!store.examHistory.length) {
      h += '<p style="margin:0;color:#64748b;font-size:13.5px;">Chưa có lượt thi nào được lưu.</p>';
    } else {
      h += '<div class="data-table-wrap"><table class="data-table"><thead><tr><th>Thời gian</th><th>Đề đã bốc</th><th>LT1</th><th>LT2</th><th>Excel</th><th>Bản đồ</th><th>Tổng</th></tr></thead><tbody>';
      store.examHistory.slice().reverse().forEach(function (row) {
        h += '<tr>';
        h += '<td>' + esc(row.at) + '</td>';
        h += '<td>Câu ' + row.q1 + ', Câu ' + row.q2 + ' · ' + esc(row.excelSheet) + ' · ' + esc(row.chartId) + '</td>';
        h += '<td>' + row.s1 + '/3</td>';
        h += '<td>' + row.s2 + '/3</td>';
        h += '<td>' + row.se + '/2</td>';
        h += '<td>' + row.sc + '/2</td>';
        h += '<td><strong>' + Number(row.total).toFixed(1) + '/10</strong></td>';
        h += '</tr>';
      });
      h += '</tbody></table></div>';
    }
    h += '</div>';
    return h;
  }

  /* ========================================================================
     RENDER & EVENT BINDING
     ======================================================================== */
  function render(preserveScroll) {
    var scrollY = preserveScroll ? window.scrollY : 0;
    var main = document.getElementById('app-main');
    if (!main) return;

    if (ui.view === 'dashboard') main.innerHTML = renderDashboard();
    else if (ui.view === 'theory') main.innerHTML = renderTheory();
    else if (ui.view === 'excel') main.innerHTML = renderExcel();
    else if (ui.view === 'charts') main.innerHTML = renderCharts();
    else if (ui.view === 'lab') main.innerHTML = renderLab();
    else if (ui.view === 'exam') main.innerHTML = renderExam();

    if (ui.view === 'theory') {
      var list = getFilteredQuestions();
      var cnt = document.getElementById('theory-count');
      if (cnt) cnt.textContent = 'Hiển thị ' + list.length + '/' + QUESTIONS.length + ' câu';
      bindTheoryInputs();
    } else if (ui.view === 'lab') {
      bindLabInputs();
      updateAllLabs();
    } else if (ui.view === 'exam') {
      bindExamInputs();
    }

    updateSidebarStats();
    updateMathIndicator();
    if (preserveScroll) window.scrollTo(0, scrollY);
  }

  function refreshTheoryBody() {
    var body = document.getElementById('theory-body');
    if (body) body.innerHTML = renderTheoryBody();
  }

  function bindTheoryInputs() {
    var srch = document.getElementById('q-search');
    if (srch) {
      srch.addEventListener('input', function () {
        ui.qSearch = srch.value;
        ui.flashIdx = 0;
        ui.flashFlipped = false;
        refreshTheoryBody();
      });
    }
    var flt = document.getElementById('q-filter');
    if (flt) {
      flt.addEventListener('change', function () {
        ui.qFilter = flt.value;
        ui.flashIdx = 0;
        ui.flashFlipped = false;
        refreshTheoryBody();
      });
    }
  }

  function bindLabInputs() {
    var map = [
      { s: 'ls-xbar', v: 'lv-xbar', k: 'xbar', fmt: function (x) { return String(Math.round(x)); } },
      { s: 'ls-cv', v: 'lv-cv', k: 'cv', fmt: function (x) { return x.toFixed(2); } },
      { s: 'ls-cs', v: 'lv-cs', k: 'cs', fmt: function (x) { return x.toFixed(2); } },
      { s: 'ls-alpha', v: 'lv-alpha', k: 'alpha', fmt: function (x) { return (x * 100).toFixed(0) + '%'; } },
      { s: 'ls-tobs', v: 'lv-tobs', k: 'tObs', fmt: function (x) { return x.toFixed(2); } },
      { s: 'ls-r', v: 'lv-r', k: 'r', fmt: function (x) { return x.toFixed(2); } },
      { s: 'ls-sy', v: 'lv-sy', k: 'startYear', fmt: function (x) { return String(Math.round(x)); } },
      { s: 'ls-ey', v: 'lv-ey', k: 'endYear', fmt: function (x) { return String(Math.round(x)); } },
      { s: 'ls-rp', v: 'lv-rp', k: 'rainPeak', fmt: function (x) { return String(Math.round(x)); } },
      { s: 'ls-ks', v: 'lv-ks', k: 'kStable', fmt: function (x) { return String(Math.round(x)); } },
      { s: 'ls-wet', v: 'lv-wet', k: 'wetness', fmt: function (x) { return Math.round(x * 100) + '%'; } }
    ];
    map.forEach(function (item) {
      var sl = document.getElementById(item.s);
      var vl = document.getElementById(item.v);
      if (!sl) return;
      sl.addEventListener('input', function () {
        var num = Number(sl.value);
        ui.lab[item.k] = num;
        if (vl) vl.textContent = item.fmt(num);
        updateAllLabs();
      });
    });
  }

  function bindExamInputs() {
    var d = document.getElementById('ex-opt-diff');
    var u = document.getElementById('ex-opt-unm');
    if (d) d.addEventListener('change', function () { ui.examOpts.diffPart = d.checked; });
    if (u) u.addEventListener('change', function () { ui.examOpts.preferUnmastered = u.checked; });

    function syncScores() {
      if (!ui.exam) return;
      var s1 = Math.max(0, Math.min(3, Number((document.getElementById('sc-q1') || {}).value) || 0));
      var s2 = Math.max(0, Math.min(3, Number((document.getElementById('sc-q2') || {}).value) || 0));
      var se = Math.max(0, Math.min(2, Number((document.getElementById('sc-excel') || {}).value) || 0));
      var sc = Math.max(0, Math.min(2, Number((document.getElementById('sc-chart') || {}).value) || 0));
      ui.exam.scores = { q1: s1, q2: s2, excel: se, chart: sc };
      var tot = document.getElementById('sc-total');
      if (tot) tot.textContent = (s1 + s2 + se + sc).toFixed(1);
    }
    ['sc-q1', 'sc-q2', 'sc-excel', 'sc-chart'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.addEventListener('input', syncScores);
    });
  }

  function stepTheory(delta) {
    if (ui.view !== 'theory') return;
    var list = getFilteredQuestions();
    if (!list.length) return;
    if (ui.flashMode) {
      ui.flashIdx = (ui.flashIdx + delta + list.length) % list.length;
      ui.flashFlipped = false;
      refreshTheoryBody();
      return;
    }
    var idx = 0;
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === ui.qSelectedId) { idx = i; break; }
    }
    var next = idx + delta;
    if (next < 0 || next >= list.length) return;
    ui.qSelectedId = list[next].id;
    refreshTheoryBody();
    var act = document.querySelector('.q-item.active');
    if (act && act.scrollIntoView) act.scrollIntoView({ block: 'nearest' });
  }

  function handleMainClick(e) {
    var t = e.target;
    if (!t || !t.closest) return;

    // Image zoom (including case-img inside visualizers)
    var zImg = t.closest('img[data-zoom-src], img.case-img');
    if (zImg) {
      openLightbox(zImg.getAttribute('data-zoom-src') || zImg.src, zImg.getAttribute('data-zoom-cap') || zImg.alt || '');
      return;
    }

    // Navigation shortcuts
    var go = t.closest('[data-go]');
    if (go) {
      navigate(go.getAttribute('data-go'), {
        drawNew: go.getAttribute('data-draw') === '1',
        chartTab: go.getAttribute('data-ctab') || undefined,
        flashMode: go.getAttribute('data-flash') === '1' ? true : undefined
      });
      return;
    }

    var openQ = t.closest('[data-open-q]');
    if (openQ) {
      navigate('theory', { qid: Number(openQ.getAttribute('data-open-q')) });
      return;
    }

    var goLab = t.closest('[data-go-lab]');
    if (goLab) {
      navigate('lab', { labId: goLab.getAttribute('data-go-lab') });
      return;
    }

    // Theory controls
    if (t.closest('#btn-toggle-flash')) {
      ui.flashMode = !ui.flashMode;
      ui.flashFlipped = false;
      render(false);
      return;
    }
    if (t.closest('#btn-clear-qfilter')) {
      ui.qSearch = ''; ui.qPart = 'all'; ui.qFilter = 'all';
      render(false);
      return;
    }
    var qpart = t.closest('[data-qpart]');
    if (qpart) {
      ui.qPart = qpart.getAttribute('data-qpart');
      ui.flashIdx = 0; ui.flashFlipped = false;
      render(false);
      return;
    }
    var selQ = t.closest('[data-sel-q]');
    if (selQ) {
      ui.qSelectedId = Number(selQ.getAttribute('data-sel-q'));
      refreshTheoryBody();
      return;
    }
    var qtab = t.closest('[data-qtab]');
    if (qtab) {
      ui.qTab = qtab.getAttribute('data-qtab');
      refreshTheoryBody();
      return;
    }
    var starBtn = t.closest('[data-star]');
    if (starBtn) {
      var sid = Number(starBtn.getAttribute('data-star'));
      if (store.stars[sid]) { delete store.stars[sid]; showToast('Đã bỏ sao Câu ' + sid); }
      else { store.stars[sid] = true; showToast('★ Đã gắn sao Câu ' + sid); }
      saveStore();
      refreshTheoryBody();
      return;
    }
    var setSt = t.closest('[data-set-st]');
    if (setSt) {
      var qid = Number(setSt.getAttribute('data-qid'));
      var val = setSt.getAttribute('data-set-st');
      if (val === 'none') delete store.status[qid];
      else store.status[qid] = val;
      saveStore();
      refreshTheoryBody();
      showToast('Câu ' + qid + ': ' + statusLabel(val));
      return;
    }
    if (t.closest('#btn-q-prev') || t.closest('#btn-flash-prev')) { stepTheory(-1); return; }
    if (t.closest('#btn-q-next') || t.closest('#btn-flash-next')) { stepTheory(1); return; }
    var flashRead = t.closest('#btn-flash-read');
    if (flashRead) {
      ui.qSelectedId = Number(flashRead.getAttribute('data-qid'));
      ui.flashMode = false;
      ui.qTab = 'short';
      render(false);
      return;
    }
    if (t.closest('#flash-scene')) {
      ui.flashFlipped = !ui.flashFlipped;
      var fc = document.querySelector('.flash-card');
      if (fc) fc.classList.toggle('flipped', ui.flashFlipped);
      return;
    }

    // Excel chapter tab
    var ech = t.closest('[data-ech]');
    if (ech) {
      ui.excelChId = ech.getAttribute('data-ech');
      render(false);
      return;
    }

    // Charts tabs & pins
    var ctab = t.closest('[data-ctab]');
    if (ctab) {
      ui.chartTab = ctab.getAttribute('data-ctab');
      render(false);
      return;
    }
    var tp = t.closest('[data-toggle-pins]');
    if (tp) {
      var k = tp.getAttribute('data-toggle-pins');
      if (k === 's22') ui.showPins22 = !ui.showPins22;
      if (k === 's23') ui.showPins23 = !ui.showPins23;
      render(true);
      return;
    }
    var pin = t.closest('[data-pin-slide]');
    if (pin) {
      var sk = pin.getAttribute('data-pin-slide');
      var pid = Number(pin.getAttribute('data-pin-id'));
      if (sk === 's22') ui.activePin22 = pid;
      if (sk === 's23') ui.activePin23 = pid;
      render(true);
      return;
    }

    // Chart practice quiz
    var cidx = t.closest('[data-case-idx]');
    if (cidx) {
      ui.caseIdx = Number(cidx.getAttribute('data-case-idx'));
      render(false);
      return;
    }
    var vbtn = t.closest('[data-verdict]');
    if (vbtn) {
      var curC = CHART_CASES[ui.caseIdx];
      var cs = getCaseState(curC.id);
      if (cs.submitted) return;
      cs.verdict = vbtn.getAttribute('data-verdict');
      if (cs.verdict === 'correct') cs.checked = [];
      render(true);
      return;
    }
    if (t.closest('#btn-check-case')) {
      var cc = CHART_CASES[ui.caseIdx];
      var ccs = getCaseState(cc.id);
      if (!ccs.verdict) {
        showToast('Hãy chọn Đúng chuẩn hoặc Có lỗi sai ở Bước 1 trước!');
        return;
      }
      if (ccs.verdict === 'wrong' && ccs.checked.length === 0) {
        showToast('Hãy tick ít nhất 1 lỗi sai ở Bước 2!');
        return;
      }
      ccs.submitted = true;
      if (cc.isCorrect) {
        ccs.result = (ccs.verdict === 'correct') ? 'pass' : 'fail';
      } else {
        if (ccs.verdict !== 'wrong') {
          ccs.result = 'fail';
        } else {
          var defects = cc.options.filter(function (o) { return o.isDefect; }).map(function (o) { return o.id; });
          var allHit = defects.every(function (id) { return ccs.checked.indexOf(id) !== -1; });
          var noFp = ccs.checked.every(function (id) { return defects.indexOf(id) !== -1; });
          ccs.result = (allHit && noFp) ? 'pass' : 'partial';
        }
      }
      store.chartSolved[cc.id] = ccs.result;
      saveStore();
      render(true);
      return;
    }
    if (t.closest('#btn-retry-case')) {
      var rc = CHART_CASES[ui.caseIdx];
      ui.caseState[rc.id] = { verdict: null, checked: [], submitted: false, result: null };
      render(true);
      return;
    }

    // Lab presets
    var ph = t.closest('[data-preset-hazen]');
    if (ph) {
      var arr = ph.getAttribute('data-preset-hazen').split(',').map(Number);
      ui.lab.xbar = arr[0]; ui.lab.cv = arr[1]; ui.lab.cs = arr[2];
      render(true); return;
    }
    var pt = t.closest('[data-preset-t]');
    if (pt) {
      var at = pt.getAttribute('data-preset-t').split(',').map(Number);
      ui.lab.alpha = at[0]; ui.lab.tObs = at[1];
      render(true); return;
    }
    var pr = t.closest('[data-preset-r]');
    if (pr) {
      ui.lab.r = Number(pr.getAttribute('data-preset-r'));
      render(true); return;
    }
    var pm = t.closest('[data-preset-mass]');
    if (pm) {
      var am = pm.getAttribute('data-preset-mass').split(',').map(Number);
      ui.lab.startYear = am[0]; ui.lab.endYear = am[1];
      render(true); return;
    }
    var pf = t.closest('[data-preset-flood]');
    if (pf) {
      var af = pf.getAttribute('data-preset-flood').split(',').map(Number);
      ui.lab.rainPeak = af[0]; ui.lab.kStable = af[1]; ui.lab.wetness = af[2];
      render(true); return;
    }

    // Exam controls
    if (t.closest('#btn-draw-exam') || t.closest('#btn-draw-exam-empty')) {
      drawNewExam();
      render(false);
      showToast('🎲 Đã bốc đề thi mới!');
      return;
    }
    if (t.closest('#btn-timer-toggle')) {
      if (ui.timerRunning) stopTimer(); else startTimer();
      return;
    }
    if (t.closest('#btn-timer-reset')) {
      stopTimer();
      ui.timerSec = 900;
      syncTimerDom();
      return;
    }
    var revBtn = t.closest('[data-ex-rev]');
    if (revBtn && ui.exam) {
      var rk = revBtn.getAttribute('data-ex-rev');
      ui.exam.reveal[rk] = !ui.exam.reveal[rk];
      render(true);
      return;
    }
    if (t.closest('#btn-save-exam') && ui.exam && !ui.exam.saved) {
      var sc = ui.exam.scores;
      var total = sc.q1 + sc.q2 + sc.excel + sc.chart;
      var now = new Date();
      var at = now.getDate() + '/' + (now.getMonth() + 1) + ' ' +
        (now.getHours() < 10 ? '0' : '') + now.getHours() + ':' +
        (now.getMinutes() < 10 ? '0' : '') + now.getMinutes();
      store.examHistory.push({
        at: at,
        q1: ui.exam.q1.id,
        q2: ui.exam.q2.id,
        excelSheet: ui.exam.excel ? ui.exam.excel.sheetName : '',
        chartId: ui.exam.chart ? ui.exam.chart.id.toUpperCase() : '',
        s1: sc.q1, s2: sc.q2, se: sc.excel, sc: sc.chart, total: total
      });
      ui.exam.saved = true;
      saveStore();
      render(true);
      showToast('💾 Đã lưu kết quả: ' + total.toFixed(1) + '/10');
      return;
    }
  }

  function handleMainChange(e) {
    var t = e.target;
    if (!t || !t.getAttribute) return;
    var oid = t.getAttribute('data-case-opt');
    if (oid && ui.view === 'charts' && ui.chartTab === 'practice') {
      var cc = CHART_CASES[ui.caseIdx];
      var cs = getCaseState(cc.id);
      if (cs.submitted) return;
      var idx = cs.checked.indexOf(oid);
      if (t.checked && idx === -1) cs.checked.push(oid);
      if (!t.checked && idx !== -1) cs.checked.splice(idx, 1);
      if (t.checked && !cs.verdict) {
        cs.verdict = 'wrong';
        render(true);
      }
    }
  }

  function init() {
    var main = document.getElementById('app-main');
    if (main) {
      main.addEventListener('click', handleMainClick);
      main.addEventListener('change', handleMainChange);
    }

    var navBtns = document.querySelectorAll('.nav-btn');
    for (var i = 0; i < navBtns.length; i++) {
      (function (btn) {
        btn.addEventListener('click', function () {
          navigate(btn.getAttribute('data-view'));
        });
      })(navBtns[i]);
    }

    var menuBtn = document.getElementById('btn-menu');
    var backdrop = document.getElementById('sidebar-backdrop');
    if (menuBtn) {
      menuBtn.addEventListener('click', function () {
        var sb = document.getElementById('sidebar');
        if (sb) sb.classList.toggle('open');
        if (backdrop) backdrop.classList.toggle('open');
      });
    }
    if (backdrop) backdrop.addEventListener('click', closeMobileMenu);

    var mobExam = document.getElementById('btn-quick-exam-mobile');
    if (mobExam) mobExam.addEventListener('click', function () { navigate('exam', { drawNew: true }); });

    var resetBtn = document.getElementById('btn-reset-progress');
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        if (window.confirm('Xóa toàn bộ tiến độ học, câu gắn sao, kết quả quiz và lịch sử thi thử?')) {
          store = defaultStore();
          ui.caseState = {};
          saveStore();
          render(false);
          showToast('Đã đặt lại toàn bộ tiến độ.');
        }
      });
    }

    var lb = document.getElementById('lightbox');
    var lbClose = document.getElementById('lightbox-close');
    if (lbClose) lbClose.addEventListener('click', closeLightbox);
    if (lb) {
      lb.addEventListener('click', function (e) {
        if (e.target === lb) closeLightbox();
      });
    }

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        closeLightbox();
        closeMobileMenu();
        return;
      }
      var tag = (e.target && e.target.tagName || '').toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
      if (ui.view === 'theory') {
        if (e.key === 'ArrowLeft') { e.preventDefault(); stepTheory(-1); }
        else if (e.key === 'ArrowRight') { e.preventDefault(); stepTheory(1); }
        else if (e.key === ' ' && ui.flashMode && tag !== 'button') {
          e.preventDefault();
          ui.flashFlipped = !ui.flashFlipped;
          var fc = document.querySelector('.flash-card');
          if (fc) fc.classList.toggle('flipped', ui.flashFlipped);
        }
      }
    });

    window.onKatexLoaded = function () {
      updateMathIndicator();
      render(true);
    };

    render(false);
  }

  // Expose minimal debug/test API
  window.PTTVApp = {
    EXCLUDED_IDS: EXCLUDED_IDS,
    getAllowedIds: function () { return QUESTIONS.map(function (q) { return q.id; }); },
    drawNewExam: drawNewExam,
    navigate: navigate,
    renderAllViewsHtml: function () {
      return {
        dashboard: renderDashboard(),
        theory: renderTheory(),
        excel: renderExcel(),
        charts_slides: (ui.chartTab = 'ch9_slides', renderCharts()),
        charts_fw: (ui.chartTab = 'framework', renderCharts()),
        charts_pr: (ui.chartTab = 'practice', renderCharts()),
        lab: renderLab(),
        exam: (drawNewExam(), renderExam())
      };
    }
  };

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
  }
})();
