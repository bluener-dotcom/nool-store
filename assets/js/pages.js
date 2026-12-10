/* نُول — صفحات المنتج والسلة والدفع والتأكيد */
(function () {
  'use strict';

  var P = window.NoolPages;
  var C = window.Cart;
  var page = document.body.getAttribute('data-page');
  var el = P.el, els = P.els, esc = P.esc, param = P.param;

  /* ======================================================================
     صفحة المنتج
     ====================================================================== */
  function initProduct() {
    var host = el('[data-product]');
    if (!host) return;
    var product = C.byId(param('id'));
    if (!product) {
      host.innerHTML = '<div class="empty" style="margin-block:40px"><h3>المنتج غير موجود</h3>' +
        '<p>ربما تغيّر الرابط. تصفّح كل المنتجات من صفحة المتجر.</p>' +
        '<a class="btn btn--ghost btn--sm" href="shop.html">المتجر</a></div>';
      return;
    }

    document.title = product.name + ' — نُول';

    var sizeOpt = (product.options || []).filter(function (o) { return o.id === 'size'; })[0];
    var colorOpt = (product.options || []).filter(function (o) { return o.type === 'color'; })[0];
    var sel = {
      size: sizeOpt ? (sizeOpt.values.filter(function (v) { return (v.stock || 0) > 0; })[0] || sizeOpt.values[0]).id : '',
      color: colorOpt ? (colorOpt.values.filter(function (v) { return (v.stock || 0) > 0; })[0] || colorOpt.values[0]).id : ''
    };
    var qty = 1;

    function currentPrice() {
      var s = sel.size ? C.optValue(product, 'size', sel.size) : null;
      return (s && s.price) || C.basePrice(product);
    }
    function currentStock() {
      var s = sel.size ? C.optValue(product, 'size', sel.size) : null;
      var c = sel.color ? C.optValue(product, 'color', sel.color) : null;
      return Math.min(s ? (s.stock || 0) : 99, c ? (c.stock || 0) : 99);
    }

    var crumbCat = NOOL.categories.filter(function (c) { return c.id === product.category; })[0];
    var thumbs = [
      { pos: '50% 50%', scale: 1, label: 'الصورة الكاملة' },
      { pos: '26% 32%', scale: 1.95, label: 'تفصيل النسيج' },
      { pos: '74% 70%', scale: 2.15, label: 'تفصيل الحاشية' }
    ];

    host.innerHTML = '' +
      '<nav class="breadcrumb" aria-label="مسار التصفح">' +
        '<a href="index.html">الرئيسية</a><span>/</span>' +
        '<a href="shop.html">المتجر</a><span>/</span>' +
        '<a href="shop.html?cat=' + product.category + '">' + esc(crumbCat ? crumbCat.name : '') + '</a><span>/</span>' +
        '<span aria-current="page" style="opacity:.85;color:var(--ink-2)">' + esc(product.name) + '</span>' +
      '</nav>' +
      '<div class="product">' +
        '<div class="gallery">' +
          '<div class="gallery__main" data-zoom>' +
            '<img src="' + product.image + '" alt="' + esc(product.name) + '" data-main-img width="1200" height="1200">' +
            '<span class="gallery__hint">مرّر المؤشر للتكبير</span>' +
          '</div>' +
          '<div class="thumbs" role="group" aria-label="صور المنتج">' +
            thumbs.map(function (t, i) {
              return '<button class="thumb" type="button" data-thumb="' + i + '" aria-current="' + (i === 0) + '" aria-label="' + t.label + '">' +
                '<img src="' + product.image + '" alt="" style="object-position:' + t.pos + ';transform:scale(' + t.scale + ')">' +
              '</button>';
            }).join('') +
          '</div>' +
        '</div>' +
        '<div class="p-info">' +
          '<span class="p-cat">' + esc(crumbCat ? crumbCat.name : '') + '</span>' +
          '<h1 class="p-title">' + esc(product.name) + '</h1>' +
          '<div class="p-price"><span class="price num" data-price>' + C.money(currentPrice()) + '</span>' +
            '<span class="muted" style="font-size:.8rem">شامل الضريبة · الشحن يُحسب عند الدفع</span>' +
          '</div>' +
          '<p class="p-summary">' + esc(product.summary) + '</p>' +
          (sizeOpt ? '<div class="opt"><div class="opt__head"><span>المقاس</span>' +
            '<a class="size-guide-link" href="#specs">دليل المقاسات</a></div>' +
            '<div class="opt-row" data-sizes-row>' + sizeOpt.values.map(function (v) {
              var out = (v.stock || 0) <= 0;
              return '<button class="pill" type="button" data-size="' + v.id + '" aria-pressed="' + (v.id === sel.size) + '"' + (out ? ' disabled' : '') + '>' + esc(v.label) + (out ? ' — غير متوفر' : '') + '</button>';
            }).join('') + '</div></div>' : '') +
          (colorOpt ? '<div class="opt"><div class="opt__head"><span>اللون</span><em data-color-name>' +
            esc((colorOpt.values.filter(function (v) { return v.id === sel.color; })[0] || {}).label || '') + '</em></div>' +
            '<div class="opt-row" data-colors-row>' + colorOpt.values.map(function (v) {
              var out = (v.stock || 0) <= 0;
              return '<button class="cpill" type="button" data-color="' + v.id + '" aria-pressed="' + (v.id === sel.color) + '"' + (out ? ' disabled' : '') + '>' +
                '<i style="background:' + (v.hex || '#ccc') + '"></i>' + esc(v.label) + '</button>';
            }).join('') + '</div></div>' : '') +
          '<div class="stock-note" data-stock></div>' +
          '<div class="buy-row">' +
            '<div class="qty qty--lg">' +
              '<button type="button" data-q="-1" aria-label="تقليل الكمية">−</button>' +
              '<span data-qty>1</span>' +
              '<button type="button" data-q="1" aria-label="زيادة الكمية">+</button>' +
            '</div>' +
            '<button class="btn" type="button" data-add>أضف إلى السلة</button>' +
          '</div>' +
          '<div class="delivery-card">' +
            '<div class="delivery-card__row">' +
              '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M3 7h11v10H3z"/><path d="M14 10h4l3 3v4h-7z"/><circle cx="7" cy="18" r="1.6"/><circle cx="17" cy="18" r="1.6"/></svg>' +
              '<label for="gov" style="flex:1">التوصيل إلى</label>' +
              '<select class="select" id="gov" data-gov style="max-width:180px">' +
                NOOL.governorates.map(function (g) { return '<option value="' + g.name + '">' + g.name + '</option>'; }).join('') +
              '</select>' +
            '</div>' +
            '<div class="delivery-card__row" data-eta style="color:var(--ink-3);font-size:.84rem"></div>' +
          '</div>' +
          '<div class="acc" id="specs">' +
            '<details><summary>الوصف الكامل</summary><div class="acc__body">' + esc(product.description) + '</div></details>' +
            '<details open><summary>المواصفات</summary><div class="acc__body">' +
              '<table class="spec-table">' + product.specs.map(function (s) {
                return '<tr><th>' + esc(s[0]) + '</th><td>' + esc(s[1]) + '</td></tr>';
              }).join('') + '</table></div></details>' +
            '<details><summary>العناية بالقطعة</summary><div class="acc__body">' + esc(product.care) + '</div></details>' +
            '<details><summary>الشحن والاستبدال</summary><div class="acc__body">' +
              'الشحن 60 ج.م داخل القاهرة والجيزة و90 ج.م لباقي المحافظات، ومجانًا على الطلبات فوق ' + C.money(NOOL.FREE_SHIPPING_AT) + '. ' +
              'الاستبدال أو الاسترداد خلال 14 يومًا من الاستلام، بشرط أن تكون القطعة مغسولة أو غير مغسولة وبحالتها الأصلية مع الغلاف.</div></details>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<section class="section section--tight" style="border-top:1px solid var(--line)">' +
        '<div class="section-head"><div><span class="eyebrow">قد يعجبك أيضًا</span><h2>من نفس القسم</h2></div>' +
        '<a class="link-arrow" href="shop.html?cat=' + product.category + '">كل ' + esc(crumbCat ? crumbCat.name : '') +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 12H5"/><path d="m12 5-7 7 7 7"/></svg></a></div>' +
        '<div class="grid-products" data-related></div>' +
      '</section>' +
      '<div class="sticky-buy" data-sticky>' +
        '<div class="sticky-buy__info"><b data-sticky-price>' + C.money(currentPrice()) + '</b><span>' + esc(product.name) + '</span></div>' +
        '<button class="btn btn--sm" type="button" data-add>أضف إلى السلة</button>' +
      '</div>';

    var related = NOOL.products.filter(function (p) { return p.category === product.category && p.id !== product.id; }).slice(0, 4);
    if (related.length < 4) {
      NOOL.products.forEach(function (p) {
        if (related.length < 4 && p.id !== product.id && related.indexOf(p) === -1) related.push(p);
      });
    }
    el('[data-related]').innerHTML = related.map(P.cardHTML).join('');

    function paint() {
      var price = currentPrice();
      el('[data-price]').textContent = C.money(price);
      var sp = el('[data-sticky-price]'); if (sp) sp.textContent = C.money(price);
      var stock = currentStock();
      var note = el('[data-stock]');
      if (stock <= 0) {
        note.className = 'stock-note is-out';
        note.innerHTML = '<span class="dot"></span> غير متوفر بهذا الاختيار';
        el('[data-add]').disabled = true;
      } else if (stock <= 4) {
        note.className = 'stock-note is-low';
        note.innerHTML = '<span class="dot"></span> آخر ' + stock + ' قطع في المخزون';
        el('[data-add]').disabled = false;
      } else {
        note.className = 'stock-note';
        note.innerHTML = '<span class="dot"></span> متوفر — يُشحن خلال 24 ساعة';
        el('[data-add]').disabled = false;
      }
      els('[data-size]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-size') === sel.size)); });
      els('[data-color]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-color') === sel.color)); });
      var cn = el('[data-color-name]');
      if (cn && colorOpt) {
        var cv = colorOpt.values.filter(function (v) { return v.id === sel.color; })[0];
        cn.textContent = cv ? cv.label : '';
      }
      el('[data-qty]').textContent = qty;
      paintEta();
    }

    function paintEta() {
      var g = NOOL.governorates.filter(function (x) { return x.name === el('[data-gov]').value; })[0];
      var eta = el('[data-eta]');
      if (!g) { eta.textContent = ''; return; }
      var fee = currentPrice() >= NOOL.FREE_SHIPPING_AT ? 0 : g.fee;
      eta.innerHTML = 'التوصيل في ' + g.days + ' أيام عمل · ' + (fee === 0 ? '<b style="color:var(--ok)">شحن مجاني</b>' : 'الشحن ' + C.money(g.fee));
    }

    host.addEventListener('click', function (e) {
      var sBtn = e.target.closest('[data-size]');
      if (sBtn) { sel.size = sBtn.getAttribute('data-size'); paint(); return; }
      var cBtn = e.target.closest('[data-color]');
      if (cBtn) { sel.color = cBtn.getAttribute('data-color'); paint(); return; }
      var qBtn = e.target.closest('[data-q]');
      if (qBtn) {
        qty = Math.max(1, Math.min(currentStock() || 1, qty + Number(qBtn.getAttribute('data-q'))));
        paint();
        return;
      }
      if (e.target.closest('[data-add]')) {
        if (currentStock() <= 0) { C.toast('هذا الاختيار غير متوفر حاليًا'); return; }
        C.add({ id: product.id, size: sel.size, color: sel.color, qty: qty });
        return;
      }
      var thumb = e.target.closest('[data-thumb]');
      if (thumb) {
        var i = Number(thumb.getAttribute('data-thumb'));
        els('[data-thumb]').forEach(function (b) { b.setAttribute('aria-current', String(b === thumb)); });
        var img = el('[data-main-img]');
        img.style.objectPosition = thumbs[i].pos;
        img.style.transform = thumbs[i].scale === 1 ? 'none' : 'scale(' + thumbs[i].scale + ')';
      }
    });

    el('[data-gov]').addEventListener('change', paintEta);

    // zoom on hover
    var zm = el('[data-zoom]');
    if (zm && window.matchMedia('(hover: hover)').matches) {
      zm.addEventListener('mousemove', function (e) {
        var r = zm.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width * 100;
        var y = (e.clientY - r.top) / r.height * 100;
        el('[data-main-img]').style.transformOrigin = x + '% ' + y + '%';
      });
      zm.addEventListener('mouseenter', function () { zm.classList.add('is-zoomed'); });
      zm.addEventListener('mouseleave', function () { zm.classList.remove('is-zoomed'); });
    }

    // sticky buy bar
    var buyRow = el('.buy-row');
    var sticky = el('[data-sticky]');
    if (buyRow && sticky && 'IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        var out = !entries[0].isIntersecting && entries[0].boundingClientRect.top < 0;
        sticky.classList.toggle('is-on', out);
      }, { threshold: 0 }).observe(buyRow);
    }

    paint();
    P.refreshReveal();
  }

  /* ======================================================================
     السلة
     ====================================================================== */
  function initCart() {
    var list = el('[data-cart-list]');
    if (!list) return;

    function render() {
      var items = C.items();
      var wrap = el('[data-cart-wrap]');
      var emptyBox = el('[data-cart-empty]');
      if (!items.length) {
        if (wrap) wrap.hidden = true;
        if (emptyBox) emptyBox.hidden = false;
        return;
      }
      if (wrap) wrap.hidden = false;
      if (emptyBox) emptyBox.hidden = true;

      list.innerHTML = items.map(function (it) {
        return '' +
          '<div class="line">' +
            '<a href="product.html?id=' + it.product.id + '"><img class="line__img" src="' + it.image + '" alt="' + esc(it.name) + '" loading="lazy"></a>' +
            '<div>' +
              '<div class="line__name"><a href="product.html?id=' + it.product.id + '">' + esc(it.name) + '</a></div>' +
              (it.variantLabel ? '<div class="line__opt">' + esc(it.variantLabel) + '</div>' : '') +
              '<div class="line__unit">' + C.money(it.price) + ' للقطعة</div>' +
              '<div class="qty" data-qty="' + it.key + '" style="margin-top:10px">' +
                '<button type="button" data-step="-1" aria-label="تقليل الكمية">−</button>' +
                '<span>' + it.qty + '</span>' +
                '<button type="button" data-step="1" aria-label="زيادة الكمية">+</button>' +
              '</div>' +
            '</div>' +
            '<div class="line__right">' +
              '<span class="line__total num">' + C.money(it.price * it.qty) + '</span>' +
              '<button class="mini__remove" type="button" data-remove="' + it.key + '">إزالة</button>' +
            '</div>' +
          '</div>';
      }).join('');

      var sub = C.subtotal(), disc = C.discount();
      var sum = el('[data-summary]');
      sum.innerHTML = '' +
        '<h3>ملخص الطلب</h3>' +
        '<div class="sum-row"><span>المجموع (' + C.count() + ' قطعة)</span><span class="num">' + C.money(sub) + '</span></div>' +
        (disc ? '<div class="sum-row" style="color:var(--ok)"><span>خصم ' + esc(C.promo().code) + '</span><span class="num">− ' + C.money(disc) + '</span></div>' : '') +
        '<div class="sum-row"><span>الشحن</span><span class="num">' + (sub - disc >= NOOL.FREE_SHIPPING_AT ? 'مجاني' : 'من 60 ج.م') + '</span></div>' +
        '<form class="promo" data-promo>' +
          '<input class="input" type="text" name="code" placeholder="كود الخصم" aria-label="كود الخصم" value="' + (C.promo() ? C.promo().code : '') + '">' +
          '<button class="btn btn--ghost" type="submit">تطبيق</button>' +
        '</form>' +
        (C.promo() ? '<p class="promo-ok">✓ تم تطبيق كود ' + esc(C.promo().code) + ' — خصم ' + C.promo().percent + '%</p>' : '<p class="sum-note">جرّب الكود <b>NOOL10</b> لخصم 10%.</p>') +
        '<div class="sum-row sum-row--total"><span>الإجمالي</span><b class="num">' + C.money(sub - disc) + '</b></div>' +
        '<a class="btn btn--block" href="checkout.html" style="margin-top:14px">إتمام الشراء</a>' +
        '<p class="sum-note">الشحن يُحسب في الخطوة التالية حسب المحافظة. الدفع عند الاستلام متاح في كل المحافظات.</p>';
    }

    document.addEventListener('cart:change', render);
    document.addEventListener('click', function (e) {
      if (e.target.closest('[data-clear-cart]')) { C.clear(); }
    });
    document.addEventListener('submit', function (e) {
      var f = e.target.closest('[data-promo]');
      if (!f) return;
      e.preventDefault();
      var v = f.querySelector('input').value;
      if (C.applyPromo(v)) C.toast('تم تطبيق كود الخصم');
      else C.toast('الكود غير صحيح');
    });
    render();
  }

  /* ======================================================================
     إتمام الشراء
     ====================================================================== */
  function initCheckout() {
    var form = el('[data-checkout]');
    if (!form) return;
    var items = C.items();
    if (!items.length) {
      el('[data-checkout-wrap]').innerHTML = '<div class="empty" style="margin-block:50px">' +
        '<h3>لا يوجد ما يمكن شراؤه</h3><p>السلة فارغة. أضف قطعة أولًا ثم عُد إلى هنا.</p>' +
        '<a class="btn btn--ghost btn--sm" href="shop.html">تصفّح المتجر</a></div>';
      return;
    }

    var gov = el('[data-gov]');
    gov.innerHTML = '<option value="">اختر المحافظة</option>' + NOOL.governorates.map(function (g) {
      return '<option value="' + g.name + '">' + g.name + '</option>';
    }).join('');

    function paintSummary() {
      var sub = C.subtotal(), disc = C.discount();
      var gname = gov.value;
      var ship = gname ? C.shippingFor(gname) : 0;
      var tot = sub - disc + ship;
      el('[data-checkout-summary]').innerHTML = '' +
        '<div class="mini-sum">' + items.map(function (it) {
          return '<div class="mini">' +
            '<img class="mini__img" src="' + it.image + '" alt="">' +
            '<div><div class="mini__name">' + esc(it.name) + '</div>' +
            (it.variantLabel ? '<div class="mini__opt">' + esc(it.variantLabel) + ' × ' + it.qty + '</div>' : '') + '</div>' +
            '<div class="mini__price num">' + C.money(it.price * it.qty) + '</div></div>';
        }).join('') + '</div>' +
        '<div class="sum-row" style="margin-top:14px"><span>المجموع</span><span class="num">' + C.money(sub) + '</span></div>' +
        (disc ? '<div class="sum-row" style="color:var(--ok)"><span>خصم ' + esc(C.promo().code) + '</span><span class="num">− ' + C.money(disc) + '</span></div>' : '') +
        '<div class="sum-row"><span>الشحن</span><span class="num">' + (gname ? (ship === 0 ? 'مجاني' : C.money(ship)) : '—') + '</span></div>' +
        '<div class="sum-row sum-row--total"><span>الإجمالي</span><b class="num">' + C.money(tot) + '</b></div>' +
        (gname && ship > 0 ? '<p class="sum-note">الشحن إلى ' + esc(gname) + ' خلال ' + (NOOL.governorates.filter(function (g) { return g.name === gname; })[0] || {}).days + ' أيام عمل.</p>' : '') +
        (gname && ship === 0 ? '<p class="sum-note">طلبك فوق ' + C.money(NOOL.FREE_SHIPPING_AT) + '، لذلك الشحن مجاني.</p>' : '');
      return tot;
    }

    gov.addEventListener('change', function () {
      paintSummary();
      clearError(gov);
    });

    // payment method toggle
    els('input[name="pay"]').forEach(function (r) {
      r.addEventListener('change', function () {
        var card = el('[data-card-fields]');
        card.classList.toggle('is-on', r.value === 'card' && r.checked);
      });
    });

    function setError(field, msg) {
      var wrap = field.closest('.field');
      if (!wrap) return;
      wrap.classList.add('has-error');
      field.setAttribute('aria-invalid', 'true');
      var e = wrap.querySelector('.field__error');
      if (e) e.textContent = msg;
    }
    function clearError(field) {
      var wrap = field.closest('.field');
      if (!wrap) return;
      wrap.classList.remove('has-error');
      field.removeAttribute('aria-invalid');
    }

    var rules = {
      name: function (v) { return v.trim().length >= 4 || 'اكتب الاسم بالكامل (4 أحرف على الأقل).'; },
      phone: function (v) {
        var d = v.replace(/[\s\-()]/g, '');
        return /^01[0125][0-9]{8}$/.test(d) || 'رقم موبايل مصري من 11 رقمًا يبدأ بـ 010 أو 011 أو 012 أو 015.';
      },
      gov: function (v) { return !!v || 'اختر المحافظة حتى نحسب الشحن.'; },
      city: function (v) { return v.trim().length >= 3 || 'اكتب المدينة أو المنطقة.'; },
      address: function (v) { return v.trim().length >= 10 || 'اكتب العنوان بالتفصيل: الشارع، رقم العمارة، الدور.'; }
    };

    form.addEventListener('input', function (e) {
      if (rules[e.target.name]) {
        var r = rules[e.target.name](e.target.value);
        if (r === true) clearError(e.target); else setError(e.target, r);
      }
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = true, firstBad = null;
      Object.keys(rules).forEach(function (n) {
        var f = form.elements[n];
        if (!f) return;
        var r = rules[n](f.value);
        if (r !== true) { setError(f, r); ok = false; if (!firstBad) firstBad = f; }
        else clearError(f);
      });

      var pay = (form.querySelector('input[name="pay"]:checked') || {}).value || 'cod';
      if (pay === 'card') {
        var num = form.elements.cardNumber, exp = form.elements.cardExp, cvv = form.elements.cardCvv;
        var digits = (num.value || '').replace(/\s/g, '');
        if (digits.length !== 16 || !/^\d+$/.test(digits)) { setError(num, 'رقم بطاقة من 16 رقمًا. استخدم رقمًا تجريبيًا مثل 4242 4242 4242 4242.'); ok = false; firstBad = firstBad || num; }
        else clearError(num);
        if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(exp.value)) { setError(exp, 'اكتب التاريخ بصيغة MM/YY.'); ok = false; firstBad = firstBad || exp; }
        else clearError(exp);
        if (!/^\d{3,4}$/.test(cvv.value)) { setError(cvv, 'رمز التحقق 3 أرقام.'); ok = false; firstBad = firstBad || cvv; }
        else clearError(cvv);
      }

      if (!ok) {
        if (firstBad) { firstBad.focus({ preventScroll: false }); }
        C.toast('راجع الحقول المطلوبة');
        return;
      }

      var sub = C.subtotal(), disc = C.discount(), ship = C.shippingFor(gov.value);
      var order = {
        no: 'NOOL-' + new Date().getFullYear() + '-' + String(Math.floor(1000 + Math.random() * 9000)),
        at: new Date().toISOString(),
        items: items.map(function (it) {
          return { name: it.name, variant: it.variantLabel, qty: it.qty, price: it.price, image: it.image, id: it.product.id };
        }),
        subtotal: sub, discount: disc, shipping: ship, total: sub - disc + ship,
        pay: pay === 'card' ? 'بطاقة (تجريبي)' : 'الدفع عند الاستلام',
        customer: {
          name: form.elements.name.value.trim(),
          phone: form.elements.phone.value.trim(),
          gov: gov.value,
          city: form.elements.city.value.trim(),
          address: form.elements.address.value.trim(),
          notes: (form.elements.notes || {}).value || ''
        },
        eta: (NOOL.governorates.filter(function (g) { return g.name === gov.value; })[0] || {}).days || '2–4'
      };
      try { sessionStorage.setItem('nool.order', JSON.stringify(order)); } catch (err) {}
      C.clear();
      location.href = 'confirmation.html';
    });

    paintSummary();
  }

  /* ======================================================================
     تأكيد الطلب
     ====================================================================== */
  function initConfirm() {
    var host = el('[data-confirm]');
    if (!host) return;
    var order = null;
    try { order = JSON.parse(sessionStorage.getItem('nool.order') || 'null'); } catch (e) {}
    if (!order) {
      host.innerHTML = '<div class="empty"><h3>لا يوجد طلب لعرضه</h3>' +
        '<p>هذه الصفحة تُعرض بعد إتمام الشراء فقط. ابدأ من المتجر وأكمل الخطوات لتصل إلى هنا.</p>' +
        '<a class="btn btn--ghost btn--sm" href="shop.html">تصفّح المتجر</a></div>';
      return;
    }
    document.title = 'تم استلام طلبك التجريبي ' + order.no + ' — نُول';
    host.innerHTML = '' +
      '<div class="confirm__mark"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg></div>' +
      '<h1>تم استلام طلبك التجريبي</h1>' +
      '<p class="lead">شكرًا يا ' + esc(order.customer.name.split(' ')[0]) + '. هذه صفحة طلب تجريبية: لم يُرسَل أي تأكيد، ولم يتصل بك أحد، ولن يُشحن شيء. في متجر حقيقي كانت رسالة التأكيد ستصل على ' + esc(order.customer.phone) + '، ويتصل الفريق قبل الشحن.</p>' +
      '<div class="confirm__no">رقم الطلب <b>' + esc(order.no) + '</b></div>' +
      '<div class="timeline">' +
        '<div class="tl is-done"><b>تم الاستلام</b>' + new Date(order.at).toLocaleDateString('ar-EG', { day: 'numeric', month: 'long' }) + '</div>' +
        '<div class="tl"><b>التجهيز</b>خلال 24 ساعة</div>' +
        '<div class="tl"><b>الشحن</b>' + esc(order.eta) + ' أيام عمل</div>' +
        '<div class="tl"><b>التسليم</b>حتى باب المنزل</div>' +
      '</div>' +
      '<div class="confirm-card">' +
        '<h3>ملخص الطلب</h3>' +
        order.items.map(function (it) {
          return '<div class="mini">' +
            '<img class="mini__img" src="' + it.image + '" alt="">' +
            '<div><div class="mini__name">' + esc(it.name) + '</div>' +
            (it.variant ? '<div class="mini__opt">' + esc(it.variant) + ' × ' + it.qty + '</div>' : '<div class="mini__opt">× ' + it.qty + '</div>') + '</div>' +
            '<div class="mini__price num">' + C.money(it.price * it.qty) + '</div></div>';
        }).join('') +
        '<div class="sum-row" style="margin-top:12px"><span>المجموع</span><span class="num">' + C.money(order.subtotal) + '</span></div>' +
        (order.discount ? '<div class="sum-row" style="color:var(--ok)"><span>الخصم</span><span class="num">− ' + C.money(order.discount) + '</span></div>' : '') +
        '<div class="sum-row"><span>الشحن</span><span class="num">' + (order.shipping === 0 ? 'مجاني' : C.money(order.shipping)) + '</span></div>' +
        '<div class="sum-row sum-row--total"><span>الإجمالي</span><b class="num">' + C.money(order.total) + '</b></div>' +
        '<p class="sum-note">طريقة الدفع: ' + esc(order.pay) + '.</p>' +
      '</div>' +
      '<div class="confirm-card">' +
        '<h3>بيانات التوصيل</h3>' +
        '<dl class="kv">' +
          '<dt>الاسم</dt><dd>' + esc(order.customer.name) + '</dd>' +
          '<dt>الموبايل</dt><dd dir="ltr" style="text-align:start">' + esc(order.customer.phone) + '</dd>' +
          '<dt>المحافظة</dt><dd>' + esc(order.customer.gov) + '</dd>' +
          '<dt>العنوان</dt><dd>' + esc(order.customer.city) + ' — ' + esc(order.customer.address) + '</dd>' +
          (order.customer.notes ? '<dt>ملاحظات</dt><dd>' + esc(order.customer.notes) + '</dd>' : '') +
        '</dl>' +
      '</div>' +
      '<p class="muted" style="font-size:.84rem;margin-top:18px">هذا طلب تجريبي على موقع عرض. لم يُخصم أي مبلغ، ولم يُرسل أي شيء فعليًا، والبيانات التي أدخلتها تبقى في هذا المتصفح فقط.</p>' +
      '<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:22px">' +
        '<a class="btn" href="shop.html">متابعة التصفّح</a>' +
        '<a class="btn btn--ghost" href="index.html">الرئيسية</a>' +
      '</div>';
  }

  document.addEventListener('DOMContentLoaded', function () {
    if (page === 'product') initProduct();
    if (page === 'cart') initCart();
    if (page === 'checkout') initCheckout();
    if (page === 'confirm') initConfirm();
  });
})();
