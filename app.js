/* ============================================
   Rawa Store — Interactive Storefront Logic
   Vanilla JS with localStorage persistence
   ============================================ */

const EXCHANGE_RATE = 1310; // Approximate IQD per USD
const FREE_SHIPPING_IQD = 150000;
const SHIPPING_FEE_IQD = 5000;
const PROMO_CODES = {
  RAWA10: { percent: 10, label: 'خصم 10%' },
  WELCOME15: { percent: 15, label: 'خصم ترحيبي 15%' },
};

const CATEGORY_LABELS = {
  all: 'الكل',
  electronics: 'إلكترونيات',
  home: 'المنزل والقهوة',
  accessories: 'إكسسوارات',
  fragrance: 'العناية والعطور',
};

const PRODUCTS = [
  {
    id: 'headphones-atheer',
    name: 'سماعة أثير اللاسلكية',
    category: 'electronics',
    priceIqd: 185000,
    oldPriceIqd: 215000,
    rating: 4.9,
    reviews: 84,
    tag: 'خصم 14%',
    tagType: 'sale',
    featuredRank: 1,
    image: 'assets/headphones.jpg',
    shortDesc: 'عزل ضوضاء فعّال، صوت نقي متوازن ووسائد جلدية فائقة النعومة.',
    fullDesc: 'صُمّمت سماعة أثير للاستماع الطويل دون إجهاد. تجمع بين هيكل ألمنيوم مصقول ووسائد ميموري فوم مكسوة بجلد ناعم، مع بطارية تدوم حتى 45 ساعة تشغيل متواصل وشحن سريع عبر منفذ USB-C.',
    variants: ['فحمي مطفي', 'رملي دافئ', 'فضي مصقول'],
    specs: [
      'عزل ضوضاء هجين حتى 42 ديسيبل',
      'بطارية تدوم حتى 45 ساعة تشغيل',
      'اتصال بلوتوث 5.4 مع دعم جهازين معاً',
      'ضمان رسمي لمدة سنة كاملة',
    ],
  },
  {
    id: 'smartwatch-madar',
    name: 'ساعة مدار الذكية',
    category: 'electronics',
    priceIqd: 240000,
    oldPriceIqd: null,
    rating: 4.8,
    reviews: 62,
    tag: 'جديد',
    tagType: 'new',
    featuredRank: 2,
    image: 'assets/smartwatch.jpg',
    shortDesc: 'هيكل تيتانيوم مصقول، شاشة OLED هادئة وسوار قماشي منسوج.',
    fullDesc: 'ساعة ذكية بمظهر كلاسيكي راقٍ خالٍ من الضجيج البصري. تتابع نبض القلب وجودة النوم والنشاط اليومي بدقة عالية، وتقاوم الماء حتى عمق 50 متراً مع عمر بطارية يصل إلى 10 أيام.',
    variants: ['سوار رملي', 'سوار زيتوني', 'سوار أسود'],
    specs: [
      'هيكل تيتانيوم مقاوم للخدش بقطر 42 ملم',
      'عمر بطارية حتى 10 أيام بالشحنة الواحدة',
      'مقاومة للماء بمعيار 5ATM',
      'متوافقة مع iOS وAndroid بالكامل',
    ],
  },
  {
    id: 'kettle-subh',
    name: 'إبريق صُبح للقهوة المختصة',
    category: 'home',
    priceIqd: 75000,
    oldPriceIqd: null,
    rating: 4.9,
    reviews: 119,
    tag: 'الأكثر مبيعاً',
    tagType: 'new',
    featuredRank: 3,
    image: 'assets/kettle.jpg',
    shortDesc: 'فوهة دقيقة للترشيح اليدوي مع مقبض خشب جوز طبيعي وطلاء مطفي.',
    fullDesc: 'أداة أساسية لعشاق القهوة المختصة والترشيح اليدوي. يمنحك عنق الإبريق المنحني تحكماً كاملاً في سرعة وتدفق الماء لاستخلاص مثالي، بينما يضفي خشب الجوز الطبيعي لمسة دفء على ركن القهوة.',
    variants: ['أسود مطفي · سعة 900 مل', 'كريمي مطفي · سعة 900 مل'],
    specs: [
      'فولاذ مقاوم للصدأ مطلي سيراميكياً من الخارج',
      'مقبض ومقبض غطاء من خشب الجوز الطبيعي',
      'سعة مثالية 900 مل لتحضير 1–4 أكواب',
      'متوافق مع مواقد الغاز والكهرباء والحث',
    ],
  },
  {
    id: 'lamp-sukoon',
    name: 'مصباح سكون المعماري',
    category: 'home',
    priceIqd: 92000,
    oldPriceIqd: 108000,
    rating: 4.8,
    reviews: 47,
    tag: 'خصم 15%',
    tagType: 'sale',
    featuredRank: 4,
    image: 'assets/lamp.jpg',
    shortDesc: 'سيراميك رملي محبّب مع حلقة نحاس مصقول وإضاءة دافئة خافتة.',
    fullDesc: 'مصباح طاولة يمنح غرفتك أو مكتبك حضوراً معمارياً هادئاً وإضاءة دافئة غير مباشرة (2700K) تريح العينين في ساعات المساء. يعمل باللمس بثلاث درجات سطوع متدرجة.',
    variants: ['طيني دافئ', 'رملي عاجي'],
    specs: [
      'جسم مصنوع من السيراميك المصقول يدوياً',
      'تحكم باللمس بـ 3 مستويات إضاءة دافئة',
      'إضاءة LED اقتصادية بعمر 30,000 ساعة',
      'ارتفاع 28 سم · كابل قماشي أنيق',
    ],
  },
  {
    id: 'backpack-masar',
    name: 'حقيبة مسار اليومية',
    category: 'accessories',
    priceIqd: 115000,
    oldPriceIqd: null,
    rating: 4.9,
    reviews: 73,
    tag: null,
    tagType: null,
    featuredRank: 5,
    image: 'assets/backpack.jpg',
    shortDesc: 'قماش كانفاس مشمّع مقاوم للمطر مع أحزمة جلد طبيعي وإبزيم نحاسي.',
    fullDesc: 'رفيقة يومية متينة بتصميم كلاسيكي أنيق تتسع لحاسوب محمول حتى مقاس 16 بوصة، مع تقسيم داخلي ذكي وجيب أمامي سريع الوصول للمستلزمات اليومية.',
    variants: ['زيتوني ترابي', 'بني داكن'],
    specs: [
      'قماش كانفاس مشمّع طارد للماء',
      'جيب مبطّن للابتوب حتى 16 بوصة',
      'أحزمة جلد طبيعي تزداد جمالاً مع الاستخدام',
      'سعة عملية 22 لتر مع أكتاف مبطّنة مريحة',
    ],
  },
  {
    id: 'perfume-nasma',
    name: 'عطر نَسمَة الفاخر',
    category: 'fragrance',
    priceIqd: 130000,
    oldPriceIqd: null,
    rating: 5.0,
    reviews: 95,
    tag: 'الأكثر مبيعاً',
    tagType: 'new',
    featuredRank: 6,
    image: 'assets/perfume.jpg',
    shortDesc: 'مزيج هادئ من العنبر الدافئ، خشب الصندل ولمسة هيل عطرية.',
    fullDesc: 'عطر أو دو بارفان متوازن يناسب الجنسين وجميع الفصول. يفتتح بنفحات الهيل والبرغموت الخفيفة، ثم يستقر على قلب دافئ من خشب الأرز والصندل وقاعدة عنبر ومسك ناعم تدوم طويلاً.',
    variants: ['50 مل · Eau de Parfum', '100 مل · Eau de Parfum'],
    specs: [
      'تركيز عالٍ (22% زيوت عطرية طبيعية)',
      'ثبات ممتاز يصل إلى 10–12 ساعة',
      'زجاجة عنبرية تحفظ جودة العطر من الضوء',
      'غطاء خشب جوز داكن مصنوع بدقة',
    ],
  },
];

// State
const STORAGE_KEY = 'rawa_store_state_v1';
const defaultState = {
  cart: [], // { productId, variant, qty }
  wishlist: [], // [productId]
  currency: 'IQD', // 'IQD' | 'USD'
  theme: 'light',
  promoCode: null,
};

let state = loadState();
let activeCategory = 'all';
let searchQuery = '';
let sortMode = 'featured';
let currentModalProductId = null;
let currentModalVariant = null;
let currentModalQty = 1;

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    return {
      ...defaultState,
      ...saved,
      cart: Array.isArray(saved.cart) ? saved.cart : [],
      wishlist: Array.isArray(saved.wishlist) ? saved.wishlist : [],
    };
  } catch {
    return { ...defaultState };
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function formatPrice(iqd) {
  if (state.currency === 'USD') {
    const usd = iqd / EXCHANGE_RATE;
    return `$${usd.toFixed(usd % 1 === 0 ? 0 : 2)}`;
  }
  return `${Math.round(iqd).toLocaleString('en-US')} د.ع`;
}

function getProductById(id) {
  return PRODUCTS.find((p) => p.id === id);
}

// Toast
function showToast(msg) {
  const container = document.getElementById('toastContainer');
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = msg;
  container.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(8px)';
    el.style.transition = 'all 220ms ease';
    setTimeout(() => el.remove(), 240);
  }, 2400);
}

// Theme & Currency
function applyTheme() {
  document.documentElement.setAttribute('data-theme', state.theme);
}

function applyCurrencyLabels() {
  const btn = document.getElementById('currencyToggle');
  btn.textContent = state.currency === 'IQD' ? 'د.ع' : 'USD $';
  const freeLabel = document.querySelector('[data-free-ship-label]');
  if (freeLabel) freeLabel.textContent = formatPrice(FREE_SHIPPING_IQD);
}

// Filtering & Sorting
function getVisibleProducts() {
  const q = searchQuery.trim().toLowerCase();
  const list = PRODUCTS.filter((p) => {
    const matchCat = activeCategory === 'all' || p.category === activeCategory;
    const matchSearch =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.shortDesc.toLowerCase().includes(q) ||
      CATEGORY_LABELS[p.category].toLowerCase().includes(q);
    return matchCat && matchSearch;
  });

  switch (sortMode) {
    case 'price-asc':
      return list.sort((a, b) => a.priceIqd - b.priceIqd);
    case 'price-desc':
      return list.sort((a, b) => b.priceIqd - a.priceIqd);
    case 'rating':
      return list.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
    default:
      return list.sort((a, b) => a.featuredRank - b.featuredRank);
  }
}

function renderCatalog() {
  const grid = document.getElementById('productGrid');
  const empty = document.getElementById('emptyState');
  const countEl = document.getElementById('resultsCount');
  const items = getVisibleProducts();

  countEl.textContent = items.length;
  if (items.length === 0) {
    grid.innerHTML = '';
    empty.classList.remove('hidden');
    return;
  }

  empty.classList.add('hidden');
  grid.innerHTML = items
    .map((p, idx) => {
      const wished = state.wishlist.includes(p.id);
      return `
      <article class="product-card" style="animation-delay:${idx * 35}ms">
        <div class="product-media" data-open-product="${p.id}">
          <img src="${p.image}" alt="${p.name}" loading="lazy" />
          ${p.tag ? `<span class="product-tag ${p.tagType === 'sale' ? 'sale' : ''}">${p.tag}</span>` : ''}
          <button type="button" class="wish-btn ${wished ? 'active' : ''}" data-wish="${p.id}" aria-label="${wished ? 'إزالة من المفضلة' : 'إضافة إلى المفضلة'}">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
          </button>
        </div>

        <div class="product-info">
          <div class="product-meta-row">
            <span>${CATEGORY_LABELS[p.category]}</span>
            <span class="rating" title="${p.reviews} تقييم">
              <svg width="13" height="13" viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
              ${p.rating.toFixed(1)}
            </span>
          </div>

          <h3 class="product-title" data-open-product="${p.id}">${p.name}</h3>
          <p class="product-desc">${p.shortDesc}</p>

          <div class="product-bottom">
            <div class="price-group">
              <span class="price-current">${formatPrice(p.priceIqd)}</span>
              ${p.oldPriceIqd ? `<span class="price-old">${formatPrice(p.oldPriceIqd)}</span>` : ''}
            </div>
            <button type="button" class="add-btn" data-quick-add="${p.id}">أضف للسلة</button>
          </div>
        </div>
      </article>`;
    })
    .join('');
}

function setActiveCategory(cat, shouldScroll = false) {
  activeCategory = cat;
  document.querySelectorAll('.filter-pill').forEach((btn) => {
    const active = btn.dataset.cat === cat;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', String(active));
  });
  document.querySelectorAll('[data-cat-nav]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.catNav === cat);
  });
  renderCatalog();
  if (shouldScroll) {
    document.getElementById('catalog').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

// Cart calculations
function getCartTotals() {
  const subtotalIqd = state.cart.reduce((sum, item) => {
    const p = getProductById(item.productId);
    return p ? sum + p.priceIqd * item.qty : sum;
  }, 0);
  const promo = state.promoCode ? PROMO_CODES[state.promoCode] : null;
  const discountIqd = promo ? Math.round((subtotalIqd * promo.percent) / 100) : 0;
  const afterDiscount = Math.max(0, subtotalIqd - discountIqd);
  const shippingIqd = subtotalIqd === 0 || afterDiscount >= FREE_SHIPPING_IQD ? 0 : SHIPPING_FEE_IQD;
  const totalIqd = afterDiscount + shippingIqd;
  const count = state.cart.reduce((sum, item) => sum + item.qty, 0);
  return { subtotalIqd, discountIqd, afterDiscount, shippingIqd, totalIqd, count, promo };
}

function addToCart(productId, variant = null, qty = 1) {
  const product = getProductById(productId);
  if (!product) return;
  const chosenVariant = variant || product.variants[0];
  const existing = state.cart.find(
    (item) => item.productId === productId && item.variant === chosenVariant
  );
  if (existing) {
    existing.qty += qty;
  } else {
    state.cart.push({ productId, variant: chosenVariant, qty });
  }
  saveState();
  updateBadgesAndDrawers();
  showToast(`تمت إضافة "${product.name}" إلى السلة`);
}

function updateCartQty(productId, variant, delta) {
  const idx = state.cart.findIndex(
    (item) => item.productId === productId && item.variant === variant
  );
  if (idx === -1) return;
  state.cart[idx].qty += delta;
  if (state.cart[idx].qty <= 0) {
    state.cart.splice(idx, 1);
  }
  saveState();
  updateBadgesAndDrawers();
}

function removeFromCart(productId, variant) {
  state.cart = state.cart.filter(
    (item) => !(item.productId === productId && item.variant === variant)
  );
  saveState();
  updateBadgesAndDrawers();
}

function toggleWishlist(productId) {
  const product = getProductById(productId);
  if (!product) return;
  const idx = state.wishlist.indexOf(productId);
  if (idx === -1) {
    state.wishlist.push(productId);
    showToast(`تم حفظ "${product.name}" في المفضلة`);
  } else {
    state.wishlist.splice(idx, 1);
    showToast(`أُزيل "${product.name}" من المفضلة`);
  }
  saveState();
  renderCatalog();
  updateBadgesAndDrawers();
}

function updateBadgesAndDrawers() {
  const { subtotalIqd, discountIqd, afterDiscount, shippingIqd, totalIqd, count, promo } = getCartTotals();

  document.getElementById('cartBadge').textContent = count;
  document.getElementById('cartDrawerCount').textContent = count;

  const wishCount = state.wishlist.length;
  const wishBadge = document.getElementById('wishlistBadge');
  wishBadge.textContent = wishCount;
  wishBadge.classList.toggle('hidden', wishCount === 0);
  document.getElementById('wishlistDrawerCount').textContent = wishCount;

  // Shipping progress bar
  const progText = document.getElementById('shippingProgressText');
  const progBar = document.getElementById('shippingProgressBar');
  const remaining = FREE_SHIPPING_IQD - afterDiscount;
  if (subtotalIqd === 0) {
    progText.textContent = `أضف منتجات بقيمة ${formatPrice(FREE_SHIPPING_IQD)} للحصول على توصيل مجاني.`;
    progBar.style.width = '0%';
  } else if (remaining > 0) {
    progText.textContent = `تبقّى ${formatPrice(remaining)} فقط للحصول على توصيل مجاني داخل العراق.`;
    progBar.style.width = `${Math.min(100, (afterDiscount / FREE_SHIPPING_IQD) * 100)}%`;
  } else {
    progText.textContent = 'تهانينا! حصلت على توصيل مجاني لهذا الطلب.';
    progBar.style.width = '100%';
  }

  // Cart items
  const cartContainer = document.getElementById('cartItemsContainer');
  const cartFooter = document.getElementById('cartFooter');
  if (state.cart.length === 0) {
    cartFooter.classList.add('hidden');
    cartContainer.innerHTML = `
      <div class="drawer-empty">
        <p style="font-weight:600;margin:0 0 0.4rem;">سلتك فارغة حالياً</p>
        <p style="font-size:0.86rem;margin:0;">اكتشف التشكيلة المختارة وأضف ما يناسبك.</p>
      </div>`;
  } else {
    cartFooter.classList.remove('hidden');
    cartContainer.innerHTML = state.cart
      .map((item) => {
        const p = getProductById(item.productId);
        if (!p) return '';
        const escVar = item.variant.replace(/"/g, '&quot;');
        return `
        <div class="cart-item">
          <img src="${p.image}" alt="${p.name}" />
          <div class="cart-item-info">
            <div class="cart-item-top">
              <div>
                <p class="cart-item-title">${p.name}</p>
                <span class="cart-item-variant">${item.variant}</span>
              </div>
              <button type="button" class="remove-btn" data-remove-id="${p.id}" data-remove-var="${escVar}">حذف</button>
            </div>
            <div class="cart-item-bottom">
              <div class="qty-control">
                <button type="button" data-qty-id="${p.id}" data-qty-var="${escVar}" data-qty-delta="-1" aria-label="إنقاص الكمية">−</button>
                <span>${item.qty}</span>
                <button type="button" data-qty-id="${p.id}" data-qty-var="${escVar}" data-qty-delta="1" aria-label="زيادة الكمية">+</button>
              </div>
              <span class="cart-item-price">${formatPrice(p.priceIqd * item.qty)}</span>
            </div>
          </div>
        </div>`;
      })
      .join('');

    document.getElementById('cartSubtotal').textContent = formatPrice(subtotalIqd);
    document.getElementById('cartShipping').textContent =
      shippingIqd === 0 ? 'مجاني' : formatPrice(shippingIqd);
    document.getElementById('cartTotal').textContent = formatPrice(totalIqd);

    const discountRow = document.getElementById('cartDiscountRow');
    if (promo && discountIqd > 0) {
      discountRow.classList.remove('hidden');
      document.getElementById('appliedPromoName').textContent = state.promoCode;
      document.getElementById('cartDiscount').textContent = `−${formatPrice(discountIqd)}`;
    } else {
      discountRow.classList.add('hidden');
    }
  }

  // Wishlist items
  const wishContainer = document.getElementById('wishlistItemsContainer');
  if (state.wishlist.length === 0) {
    wishContainer.innerHTML = `
      <div class="drawer-empty">
        <p style="font-weight:600;margin:0 0 0.4rem;">قائمة المفضلة فارغة</p>
        <p style="font-size:0.86rem;margin:0;">اضغط على أيقونة القلب لحفظ القطع التي أعجبتك.</p>
      </div>`;
  } else {
    wishContainer.innerHTML = state.wishlist
      .map((id) => {
        const p = getProductById(id);
        if (!p) return '';
        return `
        <div class="cart-item">
          <img src="${p.image}" alt="${p.name}" />
          <div class="cart-item-info">
            <div class="cart-item-top">
              <div>
                <p class="cart-item-title">${p.name}</p>
                <span class="cart-item-variant">${formatPrice(p.priceIqd)}</span>
              </div>
              <button type="button" class="remove-btn" data-wish-remove="${p.id}">إزالة</button>
            </div>
            <div class="cart-item-bottom">
              <button type="button" class="add-btn" data-wish-to-cart="${p.id}">نقل إلى السلة</button>
            </div>
          </div>
        </div>`;
      })
      .join('');
  }
}

// Overlays Manager
function closeAllOverlays() {
  document.getElementById('backdrop').classList.add('hidden');
  document.getElementById('cartDrawer').classList.add('hidden');
  document.getElementById('wishlistDrawer').classList.add('hidden');
  document.getElementById('productModal').classList.add('hidden');
  document.getElementById('checkoutModal').classList.add('hidden');
  document.body.style.overflow = '';
}

function openOverlay(id) {
  closeAllOverlays();
  document.getElementById('backdrop').classList.remove('hidden');
  document.getElementById(id).classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

// Product Quick View Modal
function openProductModal(productId) {
  const p = getProductById(productId);
  if (!p) return;
  currentModalProductId = p.id;
  currentModalVariant = p.variants[0];
  currentModalQty = 1;
  renderProductModal(p);
  openOverlay('productModal');
}

function renderProductModal(p) {
  const wished = state.wishlist.includes(p.id);
  const body = document.getElementById('productModalBody');
  body.innerHTML = `
    <div class="modal-media">
      <img src="${p.image}" alt="${p.name}" />
    </div>
    <div class="modal-details">
      <span class="modal-cat">${CATEGORY_LABELS[p.category]}</span>
      <h2 class="modal-title" id="modalProductTitle">${p.name}</h2>
      <div class="modal-price-row">
        <span class="modal-price">${formatPrice(p.priceIqd)}</span>
        ${p.oldPriceIqd ? `<span class="price-old">${formatPrice(p.oldPriceIqd)}</span>` : ''}
        <span class="rating" style="margin-inline-start:auto;">
          <svg width="14" height="14" viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
          ${p.rating.toFixed(1)} (${p.reviews} تقييم)
        </span>
      </div>

      <p class="modal-desc">${p.fullDesc}</p>

      <div class="variant-group">
        <span class="variant-label">الخيار: <span id="selectedVariantText" style="color:var(--text-muted);font-weight:500;">${currentModalVariant}</span></span>
        <div class="variant-options">
          ${p.variants
            .map(
              (v) =>
                `<button type="button" class="variant-btn ${v === currentModalVariant ? 'active' : ''}" data-variant="${v.replace(/"/g, '&quot;')}">${v}</button>`
            )
            .join('')}
        </div>
      </div>

      <ul class="specs-list">
        ${p.specs.map((s) => `<li>${s}</li>`).join('')}
      </ul>

      <div class="modal-actions">
        <div class="qty-control" style="height:44px;">
          <button type="button" id="modalQtyMinus" style="height:100%;width:36px;">−</button>
          <span id="modalQtyValue">${currentModalQty}</span>
          <button type="button" id="modalQtyPlus" style="height:100%;width:36px;">+</button>
        </div>
        <button type="button" class="btn btn-primary" id="modalAddBtn" style="flex:1;">أضف إلى السلة</button>
        <button type="button" class="btn btn-outline ${wished ? 'active' : ''}" id="modalWishBtn" style="padding-inline:0.9rem;" aria-label="حفظ في المفضلة">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="${wished ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="color:${wished ? 'var(--accent)' : 'currentColor'}">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
          </svg>
        </button>
      </div>
    </div>`;

  body.querySelectorAll('[data-variant]').forEach((btn) => {
    btn.addEventListener('click', () => {
      currentModalVariant = btn.dataset.variant;
      body.querySelectorAll('[data-variant]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById('selectedVariantText').textContent = currentModalVariant;
    });
  });

  document.getElementById('modalQtyMinus').addEventListener('click', () => {
    if (currentModalQty > 1) {
      currentModalQty -= 1;
      document.getElementById('modalQtyValue').textContent = currentModalQty;
    }
  });
  document.getElementById('modalQtyPlus').addEventListener('click', () => {
    currentModalQty += 1;
    document.getElementById('modalQtyValue').textContent = currentModalQty;
  });
  document.getElementById('modalAddBtn').addEventListener('click', () => {
    addToCart(p.id, currentModalVariant, currentModalQty);
    openOverlay('cartDrawer');
  });
  document.getElementById('modalWishBtn').addEventListener('click', () => {
    toggleWishlist(p.id);
    renderProductModal(p);
  });
}

// Checkout
function openCheckoutModal() {
  const { subtotalIqd, discountIqd, shippingIqd, totalIqd, count, promo } = getCartTotals();
  if (count === 0) return;
  document.getElementById('checkoutForm').classList.remove('hidden');
  document.getElementById('orderSuccessView').classList.add('hidden');
  document.getElementById('checkoutError').classList.add('hidden');

  document.getElementById('checkoutRecap').innerHTML = `
    <div class="summary-row"><span>عدد القطع</span><span>${count}</span></div>
    <div class="summary-row"><span>المجموع الفرعي</span><span>${formatPrice(subtotalIqd)}</span></div>
    ${promo ? `<div class="summary-row discount-row"><span>الخصم (${state.promoCode})</span><span dir="ltr">−${formatPrice(discountIqd)}</span></div>` : ''}
    <div class="summary-row"><span>رسوم التوصيل</span><span>${shippingIqd === 0 ? 'مجاني' : formatPrice(shippingIqd)}</span></div>
    <div class="summary-row total-row"><span>المبلغ المستحق</span><span>${formatPrice(totalIqd)}</span></div>
  `;
  openOverlay('checkoutModal');
}

// Wire Events
document.addEventListener('DOMContentLoaded', () => {
  applyTheme();
  applyCurrencyLabels();
  renderCatalog();
  updateBadgesAndDrawers();

  // Copy promo code
  document.getElementById('copyPromoBtn').addEventListener('click', () => {
    navigator.clipboard?.writeText('RAWA10').catch(() => {});
    showToast('تم نسخ كود الخصم: RAWA10');
  });

  // Currency toggle
  document.getElementById('currencyToggle').addEventListener('click', () => {
    state.currency = state.currency === 'IQD' ? 'USD' : 'IQD';
    saveState();
    applyCurrencyLabels();
    renderCatalog();
    updateBadgesAndDrawers();
    showToast(state.currency === 'IQD' ? 'العملة الحالية: الدينار العراقي (د.ع)' : 'العملة الحالية: الدولار الأمريكي ($)');
  });

  // Theme toggle
  document.getElementById('themeToggle').addEventListener('click', () => {
    state.theme = state.theme === 'light' ? 'dark' : 'light';
    saveState();
    applyTheme();
  });

  // Category buttons (nav, footer, filter bar)
  document.querySelectorAll('.filter-pill').forEach((btn) => {
    btn.addEventListener('click', () => setActiveCategory(btn.dataset.cat, false));
  });
  document.querySelectorAll('[data-cat-nav]').forEach((btn) => {
    btn.addEventListener('click', () => setActiveCategory(btn.dataset.catNav, true));
  });

  document.getElementById('heroFeaturedBtn').addEventListener('click', () => {
    sortMode = 'rating';
    document.getElementById('sortSelect').value = 'rating';
    setActiveCategory('all', true);
  });

  // Search & Sort
  document.getElementById('searchInput').addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderCatalog();
  });
  document.getElementById('sortSelect').addEventListener('change', (e) => {
    sortMode = e.target.value;
    renderCatalog();
  });
  document.getElementById('resetFiltersBtn').addEventListener('click', () => {
    searchQuery = '';
    sortMode = 'featured';
    document.getElementById('searchInput').value = '';
    document.getElementById('sortSelect').value = 'featured';
    setActiveCategory('all', false);
  });

  // Delegated product grid actions
  document.getElementById('productGrid').addEventListener('click', (e) => {
    const wishBtn = e.target.closest('[data-wish]');
    if (wishBtn) {
      e.stopPropagation();
      toggleWishlist(wishBtn.dataset.wish);
      return;
    }
    const quickAdd = e.target.closest('[data-quick-add]');
    if (quickAdd) {
      addToCart(quickAdd.dataset.quickAdd);
      return;
    }
    const openProd = e.target.closest('[data-open-product]');
    if (openProd) {
      openProductModal(openProd.dataset.openProduct);
    }
  });

  // Overlays triggers
  document.getElementById('cartOpenBtn').addEventListener('click', () => openOverlay('cartDrawer'));
  document.getElementById('cartCloseBtn').addEventListener('click', closeAllOverlays);
  document.getElementById('wishlistOpenBtn').addEventListener('click', () => openOverlay('wishlistDrawer'));
  document.getElementById('wishlistCloseBtn').addEventListener('click', closeAllOverlays);
  document.getElementById('productModalClose').addEventListener('click', closeAllOverlays);
  document.getElementById('checkoutCloseBtn').addEventListener('click', closeAllOverlays);
  document.getElementById('backdrop').addEventListener('click', closeAllOverlays);
  document.getElementById('openCheckoutBtn').addEventListener('click', openCheckoutModal);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllOverlays();
  });

  // Cart drawer delegation
  document.getElementById('cartItemsContainer').addEventListener('click', (e) => {
    const qtyBtn = e.target.closest('[data-qty-id]');
    if (qtyBtn) {
      updateCartQty(qtyBtn.dataset.qtyId, qtyBtn.dataset.qtyVar, Number(qtyBtn.dataset.qtyDelta));
      return;
    }
    const rmBtn = e.target.closest('[data-remove-id]');
    if (rmBtn) {
      removeFromCart(rmBtn.dataset.removeId, rmBtn.dataset.removeVar);
    }
  });

  // Wishlist drawer delegation
  document.getElementById('wishlistItemsContainer').addEventListener('click', (e) => {
    const rm = e.target.closest('[data-wish-remove]');
    if (rm) {
      toggleWishlist(rm.dataset.wishRemove);
      return;
    }
    const move = e.target.closest('[data-wish-to-cart]');
    if (move) {
      addToCart(move.dataset.wishToCart);
      openOverlay('cartDrawer');
    }
  });

  // Promo code form
  document.getElementById('promoForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const input = document.getElementById('promoInput');
    const feedback = document.getElementById('promoFeedback');
    const code = input.value.trim().toUpperCase();
    feedback.classList.remove('hidden', 'ok', 'err');
    if (PROMO_CODES[code]) {
      state.promoCode = code;
      saveState();
      updateBadgesAndDrawers();
      feedback.classList.add('ok');
      feedback.textContent = `تم تطبيق الكود ${code} (${PROMO_CODES[code].label})`;
    } else {
      feedback.classList.add('err');
      feedback.textContent = 'كود الخصم غير صالح. جرّب RAWA10 أو WELCOME15.';
    }
  });

  // Checkout submit
  document.getElementById('checkoutForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('custName').value.trim();
    const phone = document.getElementById('custPhone').value.trim();
    const city = document.getElementById('custCity').value;
    const address = document.getElementById('custAddress').value.trim();
    const payment = document.querySelector('input[name="paymentMethod"]:checked')?.value || 'الدفع عند الاستلام';
    const errEl = document.getElementById('checkoutError');

    if (!name || phone.length < 8 || !address) {
      errEl.textContent = 'يرجى تعبئة الاسم الكامل، رقم الهاتف الصحيح، والعنوان لإتمام الطلب.';
      errEl.classList.remove('hidden');
      return;
    }

    const { totalIqd, count } = getCartTotals();
    const orderNum = `RW-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const eta = city === 'بغداد' ? 'خلال 24 ساعة' : 'خلال 48–72 ساعة';

    document.getElementById('checkoutForm').classList.add('hidden');
    const success = document.getElementById('orderSuccessView');
    success.classList.remove('hidden');
    success.innerHTML = `
      <div class="success-icon">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
      </div>
      <h3>تم استلام طلبك بنجاح!</h3>
      <p style="margin:0;color:var(--text-muted);font-size:0.9rem;">شكراً لتسوقك من متجر رواء، ${name}.</p>
      <div class="order-meta-box">
        <div><strong>رقم الطلب:</strong> <span dir="ltr">${orderNum}</span></div>
        <div><strong>عدد المنتجات:</strong> ${count}</div>
        <div><strong>طريقة الدفع:</strong> ${payment}</div>
        <div><strong>عنوان التوصيل:</strong> ${city} — ${address}</div>
        <div><strong>الوقت المتوقع:</strong> ${eta}</div>
        <div><strong>الإجمالي:</strong> ${formatPrice(totalIqd)}</div>
      </div>
      <button type="button" class="btn btn-primary" id="finishOrderBtn">العودة إلى المتجر</button>
    `;

    state.cart = [];
    state.promoCode = null;
    saveState();
    updateBadgesAndDrawers();

    document.getElementById('finishOrderBtn').addEventListener('click', () => {
      closeAllOverlays();
      document.getElementById('checkoutForm').reset();
    });
  });

  // Newsletter submit
  document.getElementById('newsletterForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('newsletterEmail').value.trim();
    if (!email || !email.includes('@')) {
      showToast('يرجى إدخال بريد إلكتروني صحيح');
      return;
    }
    e.target.reset();
    showToast('تم اشتراكك في نشرة رواء بنجاح!');
  });
});
