/* نُول — الحالة المشتركة: السلة، السلة الجانبية، التنبيهات */
(function () {
  'use strict';

  var LS_CART = 'nool.cart.v1';
  var LS_PROMO = 'nool.promo.v1';
  var cart = [];
  var promo = null;

  /* ---------- helpers ---------- */
  function money(n) {
    return Number(n).toLocaleString('en-US') + ' ج.م';
  }
  function byId(id) {
    return NOOL.products.filter(function (p) { return p.id === id; })[0] || null;
  }
  function catName(id) {
    var c = NOOL.categories.filter(function (x) { return x.id === id; })[0];
    return c ? c.name : '';
  }
  function optValue(product, optId, valId) {
    var opt = (product.options || []).filter(function (o) { return o.id === optId; })[0];
    if (!opt) return null;
    return opt.values.filter(function (v) { return v.id === valId; })[0] || null;
  }
  function basePrice(product) {
    var prices = [];
    (product.options || []).forEach(function (o) {
      o.values.forEach(function (v) { if (v.price) prices.push(v.price); });
    });
    return prices.length ? Math.min.apply(null, prices) : 0;
  }
  function baseCompare(product) {
    return product.compareAt || null;
  }
  function inStock(product) {
    var ok = true;
    (product.options || []).forEach(function (o) {
      var any = o.values.some(function (v) { return (v.stock === undefined ? 1 : v.stock) > 0; });
      if (!any) ok = false;
    });
    return ok;
  }
  function lineKey(it) { return it.id + '::' + (it.size || '') + '::' + (it.color || ''); }

  function resolve(item) {
    var p = byId(item.id);
    if (!p) return null;
    var size = item.size ? optValue(p, 'size', item.size) : null;
    var color = item.color ? optValue(p, 'color', item.color) : null;
    var price = (size && size.price) || basePrice(p);
    var stock = Math.min(
      size ? (size.stock === undefined ? 99 : size.stock) : 99,
      color ? (color.stock === undefined ? 99 : color.stock) : 99
    );
    return {
      product: p, size: size, color: color, price: price, stock: stock,
      qty: item.qty, key: lineKey(item),
      image: p.image,
      name: p.name,
      variantLabel: [size && size.label, color && color.label].filter(Boolean).join(' · ')
    };
  }

  /* ---------- persistence ---------- */
  function load() {
    try {
      cart = JSON.parse(localStorage.getItem(LS_CART) || '[]').filter(function (it) { return byId(it.id); });
      promo = JSON.parse(localStorage.getItem(LS_PROMO) || 'null');
      if (promo && (!promo.code || promo.code !== NOOL.PROMO.code)) promo = null;
    } catch (e) { cart = []; promo = null; }
  }
  function save() {
    try {
      localStorage.setItem(LS_CART, JSON.stringify(cart));
      localStorage.setItem(LS_PROMO, JSON.stringify(promo));
    } catch (e) { /* private mode */ }
  }

  /* ---------- cart maths ---------- */
  function items() {
    return cart.map(resolve).filter(Boolean);
  }
  function count() {
    return cart.reduce(function (s, it) { return s + it.qty; }, 0);
  }
  function subtotal() {
    return items().reduce(function (s, it) { return s + it.price * it.qty; }, 0);
  }
  function discount() {
    if (!promo) return 0;
    return Math.round(subtotal() * promo.percent / 100);
  }
  function shippingFor(govName) {
    var g = NOOL.governorates.filter(function (x) { return x.name === govName; })[0];
    var fee = g ? g.fee : 90;
    return (subtotal() - discount()) >= NOOL.FREE_SHIPPING_AT ? 0 : fee;
  }
  function total(govName) {
    return subtotal() - discount() + shippingFor(govName);
  }

  /* ---------- mutations ---------- */
  function add(item, opts) {
    opts = opts || {};
    var key = lineKey(item);
    var existing = cart.filter(function (it) { return lineKey(it) === key; })[0];
    var r = resolve(item);
    var max = r ? r.stock : 99;
    if (existing) {
      existing.qty = Math.min(max, existing.qty + (item.qty || 1));
    } else {
      cart.push({ id: item.id, size: item.size || '', color: item.color || '', qty: Math.min(max, item.qty || 1) });
    }
    save();
    render();
    if (opts.silent !== true) {
      openDrawer();
      toast('أُضيفت القطعة إلى السلة');
    }
  }
  function setQty(key, qty) {
    cart.forEach(function (it) {
      if (lineKey(it) === key) it.qty = Math.max(0, qty);
    });
    cart = cart.filter(function (it) { return it.qty > 0; });
    save(); render(); emit();
  }
  function remove(key) {
    cart = cart.filter(function (it) { return lineKey(it) !== key; });
    save(); render(); emit();
  }
  function clear() {
    cart = []; promo = null; save(); render(); emit();
  }
  function applyPromo(code) {
    var c = String(code || '').trim().toUpperCase();
    if (c === NOOL.PROMO.code) { promo = { code: c, percent: NOOL.PROMO.percent }; save(); render(); emit(); return true; }
    return false;
  }
  function clearPromo() { promo = null; save(); render(); emit(); }

  function emit() {
    document.dispatchEvent(new CustomEvent('cart:change'));
  }

  /* ---------- toast ---------- */
  function toast(msg) {
    var wrap = document.querySelector('.toast-wrap');
    if (!wrap) { wrap = document.createElement('div'); wrap.className = 'toast-wrap'; document.body.appendChild(wrap); }
    var el = document.createElement('div');
    el.className = 'toast';
    el.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg><span></span>';
    el.querySelector('span').textContent = msg;
    wrap.appendChild(el);
    setTimeout(function () {
      el.style.transition = 'opacity .3s, transform .3s';
      el.style.opacity = '0'; el.style.transform = 'translateY(8px)';
      setTimeout(function () { el.remove(); }, 320);
    }, 2400);
  }

  /* ---------- drawer ---------- */
  function drawerEls() {
    return {
      scrim: document.querySelector('.drawer-scrim'),
      drawer: document.querySelector('.drawer'),
      body: document.querySelector('.drawer__body'),
      foot: document.querySelector('.drawer__foot')
    };
  }
  function openDrawer() {
    var d = drawerEls();
    if (!d.drawer) return;
    d.drawer.classList.add('is-open');
    d.scrim.classList.add('is-open');
    d.drawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    var first = d.drawer.querySelector('.drawer__close');
    if (first) first.focus({ preventScroll: true });
  }
  function closeDrawer() {
    var d = drawerEls();
    if (!d.drawer) return;
    d.drawer.classList.remove('is-open');
    d.scrim.classList.remove('is-open');
    d.drawer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function miniHTML(it) {
    return '' +
      '<div class="mini" data-key="' + it.key + '">' +
        '<img class="mini__img" src="' + it.image + '" alt="" loading="lazy">' +
        '<div>' +
          '<div class="mini__name">' + it.name + '</div>' +
          (it.variantLabel ? '<div class="mini__opt">' + it.variantLabel + '</div>' : '') +
          '<div class="qty" data-qty="' + it.key + '">' +
            '<button type="button" data-step="-1" aria-label="تقليل الكمية">−</button>' +
            '<span>' + it.qty + '</span>' +
            '<button type="button" data-step="1" aria-label="زيادة الكمية">+</button>' +
          '</div>' +
          '<button class="mini__remove" type="button" data-remove="' + it.key + '">إزالة</button>' +
        '</div>' +
        '<div class="mini__price">' + money(it.price * it.qty) + '</div>' +
      '</div>';
  }

  function render() {
    var list = items();
    var n = count();
    var sub = subtotal();

    document.querySelectorAll('[data-cart-count]').forEach(function (el) {
      el.textContent = n;
      el.classList.toggle('is-on', n > 0);
    });

    var d = drawerEls();
    if (d.body) {
      if (!list.length) {
        d.body.innerHTML = '' +
          '<div class="empty" style="border:0;background:none;padding:40px 0">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>' +
            '<h3>السلة فارغة</h3>' +
            '<p>لم تُضف أي قطعة بعد. ابدأ من قسم غرف النوم أو الحمام.</p>' +
            '<a class="btn btn--ghost btn--sm" href="shop.html">تصفّح المتجر</a>' +
          '</div>';
      } else {
        d.body.innerHTML = list.map(miniHTML).join('');
      }
      var rem = Math.max(0, NOOL.FREE_SHIPPING_AT - sub);
      var pct = Math.min(100, Math.round(sub / NOOL.FREE_SHIPPING_AT * 100));
      d.foot.innerHTML = '' +
        '<div class="ship-meter">' +
          '<p>' + (rem > 0
            ? 'باقي <b>' + money(rem) + '</b> لشحن مجاني'
            : 'شحن مجاني على هذا الطلب') + '</p>' +
          '<div class="ship-meter__bar"><i style="width:' + pct + '%"></i></div>' +
        '</div>' +
        '<div class="sum-row"><span>الإجمالي قبل الشحن</span><b>' + money(sub) + '</b></div>' +
        '<a class="btn btn--block" href="checkout.html" style="margin-top:10px">إتمام الشراء</a>' +
        '<a class="btn btn--ghost btn--block btn--sm" href="cart.html" style="margin-top:8px">عرض السلة</a>';
    }
  }

  /* ---------- global events ---------- */
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-step],[data-remove],[data-open-cart],[data-close-cart]');
    if (!t) return;
    if (t.hasAttribute('data-open-cart')) { e.preventDefault(); openDrawer(); return; }
    if (t.hasAttribute('data-close-cart')) { e.preventDefault(); closeDrawer(); return; }
    if (t.hasAttribute('data-remove')) { remove(t.getAttribute('data-remove')); return; }
    if (t.hasAttribute('data-step')) {
      var key = t.closest('[data-qty]').getAttribute('data-qty');
      var item = cart.filter(function (it) { return lineKey(it) === key; })[0];
      if (!item) return;
      setQty(key, item.qty + Number(t.getAttribute('data-step')));
    }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeDrawer();
  });

  /* ---------- scroll reveal ---------- */
  function initReveal() {
    var els = document.querySelectorAll('.reveal');
    if (!els.length) return;
    if (!('IntersectionObserver' in window)) {
      els.forEach(function (el) { el.classList.add('is-in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    els.forEach(function (el) { io.observe(el); });
  }

  function initHeader() {
    var header = document.querySelector('.header');
    if (!header) return;
    var onScroll = function () { header.classList.toggle('is-stuck', window.scrollY > 6); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- mobile menu ---------- */
  function initMenu() {
    var panel = document.querySelector('[data-mnav]');
    if (!panel) return;
    function open() {
      panel.classList.add('is-open');
      panel.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      var b = document.querySelector('[data-menu-toggle]');
      if (b) b.setAttribute('aria-expanded', 'true');
    }
    function close() {
      panel.classList.remove('is-open');
      panel.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      var b = document.querySelector('[data-menu-toggle]');
      if (b) b.setAttribute('aria-expanded', 'false');
    }
    document.addEventListener('click', function (e) {
      if (e.target.closest('[data-menu-toggle]')) { e.preventDefault(); open(); }
      else if (e.target.closest('[data-menu-close]')) { e.preventDefault(); close(); }
      else if (e.target.closest('.mnav nav a')) { close(); }
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  }

  /* ---------- public API ---------- */
  window.Cart = {
    items: items, count: count, subtotal: subtotal, discount: discount, total: total,
    shippingFor: shippingFor, add: add, setQty: setQty, remove: remove, clear: clear,
    applyPromo: applyPromo, clearPromo: clearPromo,
    promo: function () { return promo; },
    openDrawer: openDrawer, closeDrawer: closeDrawer, toast: toast,
    render: render, byId: byId, catName: catName, money: money,
    basePrice: basePrice, baseCompare: baseCompare, inStock: inStock, optValue: optValue, lineKey: lineKey
  };

  document.addEventListener('DOMContentLoaded', function () {
    load();
    render();
    initReveal();
    initHeader();
    initMenu();
  });
})();

/* ---------------------------------------------------------------
   شريط التنبيه يبقى مثبتًا أثناء التمرير: نقيس ارتفاعه ليجلس
   الترويسة تحته مباشرة بدل أن تختفي أو تتغطى.
   --------------------------------------------------------------- */
(function () {
  function sync() {
    var b = document.querySelector('.demo-bar, .demo-ribbon');
    if (!b) return;
    document.documentElement.style.setProperty('--demo-h', b.offsetHeight + 'px');
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', sync);
  else sync();
  window.addEventListener('load', sync);
  window.addEventListener('resize', sync);
})();
