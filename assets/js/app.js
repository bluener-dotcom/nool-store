/* نُول — منطق الصفحات */
(function () {
  'use strict';

  var page = document.body.getAttribute('data-page');
  var C = window.Cart;

  /* ======================================================================
     مشترك
     ====================================================================== */
  function el(sel, root) { return (root || document).querySelector(sel); }
  function els(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function bidi(str) {
    return String(str)
      .replace(/(\d+)\s*×\s*(\d+)/g, '\u2066$1×$2\u2069')
      .replace(/(\d+)\s*[–]\s*(\d+)/g, '\u2066$1–$2\u2069')
      .replace(/(\d+)\s*%/g, '\u2066$1%\u2069');
  }
  function esc(s) {
    return bidi(String(s == null ? '' : s)).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function param(name) {
    return new URLSearchParams(location.search).get(name);
  }
  function colorHex(id) {
    var c = NOOL.colors[id];
    return c ? c.hex : '#CCC';
  }

  function cardHTML(p) {
    var price = C.basePrice(p);
    var cmp = C.baseCompare(p);
    var oos = !C.inStock(p);
    var colors = ((p.options || []).filter(function (o) { return o.type === 'color'; })[0] || { values: [] }).values;
    var dots = colors.slice(0, 4).map(function (v) {
      return '<i class="swatch-dot" style="background:' + (v.hex || colorHex(v.id)) + '" title="' + esc(v.label) + '"></i>';
    }).join('');
    return '' +
      '<article class="card reveal">' +
        '<a class="card__media" href="product.html?id=' + p.id + '" aria-label="' + esc(p.name) + '">' +
          '<img src="' + p.image + '" alt="' + esc(p.name) + '" loading="lazy" width="800" height="800">' +
          (p.badge ? '<span class="card__badge' + (p.badge === 'الأكثر مبيعًا' ? ' card__badge--clay' : '') + '">' + esc(p.badge) + '</span>' : '') +
          (oos ? '<span class="card__oos"><span>غير متوفر حاليًا</span></span>' : '') +
        '</a>' +
        '<div class="card__body">' +
          '<span class="card__cat">' + esc(C.catName(p.category)) + '</span>' +
          '<h3 class="card__title"><a href="product.html?id=' + p.id + '">' + esc(p.name) + '</a></h3>' +
          '<div class="card__foot">' +
            '<span class="price">' + C.money(price) + (cmp ? '<s>' + C.money(cmp) + '</s>' : '') + '</span>' +
            (dots ? '<span class="swatches">' + dots + '</span>' : '') +
          '</div>' +
        '</div>' +
      '</article>';
  }

  function refreshReveal() {
    var items = document.querySelectorAll('.reveal:not(.is-in)');
    if (!('IntersectionObserver' in window)) { items.forEach(function (i) { i.classList.add('is-in'); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
    }, { rootMargin: '120px 0px -4% 0px', threshold: 0.02 });
    items.forEach(function (i) {
      var r = i.getBoundingClientRect();
      // anything already on screen shows immediately, without waiting for the observer
      if (r.top < (window.innerHeight || 0) + 80 && r.bottom > -80) { i.classList.add('is-in'); return; }
      io.observe(i);
    });
  }

  /* ======================================================================
     الرئيسية
     ====================================================================== */
  function initHome() {
    var featured = ['bed-400', 'towel-600', 'throw', 'bed-800'];
    var grid = el('[data-featured]');
    if (grid) {
      grid.innerHTML = featured.map(function (id) { return cardHTML(C.byId(id)); }).join('');
    }
    var newGrid = el('[data-new]');
    if (newGrid) {
      newGrid.innerHTML = ['kids-set', 'table-cloth', 'duvet', 'kids-blanket']
        .map(function (id) { return cardHTML(C.byId(id)); }).join('');
    }
    var form = el('[data-newsletter]');
    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var input = form.querySelector('input[type="email"]');
        if (!input.value || input.value.indexOf('@') < 1) {
          input.setAttribute('aria-invalid', 'true');
          input.focus();
          return;
        }
        input.removeAttribute('aria-invalid');
        C.toast('تم التسجيل. هذه خطوة تجريبية ولا يُرسل بريد فعلي.');
        form.reset();
      });
    }
    refreshReveal();
  }

  /* ======================================================================
     المتجر
     ====================================================================== */
  function initShop() {
    var grid = el('[data-grid]');
    if (!grid) return;

    var state = {
      cats: (param('cat') || '').split(',').filter(Boolean),
      colors: (param('color') || '').split(',').filter(Boolean),
      sizes: (param('size') || '').split(',').filter(Boolean),
      q: param('q') || '',
      min: param('min') || '',
      max: param('max') || '',
      sort: param('sort') || 'featured',
      stockOnly: param('stock') === '1'
    };

    var sizeLabels = function (p) {
      return ((p.options || []).filter(function (o) { return o.id === 'size'; })[0] || { values: [] })
        .values.map(function (v) { return v.label; });
    };

    function matches(p) {
      if (state.cats.length && state.cats.indexOf(p.category) === -1) return false;
      if (state.stockOnly && !C.inStock(p)) return false;
      var price = C.basePrice(p);
      if (state.min !== '' && price < Number(state.min)) return false;
      if (state.max !== '' && price > Number(state.max)) return false;
      if (state.colors.length) {
        var pc = ((p.options || []).filter(function (o) { return o.type === 'color'; })[0] || { values: [] }).values.map(function (v) { return v.id; });
        if (!state.colors.some(function (c) { return pc.indexOf(c) > -1; })) return false;
      }
      if (state.sizes.length) {
        var labels = sizeLabels(p);
        var hit = NOOL.sizeFacets.some(function (f) {
          return state.sizes.indexOf(f.id) > -1 && labels.some(function (l) { return f.test(p, l); });
        });
        if (!hit) return false;
      }
      if (state.q) {
        var hay = (p.name + ' ' + p.summary + ' ' + C.catName(p.category) + ' ' + p.description).toLowerCase();
        var words = state.q.toLowerCase().split(/\s+/).filter(Boolean);
        if (!words.every(function (w) { return hay.indexOf(w) > -1; })) return false;
      }
      return true;
    }

    function sortList(list) {
      var l = list.slice();
      if (state.sort === 'price-asc') l.sort(function (a, b) { return C.basePrice(a) - C.basePrice(b); });
      else if (state.sort === 'price-desc') l.sort(function (a, b) { return C.basePrice(b) - C.basePrice(a); });
      else if (state.sort === 'name') l.sort(function (a, b) { return a.name.localeCompare(b.name, 'ar'); });
      else if (state.sort === 'new') l.sort(function (a, b) { return (b.badge === 'جديد' ? 1 : 0) - (a.badge === 'جديد' ? 1 : 0); });
      return l;
    }

    function chipsHTML() {
      var chips = [];
      state.cats.forEach(function (c) { chips.push(['cat', c, C.catName(c)]); });
      state.colors.forEach(function (c) { chips.push(['color', c, NOOL.colors[c] ? NOOL.colors[c].name : c]); });
      state.sizes.forEach(function (s) {
        var f = NOOL.sizeFacets.filter(function (x) { return x.id === s; })[0];
        chips.push(['size', s, f ? f.label : s]);
      });
      if (state.q) chips.push(['q', state.q, '"' + state.q + '"']);
      if (state.min !== '' || state.max !== '') chips.push(['price', '', 'السعر: ' + (state.min || 0) + ' – ' + (state.max || '∞')]);
      if (state.stockOnly) chips.push(['stock', '', 'المتوفر فقط']);
      if (!chips.length) return '';
      return '<div class="chips">' + chips.map(function (c) {
        return '<span class="chip">' + esc(c[2]) + '<button type="button" data-chip="' + c[0] + '" data-chip-val="' + esc(c[1]) + '" aria-label="إزالة الفلتر">×</button></span>';
      }).join('') + '</div>';
    }

    function render() {
      var list = sortList(NOOL.products.filter(matches));
      var total = NOOL.products.length;
      grid.innerHTML = list.map(cardHTML).join('');
      var countEl = el('[data-count]');
      if (countEl) {
        countEl.innerHTML = list.length
          ? 'يُعرض <b>' + list.length + '</b> من ' + total + ' منتجًا' + (list.length < total ? ' بعد الفلترة' : '')
          : '';
      }
      var chipsEl = el('[data-chips]');
      if (chipsEl) chipsEl.innerHTML = chipsHTML();
      if (!list.length) {
        grid.innerHTML = '' +
          '<div class="empty" style="grid-column:1/-1">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>' +
            '<h3>لا يوجد منتج مطابق</h3>' +
            '<p>جرّب كلمة أعم، أو أزل أحد الفلاتر. لدينا ' + total + ' منتجًا في المتجر.</p>' +
            '<button class="btn btn--ghost btn--sm" type="button" data-clear-all>إزالة كل الفلاتر</button>' +
          '</div>';
      }
      syncControls();
      refreshReveal();
      // keep the URL shareable
      var qs = [];
      if (state.cats.length) qs.push('cat=' + state.cats.join(','));
      if (state.colors.length) qs.push('color=' + state.colors.join(','));
      if (state.sizes.length) qs.push('size=' + encodeURIComponent(state.sizes.join(',')));
      if (state.q) qs.push('q=' + encodeURIComponent(state.q));
      if (state.min !== '') qs.push('min=' + state.min);
      if (state.max !== '') qs.push('max=' + state.max);
      if (state.stockOnly) qs.push('stock=1');
      if (state.sort !== 'featured') qs.push('sort=' + state.sort);
      history.replaceState(null, '', qs.length ? '?' + qs.join('&') : location.pathname);
    }

    function syncControls() {
      els('[data-f-cat]').forEach(function (i) { i.checked = state.cats.indexOf(i.value) > -1; });
      els('[data-f-color]').forEach(function (i) { i.checked = state.colors.indexOf(i.value) > -1; });
      els('[data-f-size]').forEach(function (i) { i.checked = state.sizes.indexOf(i.value) > -1; });
      var q = el('[data-f-q]'); if (q) q.value = state.q;
      var min = el('[data-f-min]'); if (min) min.value = state.min;
      var max = el('[data-f-max]'); if (max) max.value = state.max;
      var s = el('[data-f-sort]'); if (s) s.value = state.sort;
      var st = el('[data-f-stock]'); if (st) st.checked = state.stockOnly;
      var clear = el('[data-f-q-clear]'); if (clear) clear.hidden = !state.q;
    }

    // filters markup
    var fCats = el('[data-cats]');
    if (fCats) {
      fCats.innerHTML = NOOL.categories.map(function (c) {
        var n = NOOL.products.filter(function (p) { return p.category === c.id; }).length;
        return '<label class="check"><input type="checkbox" data-f-cat value="' + c.id + '"><span>' + c.name + '</span><span class="n">' + n + '</span></label>';
      }).join('');
    }
    var fColors = el('[data-colors]');
    if (fColors) {
      var used = {};
      NOOL.products.forEach(function (p) {
        ((p.options || []).filter(function (o) { return o.type === 'color'; })[0] || { values: [] }).values.forEach(function (v) { used[v.id] = v; });
      });
      fColors.innerHTML = Object.keys(used).map(function (id) {
        var v = used[id];
        return '<label class="color-pick" title="' + esc(v.label) + '">' +
          '<input type="checkbox" data-f-color value="' + id + '" aria-label="' + esc(v.label) + '">' +
          '<span style="background:' + (v.hex || colorHex(id)) + '"></span></label>';
      }).join('');
    }
    var fSizes = el('[data-sizes]');
    if (fSizes) {
      fSizes.innerHTML = NOOL.sizeFacets.map(function (f) {
        var n = NOOL.products.filter(function (p) {
          return sizeLabels(p).some(function (l) { return f.test(p, l); });
        }).length;
        if (!n) return '';
        return '<label class="check"><input type="checkbox" data-f-size value="' + f.id + '">' +
          '<span>' + f.label + '</span><span class="n">' + n + '</span></label>';
      }).join('');
    }

    // events
    document.addEventListener('change', function (e) {
      var t = e.target;
      if (t.matches('[data-f-cat]')) {
        state.cats = t.checked ? state.cats.concat([t.value]) : state.cats.filter(function (c) { return c !== t.value; });
        render();
      } else if (t.matches('[data-f-color]')) {
        state.colors = t.checked ? state.colors.concat([t.value]) : state.colors.filter(function (c) { return c !== t.value; });
        render();
      } else if (t.matches('[data-f-size]')) {
        state.sizes = t.checked ? state.sizes.concat([t.value]) : state.sizes.filter(function (c) { return c !== t.value; });
        render();
      } else if (t.matches('[data-f-stock]')) {
        state.stockOnly = t.checked; render();
      } else if (t.matches('[data-f-sort]')) {
        state.sort = t.value; render();
      }
    });

    var qInput = el('[data-f-q]');
    if (qInput) {
      var tmr;
      qInput.addEventListener('input', function () {
        clearTimeout(tmr);
        var v = qInput.value;
        tmr = setTimeout(function () { state.q = v.trim(); render(); }, 160);
      });
    }
    var minI = el('[data-f-min]'), maxI = el('[data-f-max]');
    [minI, maxI].forEach(function (i) {
      if (!i) return;
      i.addEventListener('input', function () {
        state.min = minI ? minI.value : '';
        state.max = maxI ? maxI.value : '';
        render();
      });
    });

    document.addEventListener('click', function (e) {
      var chip = e.target.closest('[data-chip]');
      if (chip) {
        var k = chip.getAttribute('data-chip'), v = chip.getAttribute('data-chip-val');
        if (k === 'cat') state.cats = state.cats.filter(function (c) { return c !== v; });
        if (k === 'color') state.colors = state.colors.filter(function (c) { return c !== v; });
        if (k === 'size') state.sizes = state.sizes.filter(function (c) { return c !== v; });
        if (k === 'q') state.q = '';
        if (k === 'price') { state.min = ''; state.max = ''; }
        if (k === 'stock') state.stockOnly = false;
        render();
        return;
      }
      if (e.target.closest('[data-clear-all]')) {
        state = { cats: [], colors: [], sizes: [], q: '', min: '', max: '', sort: 'featured', stockOnly: false };
        render();
        return;
      }
      if (e.target.closest('[data-f-q-clear]')) {
        state.q = ''; render();
        return;
      }
      var toggle = e.target.closest('[data-filters-toggle]');
      if (toggle) {
        var panel = el('[data-filters]');
        panel.hidden = !panel.hidden;
        toggle.setAttribute('aria-expanded', String(!panel.hidden));
      }
    });

    // mobile: filters hidden by default
    if (window.matchMedia('(max-width: 900px)').matches) {
      var p = el('[data-filters]');
      if (p) p.hidden = true;
    }

    // category shortcut from the nav (?cat=) already handled by state
    render();
  }

  window.NoolPages = { cardHTML: cardHTML, refreshReveal: refreshReveal, el: el, els: els, esc: esc, param: param };

  document.addEventListener('DOMContentLoaded', function () {
    if (page === 'home') initHome();
    if (page === 'shop') initShop();
  });
})();

/* ---------- ملاحظة صغيرة فوق التذييل: كل شيء قابل للتغيير ---------- */
(function () {
  'use strict';
  var KEY = 'nool-brand-note-dismissed';
  var CSS = '.brand-note{max-width:1180px;margin:34px auto 0;padding:0 24px}' +
    '.brand-note__inner{display:flex;align-items:center;gap:16px;flex-wrap:wrap;background:#F5EEE2;border:1px solid #E3D9C9;border-radius:14px;padding:13px 18px}' +
    '.brand-note__text{flex:1;min-width:240px;margin:0;font-size:13.5px;line-height:1.65;color:#4B433A}' +
    '.brand-note__text b{font-weight:600;color:#221E19}' +
    '.brand-note__cta{flex:none;display:inline-flex;align-items:center;gap:7px;background:#3D4A3A;color:#fff;border-radius:999px;padding:8px 16px;font-size:13px;font-weight:500;text-decoration:none;transition:background .16s ease}' +
    '.brand-note__cta:hover{background:#33402F}' +
    '.brand-note__close{flex:none;width:30px;height:30px;border-radius:50%;border:1px solid #D3C7B4;background:transparent;color:#7A7065;font-size:17px;line-height:1;display:grid;place-items:center;cursor:pointer}' +
    '.brand-note__close:hover{border-color:#3D4A3A;color:#3D4A3A}' +
    '@media(max-width:600px){.brand-note{margin-top:24px;padding:0 16px}.brand-note__inner{padding:12px 14px;gap:10px}.brand-note__cta{width:100%;justify-content:center}}';

  function build() {
    try { if (sessionStorage.getItem(KEY) === '1') return; } catch (e) {}
    var footer = document.querySelector('footer.footer');
    if (!footer || document.querySelector('.brand-note')) return;

    var style = document.createElement('style');
    style.textContent = CSS;
    document.head.appendChild(style);

    var note = document.createElement('aside');
    note.className = 'brand-note';
    note.setAttribute('aria-label', 'ملاحظة عن هذه النسخة التجريبية');
    note.innerHTML = '<div class="brand-note__inner">' +
      '<p class="brand-note__text"><b>هذه نسخة تجريبية.</b> الألوان والاسم والشعار والمنتجات قابلة للتغيير لعلامتك، أو اطلب نموذجًا مختلفًا تمامًا من الصفر على ذوقك.</p>' +
      '<a class="brand-note__cta" href="https://bluener-dotcom.github.io/bluener-technologies/contact.html?project=nool-store#project-form">اطلب نموذجك</a>' +
      '<button class="brand-note__close" type="button" aria-label="إغلاق الملاحظة">&times;</button>' +
      '</div>';

    footer.parentNode.insertBefore(note, footer);

    note.querySelector('.brand-note__close').addEventListener('click', function () {
      try { sessionStorage.setItem(KEY, '1'); } catch (e) {}
      note.remove();
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
  else build();
})();
