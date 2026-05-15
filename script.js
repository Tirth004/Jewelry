/**
 * JELWO — COMPLETE FINAL SCRIPT v3.0
 * ─────────────────────────────────────────────────────────────────────
 *  • Cart drawer (matches reference: progress bar, items, "You might also like",
 *    Order instructions, Subtotal, VIEW CART + CHECKOUT buttons)
 *  • Wishlist (localStorage, icon sync, wishlist page render)
 *  • Quick View modal
 *  • Fake Checkout modal
 *  • Shop / Collection filters + sort
 *  • Countdown timers
 *  • Hero slider, carousels, sticky header, back-to-top
 * ─────────────────────────────────────────────────────────────────────
 */

/* ═══════════════════════════════════════════════════════════════════
   PRODUCT DATABASE  (single source of truth across all pages)
═══════════════════════════════════════════════════════════════════ */
const PRODUCTS = [
    { id: 1, name: "Simple Pearl earrings", price: 15, oldPrice: 20, color: "Gold", cat: "Earring", img1: "assets/images/imgi_20_jewelry-product-1.jpg", img2: "assets/images/imgi_81_jewelry-pro-1.jpg", badge: "25%", date: "2024-04-20", sizes: ["One Size"], tags: ["Gold", "Silver"] },
    { id: 2, name: "Glitter diamond ring", price: 10, oldPrice: null, color: "Gold", cat: "Rings", img1: "assets/images/imgi_185_jewelry-product-1.jpg", img2: "assets/images/imgi_186_jewelry-product-2.jpg", badge: null, date: "2024-01-01", sizes: ["28", "30", "32"], tags: ["Diamond", "Wedding"], from: true },
    { id: 3, name: "Gold nose pin", price: 12, oldPrice: null, color: "Gold", cat: "Earring", img1: "assets/images/imgi_170_jewelry-product-6.jpg", img2: "assets/images/imgi_171_jewelry-product-7.jpg", badge: "13%", date: "2024-05-01", sizes: ["Standard"], tags: ["Gold"] },
    { id: 4, name: "Drop gold earrings", price: 14, oldPrice: 44, color: "Gold", cat: "Earring", img1: "assets/images/imgi_188_jewelry-product-22.jpg", img2: "assets/images/imgi_187_jewelry-product-21.jpg", badge: "68%", date: "2024-02-10", sizes: ["One Size"], tags: ["Gold", "Luxury"], from: true },
    { id: 5, name: "Cluster diamond ring", price: 12, oldPrice: null, color: "Beige", cat: "Rings", img1: "assets/images/imgi_189_jewelry-product-16.jpg", img2: "assets/images/imgi_190_jewelry-product-17.jpg", badge: null, date: "2024-03-01", sizes: ["Standard"], tags: ["Silver", "Wedding"], from: true },
    { id: 6, name: "Diamond rings", price: 15, oldPrice: null, color: "Bronze", cat: "Rings", img1: "assets/images/imgi_186_jewelry-product-2.jpg", img2: "assets/images/imgi_185_jewelry-product-1.jpg", badge: "13%", date: "2024-01-05", sizes: ["28", "30"], tags: ["Diamond"] },
    { id: 7, name: "Gold rings", price: 22, oldPrice: null, color: "Gold", cat: "Rings", img1: "assets/images/imgi_187_jewelry-product-21.jpg", img2: "assets/images/imgi_188_jewelry-product-22.jpg", badge: "45%", date: "2024-02-01", sizes: ["M", "L"], tags: ["Gold", "Wedding"] },
    { id: 8, name: "Gold bangle", price: 35, oldPrice: null, color: "Gold", cat: "Bracelets", img1: "assets/images/imgi_170_jewelry-product-6.jpg", img2: "assets/images/imgi_171_jewelry-product-7.jpg", badge: "20%", date: "2024-06-01", sizes: ["One Size"], tags: ["Gold", "Luxury"] },
    { id: 9, name: "Cluster diamond bangle", price: 26, oldPrice: 30, color: "Gold", cat: "Rings", img1: "assets/images/imgi_188_jewelry-product-22.jpg", img2: "assets/images/imgi_187_jewelry-product-21.jpg", badge: null, date: "2024-02-10", sizes: ["One Size"], tags: ["Luxury"] },
    { id: 10, name: "Chic diamond ring", price: 22, oldPrice: 40, color: "Gold", cat: "Rings", img1: "assets/images/imgi_21_jewelry-product-2.jpg", img2: "assets/images/imgi_82_jewelry-pro-2.jpg", badge: null, date: "2024-01-01", sizes: ["28", "30", "32"], tags: ["Diamond", "Wedding"], from: true },
    { id: 11, name: "Blossom diamond bangle", price: 28, oldPrice: 35, color: "Bronze", cat: "Bracelets", img1: "assets/images/imgi_184_jewelry-product-27.jpg", img2: "assets/images/imgi_183_jewelry-product-26.jpg", badge: "20%", date: "2024-04-10", sizes: ["30"], tags: ["Diamond"] },
    { id: 12, name: "Framed gold pendant", price: 22, oldPrice: null, color: "Gold", cat: "Pendant", img1: "assets/images/imgi_189_jewelry-product-16.jpg", img2: "assets/images/imgi_190_jewelry-product-17.jpg", badge: null, date: "2024-07-01", sizes: ["Standard"], tags: ["Gold"] },
    { id: 13, name: "Sapphire Drop Earrings", price: 45, oldPrice: 60, img1: "assets/images/imgi_20_jewelry-product-1.jpg", img2: "assets/images/imgi_81_jewelry-pro-1.jpg", cat: "Earring", color: "Bronze", badge: "New", date: "2024-08-01", tags: ["Luxury"] },
    { id: 14, name: "Ruby Engagement Ring", price: 95, oldPrice: null, img1: "assets/images/imgi_185_jewelry-product-1.jpg", img2: "assets/images/imgi_186_jewelry-product-2.jpg", cat: "Rings", color: "Gold", badge: null, date: "2024-08-10", tags: ["Wedding"] },
    { id: 15, name: "Silver Charm Bracelet", price: 25, oldPrice: 30, img1: "assets/images/imgi_170_jewelry-product-6.jpg", img2: "assets/images/imgi_171_jewelry-product-7.jpg", cat: "Bracelets", color: "Silver", badge: "Sale", date: "2024-08-15", tags: ["Silver"] },
    { id: 16, name: "Emerald Pendant", price: 55, oldPrice: null, img1: "assets/images/imgi_189_jewelry-product-16.jpg", img2: "assets/images/imgi_190_jewelry-product-17.jpg", cat: "Pendant", color: "Gold", badge: null, date: "2024-08-20", tags: ["Gold"] },
    { id: 17, name: "Classic Pearl Necklace", price: 120, oldPrice: 150, img1: "assets/images/imgi_188_jewelry-product-22.jpg", img2: "assets/images/imgi_187_jewelry-product-21.jpg", cat: "Necklaces", color: "Beige", badge: "Premium", date: "2024-09-01", tags: ["Luxury"] },
    { id: 18, name: "Gold Stud Earrings", price: 18, oldPrice: null, img1: "assets/images/imgi_170_jewelry-product-6.jpg", img2: "assets/images/imgi_171_jewelry-product-7.jpg", cat: "Earring", color: "Gold", badge: null, date: "2024-09-05", tags: ["Gold"] }
];
window.PRODUCTS = PRODUCTS;

document.addEventListener('DOMContentLoaded', () => {

    // Global toggle function
    window.toggleCart = (open) => {
        const cartDrawer = document.getElementById('cartDrawer');
        const cartOverlay = document.getElementById('cartOverlay');
        if (!cartDrawer) return;
        cartDrawer.classList.toggle('active', open);
        if (cartOverlay) cartOverlay.classList.toggle('active', open);
        document.body.style.overflow = open ? 'hidden' : '';
    };

    /* ═══════════════════════════════════════════════════════════════════
       STATE
    ═══════════════════════════════════════════════════════════════════ */
    const safeParse = (key, rawDefault) => {
        try { let res = JSON.parse(localStorage.getItem(key) || rawDefault); if (!Array.isArray(res)) return []; return res; }
        catch (e) { return []; }
    };
    window.safeParse = safeParse;
    
    let cart = safeParse('jelwo_cart', '[]');
    let wishlist = safeParse('jelwo_wishlist', '[]');

    const FREE_SHIPPING_THRESHOLD = 90.00; // Rs.

    // priceNum: safely extracts number from "Rs. 14.00", "14", "From Rs. 22.00"
    // IMPORTANT: the old /[^\d.]/g regex kept the dot in "Rs." making
    // "Rs. 14.00" → ".14.00" → 0.14   (100x wrong!) — this version is correct.
    const priceNum = s => {
        const m = (s || '0').toString().match(/(\d[\d,]*\.?\d*)/);
        return m ? parseFloat(m[1].replace(/,/g, '')) : 0;
    };
    const fmtPrice = v => `Rs. ${parseFloat(v).toFixed(2)}`;
    const pad2 = n => String(n).padStart(2, '0');

    // ── Migrate any stale cart prices from old broken format ───────────
    // Re-normalize every stored price so old cached data doesn't cause wrong subtotals
    if (!Array.isArray(cart)) cart = [];
    if (!Array.isArray(wishlist)) wishlist = [];

    cart = cart.filter(Boolean).map(item => {
        const n = priceNum(item?.price);
        return { ...item, price: `Rs. ${n.toFixed(2)}`, qty: item?.qty || 1 };
    });
    // Only persist normalization if there are items; avoid wiping valid data
    if (cart.length > 0) localStorage.setItem('jelwo_cart', JSON.stringify(cart));

    /* ═══════════════════════════════════════════════════════════════════
       1.  HERO SLIDER
    ═══════════════════════════════════════════════════════════════════ */
    const slides = document.querySelectorAll('.slide');
    let curSlide = 0, autoPlay;
    if (slides.length) {
        const goTo = n => {
            slides.forEach(s => s.classList.remove('active'));
            curSlide = ((n % slides.length) + slides.length) % slides.length;
            slides[curSlide].classList.add('active');
        };
        const resetAuto = () => { clearInterval(autoPlay); autoPlay = setInterval(() => goTo(curSlide + 1), 5000); };
        document.querySelector('.next-arrow')?.addEventListener('click', () => { goTo(curSlide + 1); resetAuto(); });
        document.querySelector('.prev-arrow')?.addEventListener('click', () => { goTo(curSlide - 1); resetAuto(); });
        goTo(0); resetAuto();
    }

    /* ═══════════════════════════════════════════════════════════════════
       2.  CATEGORY CAROUSEL
    ═══════════════════════════════════════════════════════════════════ */
    const catCar = document.getElementById('category-carousel');
    if (catCar) {
        document.querySelector('.cat-prev')?.addEventListener('click', () => catCar.scrollBy({ left: -catCar.offsetWidth / 3, behavior: 'smooth' }));
        document.querySelector('.cat-next')?.addEventListener('click', () => catCar.scrollBy({ left: catCar.offsetWidth / 3, behavior: 'smooth' }));
    }

    /* ═══════════════════════════════════════════════════════════════════
       3.  SCROLL TO TOP
    ═══════════════════════════════════════════════════════════════════ */
    const topBtns = document.querySelectorAll('.scroll-to-top, .col-back-top, #colBackTop');
    window.addEventListener('scroll', () => {
        const show = window.scrollY > 300;
        topBtns.forEach(b => { b.style.opacity = show ? '1' : '0'; b.style.visibility = show ? 'visible' : 'hidden'; });
    });
    topBtns.forEach(b => b.addEventListener('click', e => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }));

    /* ═══════════════════════════════════════════════════════════════════
       4.  TESTIMONIALS SLIDER
    ═══════════════════════════════════════════════════════════════════ */
    const tTrack = document.getElementById('testimonialsTrack');
    if (tTrack) {
        let ti = 0;
        const upT = () => { const v = window.innerWidth <= 768 ? 1 : 2; if (ti > tTrack.children.length - v) ti = 0; tTrack.style.transform = `translateX(-${ti * (100 / v)}%)`; };
        setInterval(() => { ti++; upT(); }, 4000);
        window.addEventListener('resize', upT);
    }

    /* ═══════════════════════════════════════════════════════════════════
       5.  BLOG SLIDER
    ═══════════════════════════════════════════════════════════════════ */
    const bTrack = document.getElementById('blogTrack');
    if (bTrack) {
        let bi = 0;
        const upB = () => { let v = 3; if (window.innerWidth <= 992) v = 2; if (window.innerWidth <= 768) v = 1; if (bi > bTrack.children.length - v) bi = 0; bTrack.style.transform = `translateX(-${bi * (100 / v)}%)`; };
        setInterval(() => { bi++; upB(); }, 5000);
        window.addEventListener('resize', upB);
    }

    /* ═══════════════════════════════════════════════════════════════════
       6.  REELS SLIDER
    ═══════════════════════════════════════════════════════════════════ */
    const rTrack = document.getElementById('reelsTrack'), rPrev = document.getElementById('reelsPrev'), rNext = document.getElementById('reelsNext');
    if (rTrack && rPrev && rNext) {
        let ri = 0;
        const upR = () => { let v = 5; if (window.innerWidth <= 1200) v = 4; if (window.innerWidth <= 992) v = 3; if (window.innerWidth <= 768) v = 2; if (window.innerWidth <= 480) v = 1; ri = Math.max(0, Math.min(ri, rTrack.children.length - v)); rTrack.style.transform = `translateX(-${ri * (100 / v)}%)`; };
        rNext.addEventListener('click', () => { ri++; upR(); });
        rPrev.addEventListener('click', () => { ri--; upR(); });
        setInterval(() => { ri++; upR(); }, 6000);
        window.addEventListener('resize', upR);
    }

    /* ═══════════════════════════════════════════════════════════════════
       SEARCH LOGIC
    ═══════════════════════════════════════════════════════════════════ */
    const searchInputs = document.querySelectorAll('.search-input');
    const searchBtns = document.querySelectorAll('.search-btn');

    const handleSearch = (val) => {
        if (!val) return;
        window.location.href = `collection.html?q=${encodeURIComponent(val)}`;
    };

    searchBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const input = btn.parentElement.querySelector('.search-input');
            if (input) handleSearch(input.value);
        });
    });

    searchInputs.forEach(input => {
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') handleSearch(input.value);
        });
    });

    /* ═══════════════════════════════════════════════════════════════════
       7.  STICKY HEADER
    ═══════════════════════════════════════════════════════════════════ */
    const hdr = document.querySelector('.header');
    let lastY = 0;
    if (hdr) {
        window.addEventListener('scroll', () => {
            const y = window.scrollY;
            if (y > 400) {
                hdr.classList.add('sticky');
                hdr.classList.toggle('scroll-up', y < lastY);
            } else {
                hdr.classList.remove('sticky', 'scroll-up');
            }
            lastY = y;
        });
    }

    /* ═══════════════════════════════════════════════════════════════════
       8.  PRODUCT IMAGE PREV/NEXT ARROWS (static cards)
    ═══════════════════════════════════════════════════════════════════ */
    document.querySelectorAll('.product-card').forEach(card => {
        card.querySelector('.prev-img')?.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); card.classList.toggle('show-secondary'); });
        card.querySelector('.next-img')?.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); card.classList.toggle('show-secondary'); });

        // Wire wishlist heart button on static cards (index.html has .action-btn with heart icon)
        const wishBtn = card.querySelector('.action-btn i.far.fa-heart, .action-btn i.fas.fa-heart');
        const wishBtnEl = wishBtn?.closest('.action-btn');
        if (wishBtnEl && !wishBtnEl.classList.contains('add-wishlist')) {
            wishBtnEl.classList.add('add-wishlist');
            wishBtnEl.addEventListener('click', e => {
                e.preventDefault(); e.stopPropagation();
                const name = card.querySelector('.product-name')?.textContent?.trim();
                const priceEl = card.querySelector('.current-price');
                const price = priceEl?.textContent?.trim() || 'Rs. 0.00';
                const img = card.querySelector('.primary-img')?.src || card.querySelector('img')?.src || '';
                if (name) window.toggleWishlist({ name, price, img });
            });
        }

        // Wire "ADD TO CART" text links on static cards (index.html uses .add-cart-text)
        const atcLink = card.querySelector('.add-cart-text');
        if (atcLink) {
            atcLink.addEventListener('click', e => {
                e.preventDefault(); e.stopPropagation();
                const name = card.querySelector('.product-name')?.textContent?.trim();
                const priceEl = card.querySelector('.current-price');
                const price = priceEl?.textContent?.trim() || 'Rs. 0.00';
                const img = card.querySelector('.primary-img')?.src || card.querySelector('img')?.src || '';
                const size = card.querySelector('.size-dropdown')?.value || null;
                const qty = parseInt(card.querySelector('.qty-input')?.value) || 1;
                if (name) window.addToCart({ name, price, img, size, qty });
            });
        }
    });

    /* ═══════════════════════════════════════════════════════════════════
       9.  CART DRAWER  ── DOM REFS
    ═══════════════════════════════════════════════════════════════════ */
    const cartDrawer = document.getElementById('cartDrawer');
    const cartOverlay = document.getElementById('cartOverlay');
    const cartIcon = document.getElementById('cartIcon');
    const closeCartBtn = document.getElementById('closeCart');

    // Support both cart structures: shop.html (cartFull/cartEmpty) and others (#cartItemsList direct)
    const cartEmpty = document.getElementById('cartEmpty');
    const cartFull = document.getElementById('cartFull');
    const cartItemsList = document.getElementById('cartItemsList');
    const cartFooterEl = document.getElementById('cartDrawerFooter') || document.querySelector('.cart-drawer-footer,.cart-footer');
    const cartSubtotal = document.getElementById('cartSubtotal');
    const cartProgBar = document.getElementById('cartProgressBar');
    const shippingMsg = document.querySelector('.shipping-msg');

    /* ── TOGGLE ──────────────────────────────────────────────────────── */
    // window.toggleCart is now global and defined at the top
    window.toggleCart = window.toggleCart || ((open) => {
        if (!cartDrawer) return;
        cartDrawer.classList.toggle('active', open);
        if (cartOverlay) cartOverlay.classList.toggle('active', open);
        document.body.style.overflow = open ? 'hidden' : '';
    });
    // Use global window.toggleCart
    cartIcon?.addEventListener('click', e => { e.preventDefault(); window.toggleCart(true); });
    closeCartBtn?.addEventListener('click', () => window.toggleCart(false));
    cartOverlay?.addEventListener('click', () => window.toggleCart(false));
    document.querySelectorAll('.cart-toggle').forEach(el => {
        if (el.id !== 'cartIcon') el.addEventListener('click', e => { e.preventDefault(); window.toggleCart(true); });
    });

    /* ═══════════════════════════════════════════════════════════════════
       10.  RENDER CART DRAWER  — pixel-perfect match to reference
    ═══════════════════════════════════════════════════════════════════ */
    const renderCartDrawer = () => {
        // Re-query elements each time to ensure we have the correct ones (especially for collection.html)
        const listEl = document.getElementById('cartItemsList');
        const emptyEl = document.getElementById('cartEmpty');
        const fullEl = document.getElementById('cartFull');
        const footerEl = document.getElementById('cartDrawerFooter') || document.querySelector('.cart-drawer-footer,.cart-footer');
        const subtotalEl = document.getElementById('cartSubtotal');
        const progBar = document.getElementById('cartProgressBar');
        const shipMsg = document.querySelector('.shipping-msg');

        // Re-read from localStorage
        cart = window.safeParse('jelwo_cart', '[]');
        cart = cart.filter(Boolean);

        const isEmpty = cart.length === 0;

        // ── Toggle states ──────────────────────────────────────────
        if (emptyEl) emptyEl.style.display = isEmpty ? 'flex' : 'none';
        if (fullEl) fullEl.style.display = isEmpty ? 'none' : 'block';
        if (footerEl) footerEl.style.display = isEmpty ? 'none' : 'block';

        if (!listEl) return;

        // ── Subtotal Calculation ─────────────────────────────────────
        // priceNum() correctly handles "Rs. 14.00" → 14  (not 0.14)
        let subtotalValue = 0;
        cart.forEach(item => {
            subtotalValue += priceNum(item.price) * (item.qty || 1);
        });

        // ── Shipping Progress ────────────────────────────────────────
        const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotalValue);
        const progressPct = Math.min((subtotalValue / FREE_SHIPPING_THRESHOLD) * 100, 100);

        if (shipMsg) {
            if (subtotalValue >= FREE_SHIPPING_THRESHOLD) {
                shipMsg.innerHTML = '🎉 You qualify for <strong>FREE SHIPPING!</strong>';
            } else {
                shipMsg.innerHTML = `Spend <strong>Rs. ${remaining.toFixed(2)}</strong> more and get free shipping!`;
            }
        }
        if (progBar) progBar.style.width = progressPct.toFixed(1) + '%';

        // ── Handle Empty Case ────────────────────────────────────────
        if (isEmpty) {
            listEl.innerHTML = '';
            if (subtotalEl) subtotalEl.textContent = 'Rs. 0.00';
            return;
        }

        // ── Items HTML ──────────────────────────────────────────────
        listEl.innerHTML = cart.map((item, idx) => {
            const p = PRODUCTS.find(x => x.name === item.name);

            const oldP = p?.oldPrice || item.oldPrice;
            const oldPriceHTML = oldP ? `<span class="ci-old-price">Rs. ${parseFloat(oldP).toFixed(2)}</span>` : '';
            const sizeLabel = item.size ? `Size: ${item.size},` : '';
            const colorVal = item.color || p?.color || 'Yellow';
            const colorLabel = `Color: <strong>${colorVal}</strong>`;
            const imgSrc = item.img || p?.img1 || '';

            return `
        <div class="cart-item">
            <div class="ci-image">
                <img src="${imgSrc}" alt="${item.name}">
            </div>
            <div class="ci-info">
                <h4 class="ci-name">${item.name}</h4>
                <div class="ci-price-row">
                    <span class="ci-current">${item.price}</span>${oldPriceHTML}
                </div>
                ${sizeLabel ? `<div class="ci-size">${sizeLabel}</div>` : ''}
                <div class="ci-color">${colorLabel}</div>
                <div class="ci-bottom-row">
                    <div class="ci-qty-ctrl">
                        <button class="ci-q-btn" onclick="window.cartQty(${idx},-1)">−</button>
                        <span class="ci-q-num">${item.qty || 1}</span>
                        <button class="ci-q-btn" onclick="window.cartQty(${idx}, 1)">+</button>
                    </div>
                    <button class="ci-del" onclick="window.cartRemove(${idx})" title="Remove">
                        <i class="fas fa-trash-alt"></i>
                    </button>
                </div>
            </div>
        </div>`;
        }).join('');

        // ── Recommendations ──────────────────────────────────────────
        const cartedNames = cart.map(i => i.name);
        const suggestions = PRODUCTS.filter(p => !cartedNames.includes(p.name)).slice(0, 6);
        const suggTrack = document.getElementById('cartSuggestTrack');
        if (suggTrack) {
            suggTrack.innerHTML = suggestions.map(p => `
        <div class="cart-suggest-card" onclick="window.addSuggToCart(${p.id})">
            <div class="cs-img"><img src="${p.img1}" alt="${p.name}"></div>
            <div class="cs-info">
                <p class="cs-name">${p.name}</p>
                <p class="cs-price">Rs. ${p.price.toFixed(2)}</p>
            </div>
        </div>`).join('');
        }

        // ── Update Subtotal Display ──────────────────────────────────
        if (subtotalEl) {
            subtotalEl.textContent = `Rs. ${subtotalValue.toFixed(2)}`;
        }
    };

    window.cartQty = (idx, delta) => {
        // Always read freshest cart from localStorage (works across all pages)
        cart = window.safeParse('jelwo_cart', '[]');
        if (!cart[idx]) return;
        cart[idx].qty = Math.max(1, cart[idx].qty + delta);
        localStorage.setItem('jelwo_cart', JSON.stringify(cart));
        renderCartDrawer();
        updateBadges();
    };
    window.cartRemove = idx => {
        // Always read freshest cart from localStorage (works across all pages)
        cart = window.safeParse('jelwo_cart', '[]');
        cart.splice(idx, 1);
        localStorage.setItem('jelwo_cart', JSON.stringify(cart));
        renderCartDrawer();
        updateBadges();
    };
    window.addSuggToCart = id => {
        const p = PRODUCTS.find(x => x.id === id);
        if (p) addToCart({ name: p.name, price: `Rs. ${p.price.toFixed(2)}`, img: p.img1, size: p.sizes[0], qty: 1, color: p.color });
    };

    // "Order special instructions" accordion
    document.querySelector('.special-instructions')?.addEventListener('click', function () {
        this.classList.toggle('open');
        const area = document.getElementById('specialInstrArea');
        if (area) area.style.display = area.style.display === 'none' ? 'block' : 'none';
    });

    /* ═══════════════════════════════════════════════════════════════════
       11.  CORE CART & WISHLIST FUNCTIONS
    ═══════════════════════════════════════════════════════════════════ */

    // Internal save+sync: saves in-memory cart/wishlist, then renders
    // Deprecated saveAndSync - UI sync only
    const saveAndSync = () => {
        window.__jelwoSaveAndSync();
    };

    // External sync: called by collection.html which already saved to localStorage.
    // DO NOT overwrite localStorage here — just render from what's already there.
    window.__jelwoSaveAndSync = () => {
        // Re-read the freshly-saved data from localStorage into script.js scope
        cart = window.safeParse('jelwo_cart', '[]');
        wishlist = window.safeParse('jelwo_wishlist', '[]');
        renderCartDrawer();
        renderWishlistPage();
        if (window.renderCartPage) window.renderCartPage();
        syncWishlistIcons();
        updateBadges();
    };


    const updateBadges = () => {
        // Read from localStorage so count is always accurate (cross-page safe)
        const freshCart = window.safeParse('jelwo_cart', '[]');
        const freshWishlist = window.safeParse('jelwo_wishlist', '[]');
        const qty = freshCart.reduce((s, i) => s + (i.qty || 1), 0);
        document.querySelectorAll('#cartCount,[id="cartCount"]').forEach(el => el.textContent = `(${qty})`);
        document.querySelectorAll('#wishlistCount,[id="wishlistCount"]').forEach(el => el.textContent = `(${freshWishlist.length})`);
    };

    window.syncWishlistIcons = () => {
        // Re-read fresh wishlist so icons are always accurate
        const freshWishlist = window.safeParse('jelwo_wishlist', '[]');
        document.querySelectorAll('.add-wishlist, .col-wish-btn').forEach(btn => {
            const card = btn.closest('.product-card,.col-card');
            if (!card) return;
            const name = card.querySelector('.product-name,.col-name')?.textContent?.trim();
            if (!name) return;
            const active = freshWishlist.some(w => w.name === name);
            btn.classList.toggle('active', active);
            const ico = btn.querySelector('i');
            if (ico) ico.className = active ? 'fas fa-heart' : 'far fa-heart';
        });
    };

    window.addToCart = ({ name, price, img, size = null, qty = 1, color = null }) => {
        if (!name) return;
        cart = window.safeParse('jelwo_cart', '[]');
        // Normalize price: priceNum correctly extracts number from "Rs. 15.00" → 15
        const rawNum = priceNum(price);
        const priceStr = `Rs. ${rawNum.toFixed(2)}`;
        // Look up color from product database if not provided
        const p = PRODUCTS.find(x => x.name === name);
        const colorVal = color || p?.color || null;
        const ex = cart.find(i => i.name === name && i.size === size);
        if (ex) ex.qty += qty;
        else cart.push({ name, price: priceStr, img: img || p?.img1 || '', size, qty, color: colorVal });
        
        localStorage.setItem('jelwo_cart', JSON.stringify(cart));
        window.__jelwoSaveAndSync();
        window.toggleCart(true);
        // bounce animation
        if (cartIcon) { cartIcon.style.transform = 'scale(1.4)'; setTimeout(() => cartIcon.style.transform = '', 400); }
    };

    window.toggleWishlist = ({ name, price, img }) => {
        if (!name) return;
        wishlist = window.safeParse('jelwo_wishlist', '[]');
        const priceStr = price?.toString().startsWith('Rs.') ? price : fmtPrice(price || 0);
        const idx = wishlist.findIndex(w => w.name === name);
        if (idx > -1) wishlist.splice(idx, 1);
        else wishlist.push({ name, price: priceStr, img: img || '' });
        
        localStorage.setItem('jelwo_wishlist', JSON.stringify(wishlist));
        window.__jelwoSaveAndSync();
    };

    /* ═══════════════════════════════════════════════════════════════════
       12.  FAKE CHECKOUT
    ═══════════════════════════════════════════════════════════════════ */
    const checkoutModal = document.getElementById('checkoutModal');

    window.showCheckout = (e) => {
        if (e && e.preventDefault) e.preventDefault();
        const modal = document.getElementById('checkoutModal');
        const overlay = document.getElementById('checkoutOverlay');
        const fb = document.getElementById('_jelwoFakeCheckout');

        // Prevent double execution from duplicate event listeners
        if (modal?.classList.contains('active') || fb?.style.display === 'flex') return;

        const cartData = window.safeParse('jelwo_cart', '[]');
        if (cartData.length === 0) {
            alert('Your cart is empty! Please add items to checkout.');
            return;
        }

        window.toggleCart(false);
        
        if (modal) {
            modal.classList.add('active');
            if (overlay) overlay.classList.add('active');
        } else {
            // Inline fallback modal
            let fb = document.getElementById('_jelwoFakeCheckout');
            if (!fb) {
                fb = document.createElement('div');
                fb.id = '_jelwoFakeCheckout';
                fb.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,.75);z-index:99999;display:flex;align-items:center;justify-content:center;backdrop-filter:blur(5px);';
                fb.innerHTML = `
                <div style="background:#fff;border-radius:12px;padding:60px 40px;max-width:450px;width:90%;text-align:center;position:relative;box-shadow:0 20px 60px rgba(0,0,0,0.4);">

                    <div style="font-size:70px;margin-bottom:25px;color:#a67c52;"><i class="fas fa-check-circle"></i></div>
                    <h2 style="font-family:'Marcellus',serif;font-size:30px;color:#1a1a1a;margin-bottom:15px;">Order Received!</h2>
                    <p style="color:#666;font-size:16px;margin-bottom:35px;line-height:1.6;">Thank you for shopping with JELWO.<br>Your order is being processed.</p>
                    <button onclick="document.getElementById('_jelwoFakeCheckout').remove()" style="background:#1a1a1a;color:#fff;border:none;padding:16px 40px;font-size:14px;font-weight:700;letter-spacing:1.2px;cursor:pointer;border-radius:35px;font-family:inherit;text-transform:uppercase;">CONTINUE SHOPPING</button>
                </div>`;
                fb.addEventListener('click', e => { if (e.target === fb) fb.remove(); });
                document.body.appendChild(fb);
            } else {
                fb.style.display = 'flex';
            }
        }

        // Clear cart
        cart = [];
        localStorage.setItem('jelwo_cart', '[]');
        
        // Sync everything
        if (window.__jelwoSaveAndSync) window.__jelwoSaveAndSync();
        else {
            renderCartDrawer();
            updateBadges();
            if (typeof renderCartPage === 'function') renderCartPage();
        }
    };

    window.closeCheckoutModal = () => {
        const modal = document.getElementById('checkoutModal');
        const overlay = document.getElementById('checkoutOverlay');
        modal?.classList.remove('active');
        overlay?.classList.remove('active');
        document.body.style.overflow = '';
        document.getElementById('_jelwoFakeCheckout')?.remove();
    };

    // Wire the new order-continue button and overlay click-to-close (works across all pages)
    document.getElementById('orderContinueBtn')?.addEventListener('click', window.closeCheckoutModal);
    document.getElementById('checkoutOverlay')?.addEventListener('click', window.closeCheckoutModal);

    const renderCartPage = () => {
        const container = document.getElementById('cartPageList');
        const subtotalEl = document.getElementById('pageSubtotal');
        if (!container) return; // not on cart.html

        let cartData = window.safeParse('jelwo_cart', '[]');
        cartData = cartData.filter(Boolean);

        const fullEl = document.getElementById('cartPageFull');
        const emptyEl = document.getElementById('cartPageEmpty');

        if (!cartData.length) {
            if (fullEl) fullEl.style.display = 'none';
            if (emptyEl) emptyEl.style.display = 'block';
            if (subtotalEl) subtotalEl.textContent = 'Rs. 0.00';
            return;
        }

        if (fullEl) fullEl.style.display = 'grid';
        if (emptyEl) emptyEl.style.display = 'none';

        container.innerHTML = '';
        let total = 0;
        cartData.forEach((item, idx) => {
            const p = priceNum(item.price);
            const qty = item.qty || 1;
            total += p * qty;
            const dbProd = PRODUCTS.find(x => x.name === item.name);
            const imgSrc = dbProd?.img1 || item.img || '';

            container.innerHTML += `
                <div class="cart-page-item">
                    <div class="cart-page-prod">
                        <img src="${imgSrc}" alt="${item.name}">
                        <div class="cart-page-info">
                            <h3>${item.name}</h3>
                            <p>${item.price}</p>
                            <div class="meta">${item.size ? 'Size: ' + item.size : (item.color ? 'Color: ' + item.color : '')}</div>
                        </div>
                    </div>
                    <div class="cart-page-qty">
                        <div class="cart-qty">
                            <button onclick="window.updatePageQty(${idx}, -1)">-</button>
                            <input type="text" value="${qty}" readonly>
                            <button onclick="window.updatePageQty(${idx}, 1)">+</button>
                            <button class="remove-item" style="margin-left:15px;" onclick="window.removePageItem(${idx})"><i class="far fa-trash-can"></i></button>
                        </div>
                    </div>
                    <div style="text-align:right; font-weight:600; color:#a67c52;">Rs. ${(p * qty).toFixed(2)}</div>
                </div>`;
        });

        if (subtotalEl) subtotalEl.textContent = `Rs. ${total.toFixed(2)}`;

        // Update cart page shipping progress bar
        const cartPgBar = document.getElementById('cartPageProgressBar');
        const cartPgMsg = document.getElementById('cartPageMsg');
        const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - total);
        const pct = Math.min((total / FREE_SHIPPING_THRESHOLD) * 100, 100);
        if (cartPgBar) cartPgBar.style.width = pct.toFixed(1) + '%';
        if (cartPgMsg) {
            cartPgMsg.innerHTML = total >= FREE_SHIPPING_THRESHOLD
                ? '🎉 You qualify for <strong>FREE SHIPPING!</strong>'
                : `SPEND <strong>RS. ${remaining.toFixed(2)}</strong> MORE AND GET FREE SHIPPING!`;
        }
    };

    // Wire checkout buttons immediately (DOM is already ready inside outer DOMContentLoaded)
    document.querySelectorAll('#drawerCheckoutBtn, #pageCheckoutBtn, .checkout-btn, .btn-checkout, .cart-page-checkout').forEach(btn => {
        // Remove any inline onclick to avoid double-firing, then attach listener
        btn.removeAttribute('onclick');
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            window.showCheckout();
        });
    });

    // Wire up renderCartPage globally (actual initial sync is deferred below after all functions are defined)
    window.renderCartPage = renderCartPage;
    window.updatePageQty = (idx, delta) => {
        let list = window.safeParse('jelwo_cart', '[]');
        list[idx].qty = Math.max(1, list[idx].qty + delta);
        localStorage.setItem('jelwo_cart', JSON.stringify(list));
        renderCartPage();
        renderCartDrawer();
        updateBadges();
    };
    window.removePageItem = (idx) => {
        let list = window.safeParse('jelwo_cart', '[]');
        list.splice(idx, 1);
        localStorage.setItem('jelwo_cart', JSON.stringify(list));
        renderCartPage();
        renderCartDrawer();
        updateBadges();
    };
    checkoutModal?.querySelector('.checkout-close, .continue-btn')?.addEventListener('click', window.closeCheckoutModal);

    window.updateBadges = updateBadges;
    window.__jelwoSaveAndSync = () => {
        cart = window.safeParse('jelwo_cart', '[]');
        wishlist = window.safeParse('jelwo_wishlist', '[]');
        renderCartDrawer();
        renderWishlistPage();
        renderCartPage();
        syncWishlistIcons();
        updateBadges();
    };

    /* ═══════════════════════════════════════════════════════════════════
       13.  QUICK VIEW MODAL
    ═══════════════════════════════════════════════════════════════════ */
    const qvModal = document.getElementById('qvModal');
    const qvOverlay = document.getElementById('qvOverlay');

    window.openQV = props => {
        if (!qvModal) return;
        document.getElementById('qvMainImg').src = props.img || '';
        document.getElementById('qvName').textContent = props.name || '';
        document.getElementById('qvPrice').textContent = props.price || '';
        const qi = document.getElementById('qvQtyInput'); if (qi) qi.value = 1;
        qvModal.classList.add('active');
        if (qvOverlay) qvOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    };
    const closeQV = () => {
        qvModal?.classList.remove('active');
        qvOverlay?.classList.remove('active');
        document.body.style.overflow = '';
    };
    document.getElementById('qvClose')?.addEventListener('click', closeQV);
    qvOverlay?.addEventListener('click', closeQV);
    document.getElementById('qvQtyMinus')?.addEventListener('click', () => { const i = document.getElementById('qvQtyInput'); if (i && +i.value > 1) i.value = +i.value - 1; });
    document.getElementById('qvQtyPlus')?.addEventListener('click', () => { const i = document.getElementById('qvQtyInput'); if (i) i.value = +i.value + 1; });
    document.getElementById('qvAddToCart')?.addEventListener('click', () => {
        addToCart({
            name: document.getElementById('qvName')?.textContent,
            price: document.getElementById('qvPrice')?.textContent,
            img: document.getElementById('qvMainImg')?.src,
            size: document.getElementById('qvSize')?.value || null,
            qty: parseInt(document.getElementById('qvQtyInput')?.value) || 1
        });
        closeQV();
    });

    /* ═══════════════════════════════════════════════════════════════════
       14.  WISHLIST PAGE RENDER
    ═══════════════════════════════════════════════════════════════════ */
    const renderWishlistPage = () => {
        const wg = document.getElementById('wishlistGrid');
        if (!wg) return;
        if (!wishlist.length) {
            wg.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:100px 20px;color:#aaa;">
            <i class="far fa-heart" style="font-size:60px;margin-bottom:16px;display:block;"></i>
            <p style="font-size:20px;margin-bottom:20px;">Your wishlist is empty.</p>
            <a href="collection.html" style="display:inline-block;padding:13px 32px;background:#1a1a1a;color:#fff;text-decoration:none;font-size:13px;font-weight:700;letter-spacing:1px;border-radius:30px;">SHOP NOW</a>
        </div>`;
            return;
        }
        wg.innerHTML = wishlist.map((item, idx) => `
        <div class="product-card">
            <div class="product-image-wrap">
                <img src="${item.img}" alt="${item.name}" class="primary-img">
                <div class="center-actions">
                    <button class="action-btn add-wishlist active" onclick="window.removeFromWishlist(${idx})" title="Remove"><i class="fas fa-heart"></i></button>
                    <button class="action-btn quick-view" onclick="window.wishQV(${idx})" title="Quick View"><i class="far fa-eye"></i></button>
                </div>
            </div>
            <div class="product-bottom-wrap">
                <div class="product-info">
                    <div class="product-cat">JEWELRY</div>
                    <h3 class="product-name">${item.name}</h3>
                    <div class="product-price"><span class="current-price">${item.price}</span></div>
                </div>
                <div class="product-hover-action">
                    <div class="action-row">
                        <select class="size-dropdown"><option>28</option><option>30</option><option>32</option></select>
                        <div class="qty-selector">
                            <button class="qty-btn" onclick="this.nextElementSibling.value=Math.max(1,+this.nextElementSibling.value-1)">−</button>
                            <input type="text" value="1" class="qty-input" readonly>
                            <button class="qty-btn" onclick="this.previousElementSibling.value=+this.previousElementSibling.value+1">+</button>
                        </div>
                    </div>
                    <a href="#" class="add-cart-text" onclick="window.addFromWishlist(${idx});return false;">ADD TO CART</a>
                </div>
            </div>
        </div>`).join('');
    };

    window.removeFromWishlist = idx => {
        wishlist = window.safeParse('jelwo_wishlist', '[]');
        wishlist.splice(idx, 1);
        localStorage.setItem('jelwo_wishlist', JSON.stringify(wishlist));
        window.__jelwoSaveAndSync();
    };
    window.wishQV = idx => {
        const item = wishlist[idx]; if (item) openQV({ name: item.name, price: item.price, img: item.img });
    };
    window.addFromWishlist = idx => {
        const item = wishlist[idx]; if (!item) return;
        const cards = document.querySelectorAll('#wishlistGrid .product-card');
        const card = cards[idx];
        const qty = parseInt(card?.querySelector('.qty-input')?.value) || 1;
        const size = card?.querySelector('.size-dropdown')?.value || null;
        addToCart({ name: item.name, price: item.price, img: item.img, size, qty });
    };

    /* ═══════════════════════════════════════════════════════════════════
       15.  GLOBAL DELEGATED CLICK HANDLER (works for static + dynamic cards)
    ═══════════════════════════════════════════════════════════════════ */
    document.addEventListener('click', e => {

        // ── Quick View ───────────────────────────────────────────────
        const qvBtn = e.target.closest('.quick-view, .col-qv-btn');
        if (qvBtn) {
            e.preventDefault();
            const card = qvBtn.closest('.product-card,.col-card');
            if (!card) return;
            openQV({
                name: card.querySelector('.product-name,.col-name')?.textContent?.trim(),
                price: (card.querySelector('.current-price,.col-price')?.textContent || card.querySelector('.product-price')?.textContent)?.trim(),
                img: card.querySelector('.primary-img,img')?.src
            });
            return;
        }

        // ── Add to Cart ──────────────────────────────────────────────
        const atc = e.target.closest('.add-cart-text,.add-to-cart,.reel-atc-btn,.col-atc-btn,.col-atc-link,.add-to-cart-btn-proper,.qv-atc-btn');
        if (atc && atc.id !== 'qvAddToCart') {
            e.preventDefault();
            const card = atc.closest('.product-card,.reel-card,.special-product-card,.col-card');
            if (!card) return;
            const name = card.querySelector('.product-name,.col-name,h3,h5')?.textContent?.trim();
            const price = (card.querySelector('.current-price,.col-price')?.textContent || card.querySelector('.product-price,.price')?.textContent || '').trim();
            const qty = parseInt(card.querySelector('.qty-input,input[type="text"]')?.value) || 1;
            const size = card.querySelector('.size-dropdown,.col-size-sel')?.value || null;
            // Always use img1 from PRODUCTS db — never grab DOM img which could be the hover/secondary image
            const pData = PRODUCTS.find(p => p.name === name);
            const img = pData?.img1 || card.querySelector('.primary-img')?.src || card.querySelector('img')?.src;
            addToCart({ name, price, img, size, qty });
            return;
        }

        // ── Wishlist Toggle ──────────────────────────────────────────
        const wBtn = e.target.closest('.add-wishlist,.action-btn-wish,.col-wish-btn');
        if (wBtn && !wBtn.onclick) {
            e.preventDefault();
            const card = wBtn.closest('.product-card,.col-card');
            if (!card) return;
            const name = card.querySelector('.product-name,.col-name,h3')?.textContent?.trim();
            const price = (card.querySelector('.current-price,.col-price')?.textContent || card.querySelector('.product-price')?.textContent || '').trim();
            // Always use img1 from PRODUCTS db for wishlist too
            const pData = PRODUCTS.find(p => p.name === name);
            const img = pData?.img1 || card.querySelector('.primary-img')?.src || card.querySelector('img')?.src;
            toggleWishlist({ name, price, img });
            return;
        }

        // ── Qty buttons in static cards ──────────────────────────────
        const qb = e.target.closest('.qty-btn');
        if (qb) {
            e.preventDefault();
            const wrap = qb.closest('.qty-selector');
            const inp = wrap?.querySelector('.qty-input,input');
            if (inp) {
                const delta = qb.textContent.includes('-') || qb.textContent.includes('−') ? -1 : 1;
                inp.value = Math.max(1, parseInt(inp.value || 1) + delta);
            }
        }
    });

    /* ═══════════════════════════════════════════════════════════════════
       16.  COUNTDOWN TIMERS  (site-wide)
    ═══════════════════════════════════════════════════════════════════ */
    const TARGET_DATE = (() => {
        const d = new Date();
        d.setDate(d.getDate() + 1599); d.setHours(d.getHours() + 9); d.setMinutes(d.getMinutes() + 46);
        return d;
    })();

    const tickCountdowns = () => {
        const diff = TARGET_DATE - new Date();
        if (diff <= 0) return;
        const D = Math.floor(diff / 86400000), H = Math.floor(diff % 86400000 / 3600000), M = Math.floor(diff % 3600000 / 60000), S = Math.floor(diff % 60000 / 1000);
        document.querySelectorAll('.countdown-timer,.col-countdown').forEach(el => {
            const blocks = el.querySelectorAll('.time-block,.col-time-block');
            if (blocks[0]) blocks[0].querySelector('.num,.n') && (blocks[0].querySelector('.num,.n').textContent = pad2(D));
            if (blocks[1]) blocks[1].querySelector('.num,.n') && (blocks[1].querySelector('.num,.n').textContent = pad2(H));
            if (blocks[2]) blocks[2].querySelector('.num,.n') && (blocks[2].querySelector('.num,.n').textContent = pad2(M));
            if (blocks[3]) blocks[3].querySelector('.num,.n') && (blocks[3].querySelector('.num,.n').textContent = pad2(S));
        });
        // also col-specific selectors
        document.querySelectorAll('.day,.cd-day').forEach(el => el.textContent = pad2(D));
        document.querySelectorAll('.hour,.cd-hr').forEach(el => el.textContent = pad2(H));
        document.querySelectorAll('.min,.cd-min').forEach(el => el.textContent = pad2(M));
        document.querySelectorAll('.sec,.cd-sec').forEach(el => el.textContent = pad2(S));
    };
    setInterval(tickCountdowns, 1000);
    tickCountdowns();

    /* ── 17. SHOP / COLLECTION FILTER + SORT ENGINE ────────────────── */
    const shopGrid = document.getElementById('shopGrid');
    const countEl = document.getElementById('productCountInfo') || document.getElementById('colProductCount');
    const sortEl = document.getElementById('shopSort') || document.getElementById('colSort');

    // Sidebar & Filters shared by Shop & Collection
    const priceInputs = document.querySelectorAll('.price-input, .price-range-inputs input, .price-input-row input, #colPriceMin, #colPriceMax');
    
    const globalApplyFilters = () => {
        // If we are on collection page, use its native applyFilters
        if (typeof window.applyFilters === 'function') {
            window.applyFilters();
            return;
        }
        // Otherwise use the local shop logic if grid exists
        if (shopGrid) applyShopFilters();
    };

    if (shopGrid) {
        /* ── Card builder ─────────────────────────────────────────── */
        const buildCard = p => {
            const el = document.createElement('div');
            el.className = 'product-card';
            el.dataset.id = p.id;
            el.innerHTML = `
            <div class="product-image-wrap">
                ${p.badge ? `<span class="discount-badge">${p.badge}</span>` : ''}
                <img src="${p.img1}" alt="${p.name}" class="primary-img">
                <img src="${p.img2}" alt="${p.name}" class="secondary-img">
                <div class="countdown-timer">
                    <div class="time-block"><span class="num cd-day">00</span><span class="lbl">DAY</span></div>
                    <div class="time-block"><span class="num cd-hr">00</span><span class="lbl">HRS</span></div>
                    <div class="time-block"><span class="num cd-min">00</span><span class="lbl">MIN</span></div>
                    <div class="time-block"><span class="num cd-sec">00</span><span class="lbl">SEC</span></div>
                </div>
                <div class="center-actions">
                    <button class="action-btn add-wishlist" title="Wishlist"><i class="far fa-heart"></i></button>
                    <button class="action-btn quick-view"   title="Quick View"><i class="far fa-eye"></i></button>
                </div>
            </div>
            <div class="product-bottom-wrap">
                <div class="product-info">
                    <div class="product-rating">
                        <i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i>
                        <i class="fas fa-star"></i><i class="fas fa-star-half-alt"></i>
                    </div>
                    <div class="product-cat">${p.cat || 'JEWELRY'}</div>
                    <h3 class="product-name">${p.name}</h3>
                    <div class="product-price">
                        ${p.from ? '<span class="from-text">From </span>' : ''}Rs. ${p.price.toFixed(2)}
                        ${p.oldPrice ? `<span class="old-price"> Rs. ${p.oldPrice.toFixed(2)}</span>` : ''}
                    </div>
                </div>
                <div class="product-hover-action">
                    <div class="action-row">
                        <select class="size-dropdown">${p.sizes ? p.sizes.map(s => `<option>${s}</option>`).join('') : '<option>Standard</option>'}</select>
                        <div class="qty-selector">
                            <button class="qty-btn" onclick="const i = this.parentNode.querySelector('input'); i.value = Math.max(1, parseInt(i.value)-1)">−</button>
                            <input type="text" value="1" class="qty-input" readonly>
                            <button class="qty-btn" onclick="const i = this.parentNode.querySelector('input'); i.value = parseInt(i.value)+1">+</button>
                        </div>
                    </div>
                    <button class="add-to-cart-btn-proper" onclick="window.addToCart({name:'${p.name.replace(/'/g, "\\'")}', price:${p.price}, img:'${p.img1}', qty: parseInt(this.parentNode.querySelector('.qty-input').value), size: this.parentNode.querySelector('.size-dropdown').value})">ADD TO CART</button>
                </div>
            </div>`;
            return el;
        };

        /* ── Render ───────────────────────────────────────────────── */
        const renderShop = list => {
            shopGrid.innerHTML = '';
            if (countEl) countEl.textContent = `${list.length} products`;
            if (!list.length) {
                shopGrid.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:60px;color:#aaa;font-size:16px;">No products match your filters.</div>';
                return;
            }
            list.forEach(p => shopGrid.appendChild(buildCard(p)));
            syncWishlistIcons();
            tickCountdowns();
        };

        /* ── Get active filters ───────────────────────────────────── */
        const applyShopFilters = () => {
            let list = [...PRODUCTS];
            // categories
            const cats = [...document.querySelectorAll('.sidebar-list li.active, #colCatList li.active')].map(li => li.dataset.cat).filter(Boolean);
            if (cats.length) list = list.filter(p => cats.includes(p.cat));
            // color
            const col = document.querySelector('.color-item.active, .col-color-item.active')?.dataset.color;
            if (col) list = list.filter(p => p.color === col);
            // tags
            const tags = [...document.querySelectorAll('.tag-item.active')].map(t => t.textContent.trim());
            if (tags.length) list = list.filter(p => tags.some(t => (p.tags || []).includes(t)));
            // price
            const selMin = document.querySelector('.price-input.min,.price-input-row .min,#colPriceMin');
            const selMax = document.querySelector('.price-input.max,.price-input-row .max,#colPriceMax');
            const minP = parseFloat(selMin?.value) || 0;
            const maxP = parseFloat(selMax?.value) || 99999;
            list = list.filter(p => p.price >= minP && p.price <= maxP);
            // sort
            const s = sortEl?.value || 'featured';
            if (s === 'price-asc') list.sort((a, b) => a.price - b.price);
            if (s === 'price-desc') list.sort((a, b) => b.price - a.price);
            if (s === 'latest') list.sort((a, b) => new Date(b.date) - new Date(a.date));
            renderShop(list);
        };

        applyShopFilters();
    }

    /* ── Common Sidebar/Slider Wiring ───────────────────────────── */
    document.querySelectorAll('.sidebar-list li, #colCatList li').forEach(li => {
        li.style.cursor = 'pointer';
        li.addEventListener('click', () => {
            if (!li.closest('#colCatList')) {
                li.classList.toggle('active');
                li.querySelector('.custom-checkbox')?.classList.toggle('active');
            }
            globalApplyFilters();
        });
    });
    document.querySelectorAll('.color-item, .col-color-item').forEach(item => {
        item.style.cursor = 'pointer';
        item.addEventListener('click', () => {
            if (!item.closest('#colColorList')) {
                const was = item.classList.contains('active');
                document.querySelectorAll('.color-item').forEach(i => i.classList.remove('active'));
                if (!was) item.classList.add('active');
            }
            globalApplyFilters();
        });
    });
    document.querySelectorAll('.tag-item').forEach(t => t.addEventListener('click', () => { t.classList.toggle('active'); globalApplyFilters(); }));
    sortEl?.addEventListener('change', globalApplyFilters);
    priceInputs.forEach(inp => inp.addEventListener('input', globalApplyFilters));

    // Common Slider Handle Logic
    const setupHandle = (handleEl, isMin) => {
        if (!handleEl) return;
        const track = handleEl.closest('.col-range-track, #colPriceTrack, .price-range-track');
        if (!track) return;
        const drag = ev => {
            ev.preventDefault();
            const rect = track.getBoundingClientRect();
            const cx = (ev.touches ? ev.touches[0].clientX : ev.clientX);
            const pct = Math.max(0, Math.min(1, (cx - rect.left) / rect.width));
            const val = Math.round(pct * 150);
            const inMin = document.querySelector('.min, #colPriceMin'), inMax = document.querySelector('.max, #colPriceMax');
            const fill = document.querySelector('.col-range-fill, .price-range-fill');
            if (isMin && inMin && inMax) {
                const newMin = Math.min(val, (parseFloat(inMax.value) || 150) - 1);
                inMin.value = newMin; 
                if (handleEl) handleEl.style.left = `${(newMin / 150) * 100}%`;
            } else if (!isMin && inMax && inMin) {
                const newMax = Math.max(val, (parseFloat(inMin.value) || 0) + 1);
                inMax.value = newMax; 
                if (handleEl) handleEl.style.left = `${(newMax / 150) * 100}%`;
            }
            if (fill && inMin && inMax) {
                const l = (parseInt(inMin.value) / 150) * 100, r = (parseInt(inMax.value) / 150) * 100;
                fill.style.left = `${l}%`; fill.style.width = `${r - l}%`;
            }
            globalApplyFilters();
        };
        const up = () => { document.removeEventListener('mousemove', drag); document.removeEventListener('mouseup', up); document.removeEventListener('touchmove', drag); document.removeEventListener('touchend', up); };
        handleEl.addEventListener('mousedown', ev => { ev.preventDefault(); document.addEventListener('mousemove', drag); document.addEventListener('mouseup', up); });
        handleEl.addEventListener('touchstart', ev => { document.addEventListener('touchmove', drag, { passive: false }); document.addEventListener('touchend', up); });
    };
    setupHandle(document.getElementById('colHandleMin'), true);
    setupHandle(document.getElementById('colHandleMax'), false);
    setupHandle(document.querySelector('.price-handle.min'), true);
    setupHandle(document.querySelector('.price-handle.max'), false);
    
    // Initial pre-filter
    const hash = window.location.hash.replace('#', '');
    if (hash && ['Rings', 'Earring', 'Pendant', 'Necklaces', 'Bracelets'].includes(hash)) {
        document.querySelectorAll('#colCatList li, .sidebar-list li').forEach(li => { if (li.dataset.cat === hash) li.classList.add('active'); });
        globalApplyFilters();
    }

    /* ═══════════════════════════════════════════════════════════════════
       18.  MOBILE MENU TOGGLE
    ═══════════════════════════════════════════════════════════════════ */
    document.querySelector('.mobile-menu-toggle')?.addEventListener('click', () => {
        document.getElementById('mobileNavDrawer')?.classList.add('open');
        document.getElementById('mobileNavOverlay')?.classList.add('open');
    });

    // Active Link Highlighting
    const activePath = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-list .nav-item a').forEach(a => {
        const href = a.getAttribute('href');
        if (href && (href === activePath || (activePath === '' && href === 'index.html'))) {
            a.parentElement.classList.add('active');
        }
    });

    // Mobile sidebar toggle (collection.html)
    document.getElementById('colSidebarToggle')?.addEventListener('click', () => {
        document.getElementById('colSidebarBody')?.classList.toggle('open');
    });

    /* ═══════════════════════════════════════════════════════════════════
       20.  "YOU MIGHT ALSO LIKE" SCROLL HELPER
    ═══════════════════════════════════════════════════════════════════ */
    let _suggIdx = 0;
    window.scrollCartSugg = dir => {
        const track = document.getElementById('cartSuggestTrack');
        if (!track) return;
        const cards = track.querySelectorAll('.cart-suggest-card');
        if (!cards.length) return;
        const max = Math.max(0, cards.length - 2);
        _suggIdx = Math.max(0, Math.min(_suggIdx + dir, max));
        const cardW = cards[0].offsetWidth + 12;
        track.style.transform = `translateX(-${_suggIdx * cardW}px)`;
    };

    /* ═══════════════════════════════════════════════════════════════════
       21.  INITIAL LOAD SYNC  (must be LAST — all const functions now defined)
       The original block was placed at line ~619 BEFORE renderWishlistPage,
       syncWishlistIcons, and renderCartPage were declared as const, causing a
       Temporal Dead Zone (TDZ) ReferenceError that crashed the entire handler.
    ═══════════════════════════════════════════════════════════════════ */
    cart = window.safeParse('jelwo_cart', '[]');
    wishlist = window.safeParse('jelwo_wishlist', '[]');
    renderCartDrawer();
    renderWishlistPage();
    renderCartPage();
    syncWishlistIcons();
    updateBadges();

}); // end DOMContentLoaded
// NOTE: updateBadges is also exposed as window.updateBadges above for external access.

