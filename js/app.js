/**
 * =============================================================================
 * KULTUR SOCIAL CORNER - MAIN APPLICATION SCRIPT
 * =============================================================================
 * Berisi semua logika interaktif, rendering dinamis menu dari menu.js,
 * integrasi WhatsApp order, mobile navigation, dan utility functions.
 */

'use strict';

// -----------------------------------------------------------------------------
// 1. FORMATTER UTILITIES
// -----------------------------------------------------------------------------

/**
 * Format angka ke format mata uang Rupiah (contoh: 22000 -> Rp 22.000)
 * @param {number} amount 
 * @returns {string}
 */
function formatRupiah(amount) {
    if (typeof amount !== 'number') {
        amount = parseInt(amount, 10) || 0;
    }
    return 'Rp ' + amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

/**
 * Reusable WhatsApp Order Function
 * Membuka WhatsApp dengan pesan terisi nama produk & harga.
 * 
 * @param {string} productName - Nama produk yang dipesan
 * @param {number|string} [price] - (Opsional) Harga produk
 */
function orderViaWhatsApp(productName, price) {
    if (!productName) {
        openGeneralWhatsApp();
        return;
    }

    const priceText = price ? ` (${formatRupiah(price)})` : '';
    const message = `Halo ${CONFIG.businessName}, saya mau order:\n${productName}${priceText}`;
    const encodedMessage = encodeURIComponent(message);
    const waUrl = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodedMessage}`;

    // Buka di tab baru
    window.open(waUrl, '_blank', 'noopener,noreferrer');
}

/**
 * Membuka WhatsApp dengan pesan umum / default
 */
function openGeneralWhatsApp() {
    const message = CONFIG.whatsappDefaultMessage || `Halo ${CONFIG.businessName}, saya mau order.`;
    const encodedMessage = encodeURIComponent(message);
    const waUrl = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodedMessage}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
}

// -----------------------------------------------------------------------------
// 2. DYNAMIC CONFIGURATION HYDRATION
// -----------------------------------------------------------------------------

function hydrateBusinessConfig() {
    // Business Name
    document.querySelectorAll('[data-config="businessName"]').forEach(el => {
        el.textContent = CONFIG.businessName;
    });

    // Tagline
    document.querySelectorAll('[data-config="tagline"]').forEach(el => {
        el.textContent = CONFIG.tagline;
    });

    // Opening Days & Hours
    document.querySelectorAll('[data-config="openingDays"]').forEach(el => {
        el.textContent = CONFIG.openingDays;
    });
    document.querySelectorAll('[data-config="openingHours"]').forEach(el => {
        el.textContent = CONFIG.openingHours;
    });

    // Address & City
    document.querySelectorAll('[data-config="address"]').forEach(el => {
        el.textContent = CONFIG.address;
    });
    document.querySelectorAll('[data-config="fullAddress"]').forEach(el => {
        el.textContent = `${CONFIG.address}, ${CONFIG.city}`;
    });

    // Instagram links & handles
    document.querySelectorAll('[data-config="instagram"]').forEach(el => {
        if (el.tagName === 'A') {
            el.href = CONFIG.instagram;
        }
    });
    document.querySelectorAll('[data-config="instagramHandle"]').forEach(el => {
        el.textContent = CONFIG.instagramHandle;
    });

    // Google Maps links
    document.querySelectorAll('[data-config="googleMaps"]').forEach(el => {
        if (el.tagName === 'A') {
            el.href = CONFIG.googleMaps;
        }
    });

    // WhatsApp links (General)
    document.querySelectorAll('[data-config="whatsappLink"]').forEach(el => {
        if (el.tagName === 'A') {
            const encoded = encodeURIComponent(CONFIG.whatsappDefaultMessage);
            el.href = `https://wa.me/${CONFIG.whatsappNumber}?text=${encoded}`;
            el.target = "_blank";
            el.rel = "noopener noreferrer";
        }
    });

    // Event Information
    if (CONFIG.event) {
        document.querySelectorAll('[data-config="eventDate"]').forEach(el => {
            el.textContent = CONFIG.event.date;
        });
        document.querySelectorAll('[data-config="eventTitle"]').forEach(el => {
            el.textContent = CONFIG.event.title;
        });
        document.querySelectorAll('[data-config="eventCollab"]').forEach(el => {
            el.textContent = CONFIG.event.collaborator;
        });
        document.querySelectorAll('[data-config="eventAddress"]').forEach(el => {
            el.textContent = CONFIG.event.address;
        });
        document.querySelectorAll('[data-config="eventMaps"]').forEach(el => {
            if (el.tagName === 'A') {
                el.href = CONFIG.event.mapsUrl || CONFIG.googleMaps;
            }
        });
    }
}

// -----------------------------------------------------------------------------
// 3. MENU RENDERING ENGINE
// -----------------------------------------------------------------------------

/**
 * Template generator untuk single product card
 * @param {object} item 
 * @param {boolean} isFeatured 
 * @returns {string} HTML string
 */
function createProductCardHTML(item, isFeatured = false) {
    const formattedPrice = formatRupiah(item.price);
    const badgeMarkup = item.bestseller 
        ? `<span class="badge badge-bestseller">BEST SELLER</span>`
        : (item.badge ? `<span class="badge badge-subtle">${item.badge}</span>` : '');

    return `
    <article class="product-card ${isFeatured ? 'product-card-featured' : ''}" data-category="${item.category}" data-id="${item.id}">
        <div class="product-image-wrap">
            <img src="${item.image}" alt="${item.name}" loading="lazy" class="product-image" onerror="this.src='assets/images/branding/favicon.svg'">
            <div class="product-badges">
                ${badgeMarkup}
            </div>
        </div>
        <div class="product-content">
            <div class="product-meta">
                <span class="product-category-tag">${item.category.toUpperCase()}</span>
                <span class="product-price">${formattedPrice}</span>
            </div>
            <h3 class="product-title">${item.name}</h3>
            <p class="product-description">${item.description}</p>
            <button type="button" class="btn btn-order" onclick="orderViaWhatsApp('${item.name.replace(/'/g, "\\'")}', ${item.price})" aria-label="Order ${item.name} via WhatsApp">
                <svg class="icon-wa" viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                    <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.771-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.312.045-.634.07-1.782-.406-1.467-.608-2.42-2.102-2.493-2.2-.072-.099-.6-1.802-.6-1.536 0-.734.382-1.096.518-1.246.136-.149.297-.186.396-.186.099 0 .198.001.284.005.09.004.21-.034.33.253.123.297.42 1.025.457 1.1.037.074.062.161.012.26-.05.099-.075.161-.149.248-.074.086-.157.193-.223.26-.074.074-.151.155-.065.303.087.148.386.637.828 1.031.57.508 1.05.665 1.199.739.148.074.235.062.322-.037.086-.099.37-.433.47-.582.099-.148.198-.124.334-.074.136.05.865.408 1.014.482.148.075.247.112.284.174.037.062.037.359-.107.764zM12 2C6.477 2 2 6.477 2 12c0 1.891.528 3.66 1.448 5.174L2 22l4.961-1.301C8.423 21.574 10.155 22 12 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18.2c-1.636 0-3.177-.47-4.485-1.284l-.322-.2-2.956.775.789-2.883-.213-.339A8.158 8.158 0 0 1 3.8 12c0-4.521 3.679-8.2 8.2-8.2 4.521 0 8.2 3.679 8.2 8.2 0 4.521-3.679 8.2-8.2 8.2z"/>
                </svg>
                <span>ORDER VIA WHATSAPP</span>
            </button>
        </div>
    </article>
    `;
}

/**
 * Render section BEST SELLER (otomatis filter item dengan bestseller: true)
 */
function renderBestSellers() {
    const container = document.getElementById('bestseller-grid');
    if (!container) return;

    if (!Array.isArray(menuItems) || menuItems.length === 0) {
        container.innerHTML = `<p class="empty-state">Menu sedang diperbarui.</p>`;
        return;
    }

    const bestSellers = menuItems.filter(item => Boolean(item.bestseller));
    
    if (bestSellers.length === 0) {
        container.innerHTML = `<p class="empty-state">Belum ada best seller yang dipilih.</p>`;
        return;
    }

    container.innerHTML = bestSellers.map(item => createProductCardHTML(item, true)).join('');
}

/**
 * Render kategori menu utama
 * Mendukung filter tab ("all", "coffee", "non-coffee", "snack")
 */
function renderFullMenu(filterCategory = 'all') {
    const container = document.getElementById('menu-grid');
    if (!container) return;

    if (!Array.isArray(menuItems) || menuItems.length === 0) {
        container.innerHTML = `<p class="empty-state">Menu sedang diperbarui.</p>`;
        return;
    }

    const filteredItems = (filterCategory === 'all')
        ? menuItems
        : menuItems.filter(item => item.category.toLowerCase() === filterCategory.toLowerCase());

    if (filteredItems.length === 0) {
        container.innerHTML = `
            <div class="empty-state-wrap">
                <p class="empty-state">Tidak ada menu untuk kategori ini.</p>
            </div>
        `;
        return;
    }

    container.innerHTML = filteredItems.map(item => createProductCardHTML(item, false)).join('');

    // Trigger animation for newly inserted cards
    const cards = container.querySelectorAll('.product-card');
    cards.forEach((card, idx) => {
        card.style.animationDelay = `${idx * 0.03}s`;
        card.classList.add('card-fade-in');
    });
}

/**
 * Setup tombol Category Filter Tabs
 */
function setupCategoryTabs() {
    const tabButtons = document.querySelectorAll('.category-tab');
    if (!tabButtons.length) return;

    tabButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const category = btn.getAttribute('data-category');
            
            tabButtons.forEach(b => {
                b.classList.remove('active');
                b.setAttribute('aria-selected', 'false');
            });
            btn.classList.add('active');
            btn.setAttribute('aria-selected', 'true');

            renderFullMenu(category);
        });
    });
}

// -----------------------------------------------------------------------------
// 4. NAVBAR & SCROLL INTERACTIONS
// -----------------------------------------------------------------------------

function setupNavbarScroll() {
    const navbar = document.querySelector('.site-header');
    if (!navbar) return;

    const handleScroll = () => {
        if (window.scrollY > 30) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
}

function setupMobileMenu() {
    const toggleBtn = document.querySelector('.mobile-menu-toggle');
    const mobileDrawer = document.querySelector('.mobile-nav-drawer');
    const navLinks = document.querySelectorAll('.mobile-nav-links a');
    const backdrop = document.querySelector('.mobile-nav-backdrop');

    if (!toggleBtn || !mobileDrawer) return;

    const openMenu = () => {
        toggleBtn.classList.add('is-active');
        toggleBtn.setAttribute('aria-expanded', 'true');
        mobileDrawer.classList.add('is-open');
        if (backdrop) backdrop.classList.add('is-active');
        document.body.style.overflow = 'hidden';
    };

    const closeMenu = () => {
        toggleBtn.classList.remove('is-active');
        toggleBtn.setAttribute('aria-expanded', 'false');
        mobileDrawer.classList.remove('is-open');
        if (backdrop) backdrop.classList.remove('is-active');
        document.body.style.overflow = '';
    };

    toggleBtn.addEventListener('click', () => {
        const isOpen = mobileDrawer.classList.contains('is-open');
        if (isOpen) {
            closeMenu();
        } else {
            openMenu();
        }
    });

    if (backdrop) {
        backdrop.addEventListener('click', closeMenu);
    }

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            closeMenu();
        });
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && mobileDrawer.classList.contains('is-open')) {
            closeMenu();
        }
    });
}

// -----------------------------------------------------------------------------
// 5. COPY ADDRESS HELPER & TOAST
// -----------------------------------------------------------------------------

function setupCopyAddress() {
    const copyBtns = document.querySelectorAll('.btn-copy-address');
    copyBtns.forEach(btn => {
        btn.addEventListener('click', async () => {
            const address = `${CONFIG.address}, ${CONFIG.city}`;
            try {
                if (navigator.clipboard && navigator.clipboard.writeText) {
                    await navigator.clipboard.writeText(address);
                } else {
                    const temp = document.createElement('input');
                    temp.value = address;
                    document.body.appendChild(temp);
                    temp.select();
                    document.execCommand('copy');
                    document.body.removeChild(temp);
                }
                showToast('Alamat berhasil disalin!');
            } catch (err) {
                console.warn('Copy address fallback:', err);
                showToast(address);
            }
        });
    });
}

/**
 * Toast Notification Utility
 */
function showToast(message) {
    let toast = document.querySelector('.kultur-toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.className = 'kultur-toast';
        document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('show');

    clearTimeout(toast.hideTimeout);
    toast.hideTimeout = setTimeout(() => {
        toast.classList.remove('show');
    }, 2800);
}

// -----------------------------------------------------------------------------
// 6. INITIALIZATION
// -----------------------------------------------------------------------------

document.addEventListener('DOMContentLoaded', () => {
    // 1. Hydrate centralized business config
    hydrateBusinessConfig();

    // 2. Render Menu Sections
    renderBestSellers();
    renderFullMenu('all');
    setupCategoryTabs();

    // 3. Interactions & UI setup
    setupNavbarScroll();
    setupMobileMenu();
    setupCopyAddress();

    // Expose global methods
    window.orderViaWhatsApp = orderViaWhatsApp;
    window.openGeneralWhatsApp = openGeneralWhatsApp;
});