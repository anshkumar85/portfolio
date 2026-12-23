/**
 * REDMAGIC PRODUCT DETAIL PAGES INTERACTION ENGINE
 * Handles thumbnail gallery, quantity counter, sticky subnav scrollspy,
 * FAQ accordion toggles, and unified cart integrations.
 */

document.addEventListener('DOMContentLoaded', function () {
    // --------------------------------------------------------------------------
    // 1. THUMBNAIL GALLERY SWITCHER
    // --------------------------------------------------------------------------
    const stageImg = document.getElementById('mainStageImg');
    const thumbBtns = document.querySelectorAll('.rm-thumb-btn');

    if (stageImg && thumbBtns.length > 0) {
        thumbBtns.forEach(btn => {
            btn.addEventListener('click', function () {
                thumbBtns.forEach(b => b.classList.remove('active'));
                this.classList.add('active');

                const newSrc = this.getAttribute('data-full-img');
                if (newSrc && stageImg.src !== newSrc) {
                    stageImg.style.opacity = '0.3';
                    stageImg.style.transform = 'scale(0.97)';
                    setTimeout(() => {
                        stageImg.src = newSrc;
                        stageImg.style.opacity = '1';
                        stageImg.style.transform = 'scale(1)';
                    }, 150);
                }
            });
        });
    }

    // --------------------------------------------------------------------------
    // 2. QUANTITY SELECTOR
    // --------------------------------------------------------------------------
    const qtyDisplay = document.getElementById('productQty');
    const btnMinus = document.getElementById('qtyMinus');
    const btnPlus = document.getElementById('qtyPlus');

    if (qtyDisplay && btnMinus && btnPlus) {
        let currentQty = 1;

        btnMinus.addEventListener('click', function () {
            if (currentQty > 1) {
                currentQty--;
                qtyDisplay.textContent = currentQty;
            }
        });

        btnPlus.addEventListener('click', function () {
            if (currentQty < 10) {
                currentQty++;
                qtyDisplay.textContent = currentQty;
            }
        });
    }

    // --------------------------------------------------------------------------
    // 3. OPTION PILLS SELECTOR (e.g. Editions / Plugs)
    // --------------------------------------------------------------------------
    const optionPills = document.querySelectorAll('.rm-choice-pill');
    optionPills.forEach(pill => {
        pill.addEventListener('click', function () {
            const parent = this.closest('.rm-pill-selector-wrap');
            if (parent) {
                parent.querySelectorAll('.rm-choice-pill').forEach(p => p.classList.remove('active'));
                this.classList.add('active');
            }
        });
    });

    // --------------------------------------------------------------------------
    // 4. FAQ ACCORDION EXPANSION
    // --------------------------------------------------------------------------
    const faqItems = document.querySelectorAll('.rm-faq-item');
    faqItems.forEach(item => {
        const header = item.querySelector('.rm-faq-header');
        if (header) {
            header.addEventListener('click', function () {
                const isActive = item.classList.contains('active');
                // Optional: close other open items
                faqItems.forEach(other => {
                    if (other !== item) other.classList.remove('active');
                });
                item.classList.toggle('active', !isActive);
            });
        }
    });

    // --------------------------------------------------------------------------
    // 5. STICKY SUBNAV SCROLLSPY
    // --------------------------------------------------------------------------
    const subnavLinks = document.querySelectorAll('.rm-subnav-link');
    const trackedSections = [];

    subnavLinks.forEach(link => {
        const targetId = link.getAttribute('href');
        if (targetId && targetId.startsWith('#')) {
            const el = document.querySelector(targetId);
            if (el) trackedSections.push({ id: targetId, el: el, link: link });
        }
    });

    if (trackedSections.length > 0) {
        window.addEventListener('scroll', function () {
            const scrollPos = window.scrollY + 180;
            let current = trackedSections[0];

            trackedSections.forEach(sec => {
                const top = sec.el.offsetTop;
                if (scrollPos >= top) {
                    current = sec;
                }
            });

            subnavLinks.forEach(l => l.classList.remove('active'));
            if (current && current.link) {
                current.link.classList.add('active');
            }
        });
    }

    // --------------------------------------------------------------------------
    // 0. STICKY HEADER SCROLL STATE (Matches Phone Page)
    // --------------------------------------------------------------------------
    const mainHeader = document.getElementById('mainHeader');
    if (mainHeader) {
        window.addEventListener('scroll', function () {
            if (window.scrollY > 30) {
                mainHeader.classList.add('scrolled');
            } else {
                mainHeader.classList.remove('scrolled');
            }
        });
    }

    // --------------------------------------------------------------------------
    // 6. CART NOTIFICATION FEEDBACK & NAVBAR BADGE SYNC
    // --------------------------------------------------------------------------
    const addCartBtn = document.getElementById('btnAddToCart');
    const buyNowBtn = document.getElementById('btnBuyNow');
    const subnavBuyBtn = document.getElementById('btnSubnavBuy');

    function notifyAdded(title, price) {
        const qty = parseInt(document.getElementById('productQty')?.textContent || '1', 10) || 1;
        const badge = document.getElementById('navCartBadge');
        if (badge) {
            const current = parseInt(badge.textContent || '0', 10) || 0;
            badge.textContent = current + qty;
        }

        const cartCountHeader = document.getElementById('cartCountHeader');
        if (cartCountHeader && badge) {
            const totalQty = parseInt(badge.textContent || '1', 10) || 1;
            cartCountHeader.textContent = `${totalQty} ${totalQty === 1 ? 'ITEM' : 'ITEMS'}`;
        }

        const thumb = document.getElementById('cartItemThumb');
        const cartTitle = document.getElementById('cartItemTitle');
        const cartPrice = document.getElementById('cartItemPrice');
        const subtotal = document.getElementById('cartSubtotalDetail');
        const total = document.getElementById('cartTotalDetail');
        const cartList = document.getElementById('cartItemsList');
        const stageImg = document.getElementById('mainStageImg');

        if (cartList) cartList.classList.remove('d-none');
        const emptyMsg = document.getElementById('cartEmptyState');
        if (emptyMsg) emptyMsg.classList.add('d-none');
        if (thumb && stageImg) thumb.src = stageImg.src;
        if (cartTitle) cartTitle.textContent = title;
        if (cartPrice) cartPrice.textContent = `${price} × ${qty}`;
        if (subtotal) subtotal.textContent = price;
        if (total) total.textContent = price;

        const toastEl = document.getElementById('cartToast');
        if (toastEl && window.bootstrap) {
            const toastTitle = document.getElementById('toastTitle');
            const toastDesc = document.getElementById('toastDesc');
            if (toastTitle) toastTitle.textContent = 'Added to Cart';
            if (toastDesc) toastDesc.textContent = `${title} (${price}) added to your gaming cart.`;
            const toast = new bootstrap.Toast(toastEl);
            toast.show();
        } else {
            alert(`${title} has been added to your cart!`);
        }
    }

    if (addCartBtn) {
        addCartBtn.addEventListener('click', function () {
            const title = document.querySelector('.rm-product-main-title')?.textContent.trim() || 'Accessory';
            const price = document.querySelector('.rm-product-price')?.textContent.trim() || '';
            notifyAdded(title, price);
        });
    }

    if (buyNowBtn) {
        buyNowBtn.addEventListener('click', function () {
            const title = document.querySelector('.rm-product-main-title')?.textContent.trim() || 'Accessory';
            const price = document.querySelector('.rm-product-price')?.textContent.trim() || '';
            notifyAdded(title, price);
        });
    }

    if (subnavBuyBtn) {
        subnavBuyBtn.addEventListener('click', function () {
            const title = document.querySelector('.rm-product-main-title')?.textContent.trim() || 'Accessory';
            const price = document.querySelector('.rm-product-price')?.textContent.trim() || '';
            notifyAdded(title, price);
        });
    }
});
