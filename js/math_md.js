window.MathMD = (function () {
  function escHtml(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function fallbackTex(tex, display) {
    var s = tex.trim();
    s = s.replace(/\\displaystyle\s*/g, '');
    s = s.replace(/\\(left|right|bigl|bigr|Bigl|Bigr)\s*/g, '');
    s = s.replace(/\\text\{([^}]*)\}/g, '<span class="mt-txt">$1</span>');
    s = s.replace(/\\operatorname\{([^}]*)\}/g, '<span class="mt-op">$1</span>');
    s = s.replace(/\\quad|\\qquad/g, ' &nbsp; ');
    s = s.replace(/\\,|\\;|\\!/g, ' ');
    // Simple recursive-like frac replacement (up to 3 passes)
    for (var p = 0; p < 3; p++) {
      s = s.replace(/\\d?frac\{([^{}]+)\}\{([^{}]+)\}/g, '<span class="mt-frac"><span class="mt-num">$1</span><span class="mt-den">$2</span></span>');
      s = s.replace(/\\sqrt\{([^{}]+)\}/g, '√(<span class="mt-rad">$1</span>)');
      s = s.replace(/\\overline\{([^{}]+)\}/g, '<span class="mt-bar">$1</span>');
      s = s.replace(/\\bar\{([^{}]+)\}/g, '<span class="mt-bar">$1</span>');
      s = s.replace(/\\hat\{([^{}]+)\}/g, '$1&#770;');
    }
    var sym = {
      '\\alpha': 'α', '\\beta': 'β', '\\gamma': 'γ', '\\delta': 'δ', '\\Delta': 'Δ',
      '\\varepsilon': 'ε', '\\epsilon': 'ε', '\\eta': 'η', '\\lambda': 'λ', '\\mu': 'μ',
      '\\nu': 'ν', '\\pi': 'π', '\\rho': 'ρ', '\\sigma': 'σ', '\\tau': 'τ', '\\phi': 'φ',
      '\\varphi': 'φ', '\\Phi': 'Φ', '\\chi': 'χ', '\\omega': 'ω', '\\Gamma': 'Γ', '\\Sigma': 'Σ',
      '\\sum': '∑', '\\int': '∫', '\\partial': '∂', '\\infty': '∞', '\\pm': '±', '\\cdot': '·',
      '\\times': '×', '\\div': '÷', '\\le': '≤', '\\ge': '≥', '\\ne': '≠', '\\approx': '≈',
      '\\equiv': '≡', '\\ll': '≪', '\\gg': '≫', '\\to': '→', '\\rightarrow': '→',
      '\\Rightarrow': '⇒', '\\implies': '⇒', '\\iff': '⇔', '\\Longleftrightarrow': '⇔',
      '\\in': '∈', '\\notin': '∉', '\\dots': '…', '\\cdots': '⋯', '\\ldots': '…',
      '\\tan': 'tan', '\\ln': 'ln', '\\lg': 'lg', '\\log': 'log', '\\exp': 'exp', '\\sin': 'sin',
      '\\cos': 'cos', '\\max': 'max', '\\min': 'min', '\\%': '%', '\\{': '{', '\\}': '}'
    };
    Object.keys(sym).forEach(function (k) {
      s = s.split(k).join(sym[k]);
    });
    s = s.replace(/\{,\}/g, ',');
    s = s.replace(/\^\{([^{}]+)\}/g, '<sup>$1</sup>').replace(/\^([A-Za-z0-9])/g, '<sup>$1</sup>');
    s = s.replace(/_\{([^{}]+)\}/g, '<sub>$1</sub>').replace(/_([A-Za-z0-9])/g, '<sub>$1</sub>');
    s = s.replace(/\\begin\{cases\}([\s\S]*?)\\end\{cases\}/g, function (_, inner) {
      return '<span class="mt-cases">' + inner.replace(/\\\\/g, '<br>').replace(/&/g, ' &nbsp; ') + '</span>';
    });
    s = s.replace(/\\/g, '');
    return display
      ? '<div class="mt-display">' + s + '</div>'
      : '<span class="mt-inline">' + s + '</span>';
  }

  function renderTex(tex, display) {
    if (window.katex && typeof window.katex.renderToString === 'function') {
      try {
        var html = window.katex.renderToString(tex.trim(), {
          displayMode: !!display,
          throwOnError: false,
          strict: false
        });
        return display ? '<div class="katex-block-wrap">' + html + '</div>' : html;
      } catch (e) {
        return fallbackTex(tex, display);
      }
    }
    return fallbackTex(tex, display);
  }

  function inlineMd(str, mathStore) {
    var s = escHtml(str);
    // inline code
    var codeStore = [];
    s = s.replace(/`([^`]+)`/g, function (_, c) {
      codeStore.push('<code>' + c + '</code>');
      return '@@CODE' + (codeStore.length - 1) + '@@';
    });
    // bold + italic
    s = s.replace(/\*\*\*([^*]+)\*\*\*/g, '<strong><em>$1</em></strong>');
    s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    s = s.replace(/(^|[^\*])\*([^\*\n]+)\*/g, '$1<em>$2</em>');
    // restore code
    s = s.replace(/@@CODE(\d+)@@/g, function (_, i) { return codeStore[Number(i)]; });
    // restore math placeholders
    s = s.replace(/@@MATH(\d+)@@/g, function (_, i) { return mathStore[Number(i)]; });
    return s;
  }

  function render(md) {
    if (!md) return '';
    var mathStore = [];
    var text = String(md).replace(/\r\n/g, '\n');

    // Protect code spans first so $ inside backticks isn't parsed as math
    var rawCodes = [];
    text = text.replace(/`([^`]+)`/g, function (m) {
      rawCodes.push(m);
      return '@@RC' + (rawCodes.length - 1) + '@@';
    });

    // Display math $$...$$
    text = text.replace(/\$\$([\s\S]*?)\$\$/g, function (_, tex) {
      mathStore.push(renderTex(tex, true));
      return '\n@@MATH' + (mathStore.length - 1) + '@@\n';
    });

    // Inline math $...$
    text = text.replace(/\$([^$\n]+?)\$/g, function (_, tex) {
      mathStore.push(renderTex(tex, false));
      return '@@MATH' + (mathStore.length - 1) + '@@';
    });

    // Restore raw backtick spans
    text = text.replace(/@@RC(\d+)@@/g, function (_, i) { return rawCodes[Number(i)]; });

    var lines = text.split('\n');
    var out = [];
    var i = 0;

    function isTableSep(ln) {
      return /^\s*\|?(\s*:?-+:?\s*\|)+\s*:?-+:?\s*\|?\s*$/.test(ln);
    }

    function splitTableRow(ln) {
      var t = ln.trim();
      if (t.charAt(0) === '|') t = t.slice(1);
      if (t.charAt(t.length - 1) === '|') t = t.slice(0, -1);
      return t.split('|').map(function (c) { return c.trim(); });
    }

    while (i < lines.length) {
      var line = lines[i];
      if (!line.trim()) { i++; continue; }

      // Horizontal rule
      if (/^\s*---+\s*$/.test(line)) {
        out.push('<hr class="md-hr">');
        i++; continue;
      }

      // Headings
      var hm = line.match(/^(#{1,6})\s+(.+)$/);
      if (hm) {
        var lvl = Math.min(hm[1].length, 6);
        out.push('<h' + lvl + ' class="md-h' + lvl + '">' + inlineMd(hm[2], mathStore) + '</h' + lvl + '>');
        i++; continue;
      }

      // Standalone display math placeholder
      if (/^\s*@@MATH(\d+)@@\s*$/.test(line)) {
        var idx = Number(line.match(/@@MATH(\d+)@@/)[1]);
        out.push(mathStore[idx]);
        i++; continue;
      }

      // Blockquote
      if (/^\s*>\s?/.test(line)) {
        var bq = [];
        while (i < lines.length && /^\s*>\s?/.test(lines[i])) {
          bq.push(lines[i].replace(/^\s*>\s?/, ''));
          i++;
        }
        out.push('<blockquote class="md-quote">' + bq.map(function (l) { return inlineMd(l, mathStore); }).join('<br>') + '</blockquote>');
        continue;
      }

      // Table
      if (line.indexOf('|') !== -1 && i + 1 < lines.length && isTableSep(lines[i + 1])) {
        var headers = splitTableRow(line);
        i += 2;
        var rows = [];
        while (i < lines.length && lines[i].indexOf('|') !== -1 && lines[i].trim() !== '') {
          rows.push(splitTableRow(lines[i]));
          i++;
        }
        var thtml = '<div class="md-table-wrap"><table class="md-table"><thead><tr>';
        headers.forEach(function (h) { thtml += '<th>' + inlineMd(h, mathStore) + '</th>'; });
        thtml += '</tr></thead><tbody>';
        rows.forEach(function (r) {
          thtml += '<tr>';
          headers.forEach(function (_, ci) {
            thtml += '<td>' + inlineMd(r[ci] !== undefined ? r[ci] : '', mathStore) + '</td>';
          });
          thtml += '</tr>';
        });
        thtml += '</tbody></table></div>';
        out.push(thtml);
        continue;
      }

      // List (unordered or ordered, supporting 1 level indent nicely via class)
      var lm = line.match(/^(\s*)([-*]|\d+\.)\s+(.+)$/);
      if (lm) {
        var isOrd = /\d+\./.test(lm[2]);
        var tag = isOrd ? 'ol' : 'ul';
        var html = '<' + tag + ' class="md-list">';
        while (i < lines.length) {
          var cur = lines[i];
          var cm = cur.match(/^(\s*)([-*]|\d+\.)\s+(.+)$/);
          if (cm) {
            var indent = cm[1].length;
            var cls = indent >= 4 ? ' class="md-sub2"' : (indent >= 2 ? ' class="md-sub"' : '');
            var itemContent = inlineMd(cm[3], mathStore);
            // Attach immediately following indented continuation lines or display math
            i++;
            while (i < lines.length) {
              var nxt = lines[i];
              if (!nxt.trim()) {
                // peek if next non-empty is indented math
                if (i + 1 < lines.length && /^\s*@@MATH(\d+)@@\s*$/.test(lines[i + 1])) { i++; continue; }
                break;
              }
              if (/^\s*@@MATH(\d+)@@\s*$/.test(nxt)) {
                itemContent += inlineMd(nxt.trim(), mathStore);
                i++; continue;
              }
              if (/^\s{2,}(?![-*]\s)(?!\d+\.\s)(?!#)/.test(nxt) && nxt.indexOf('|') === -1) {
                itemContent += '<br>' + inlineMd(nxt.trim(), mathStore);
                i++; continue;
              }
              break;
            }
            html += '<li' + cls + '>' + itemContent + '</li>';
          } else {
            break;
          }
        }
        html += '</' + tag + '>';
        out.push(html);
        continue;
      }

      // Paragraph
      var para = [];
      while (i < lines.length && lines[i].trim() !== '' &&
        !/^(#{1,6})\s/.test(lines[i]) &&
        !/^\s*([-*]|\d+\.)\s+/.test(lines[i]) &&
        !/^\s*---+\s*$/.test(lines[i]) &&
        !/^\s*>\s?/.test(lines[i]) &&
        !/^\s*@@MATH(\d+)@@\s*$/.test(lines[i]) &&
        !(lines[i].indexOf('|') !== -1 && i + 1 < lines.length && isTableSep(lines[i + 1]))) {
        para.push(lines[i]);
        i++;
      }
      out.push('<p class="md-p">' + para.map(function (l) { return inlineMd(l, mathStore); }).join('<br>') + '</p>');
    }
    return out.join('\n');
  }

  function renderInline(str) {
    if (!str) return '';
    var mathStore = [];
    var text = String(str);
    text = text.replace(/\$\$([\s\S]*?)\$\$/g, function (_, tex) {
      mathStore.push(renderTex(tex, false));
      return '@@MATH' + (mathStore.length - 1) + '@@';
    });
    text = text.replace(/\$([^$\n]+?)\$/g, function (_, tex) {
      mathStore.push(renderTex(tex, false));
      return '@@MATH' + (mathStore.length - 1) + '@@';
    });
    return inlineMd(text, mathStore).replace(/\n/g, '<br>');
  }

  return { render: render, renderInline: renderInline };
})();
