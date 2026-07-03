// ========================================
// عالم المرح - متجر ألعاب الأطفال
// ========================================

// بيانات المنتجات
const products = [
    {
        id: 1,
        name: "لعبة تركيب مكعبات تعليمية",
        category: "educational",
        price: 189,
        oldPrice: 249,
        rating: 4.8,
        reviews: 124,
        image: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=400&h=400&fit=crop",
        badge: "sale",
        ageRange: "3-6 سنوات",
        featured: true
    },
    {
        id: 2,
        name: "دراجة ثلاثية للأطفال",
        category: "outdoor",
        price: 599,
        oldPrice: null,
        rating: 4.9,
        reviews: 89,
        image: "https://images.unsplash.com/photo-1532330393533-443990a51d10?w=400&h=400&fit=crop",
        badge: "hot",
        ageRange: "2-4 سنوات",
        featured: true
    },
    {
        id: 3,
        name: "لعبة بازل خشبية 120 قطعة",
        category: "puzzles",
        price: 79,
        oldPrice: 99,
        rating: 4.7,
        reviews: 156,
        image: "https://images.unsplash.com/photo-1585366119957-e9730b6d0f60?w=400&h=400&fit=crop",
        badge: "new",
        ageRange: "4-8 سنوات",
        featured: true
    },
    {
        id: 4,
        name: "طقم رسم وإبداع كامل",
        category: "creative",
        price: 129,
        oldPrice: null,
        rating: 4.6,
        reviews: 78,
        image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400&h=400&fit=crop",
        badge: "new",
        ageRange: "5-10 سنوات",
        featured: true
    },
    {
        id: 5,
        name: "دمية باربي فاخرة",
        category: "dolls",
        price: 259,
        oldPrice: 329,
        rating: 4.8,
        reviews: 203,
        image: "https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=400&h=400&fit=crop",
        badge: "sale",
        ageRange: "4+ سنوات",
        featured: true
    },
    {
        id: 6,
        name: "لعبة إلكترونية تعليمية",
        category: "electronic",
        price: 349,
        oldPrice: null,
        rating: 4.5,
        reviews: 67,
        image: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=400&h=400&fit=crop",
        badge: null,
        ageRange: "5-8 سنوات",
        featured: true
    },
    {
        id: 7,
        name: "كرة قدم مع مرمى",
        category: "outdoor",
        price: 179,
        oldPrice: 219,
        rating: 4.7,
        reviews: 112,
        image: "https://images.unsplash.com/photo-1434626881859-194d67b2b86f?w=400&h=400&fit=crop",
        badge: "sale",
        ageRange: "4-10 سنوات",
        featured: true
    },
    {
        id: 8,
        name: "طقم مختبر صغير للعلماء",
        category: "educational",
        price: 199,
        oldPrice: null,
        rating: 4.9,
        reviews: 145,
        image: "https://images.unsplash.com/photo-1564429238983-cecb7d6c4c6c?w=400&h=400&fit=crop",
        badge: "hot",
        ageRange: "6-12 سنة",
        featured: true
    }
];

// منتجات جديدة
const newProducts = [
    {
        id: 9,
        name: "روبوت تعليمي ذكي",
        category: "electronic",
        price: 459,
        oldPrice: null,
        rating: 4.8,
        reviews: 45,
        image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=400&h=400&fit=crop",
        badge: "new",
        ageRange: "8+ سنوات"
    },
    {
        id: 10,
        name: "منزل دمى خشبي فاخر",
        category: "dolls",
        price: 389,
        oldPrice: 449,
        rating: 4.9,
        reviews: 67,
        image: "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=400&h=400&fit=crop",
        badge: "new",
        ageRange: "4-10 سنوات"
    },
    {
        id: 11,
        name: "لعبة حيوانات مزرعة",
        category: "educational",
        price: 99,
        oldPrice: null,
        rating: 4.6,
        reviews: 89,
        image: "https://images.unsplash.com/photo-1559718062-361155fad000?w=400&h=400&fit=crop",
        badge: "new",
        ageRange: "1-3 سنوات"
    },
    {
        id: 12,
        name: "زحليقة خارجية كبيرة",
        category: "outdoor",
        price: 699,
        oldPrice: 899,
        rating: 4.8,
        reviews: 34,
        image: "https://images.unsplash.com/photo-1566454544259-f4b94c3d758c?w=400&h=400&fit=crop",
        badge: "sale",
        ageRange: "3-8 سنوات"
    }
];

// سلة التسوق
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// ========================================
// DOM Elements
// ========================================
const cartBtn = document.getElementById('cartBtn');
const cartSidebar = document.getElementById('cartSidebar');
const cartClose = document.getElementById('cartClose');
const cartOverlay = document.getElementById('cartOverlay');
const cartItems = document.getElementById('cartItems');
const cartCount = document.getElementById('cartCount');
const cartFooter = document.getElementById('cartFooter');
const subtotalValue = document.getElementById('subtotalValue');
const clearCartBtn = document.getElementById('clearCart');
const toast = document.getElementById('toast');
const toastMessage = document.getElementById('toastMessage');
const searchBtn = document.getElementById('searchBtn');
const searchModal = document.getElementById('searchModal');
const searchClose = document.getElementById('searchClose');
const searchInput = document.getElementById('searchInput');
const searchResults = document.getElementById('searchResults');
const menuBtn = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mobileMenu');
const filterBtns = document.querySelectorAll('.filter-btn');
const featuredProducts = document.getElementById('featuredProducts');
const newProductsEl = document.getElementById('newProducts');
const newsletterForm = document.getElementById('newsletterForm');

// ========================================
// Initialize
// ========================================
document.addEventListener('DOMContentLoaded', () => {
    lucide.createIcons();
    renderFeaturedProducts();
    renderNewProducts();
    updateCartUI();
    initCountdown();
    initSmoothScroll();
});

// ========================================
// Render Products
// ========================================
function renderFeaturedProducts(filter = 'all') {
    const filtered = filter === 'all'
        ? products.filter(p => p.featured)
        : products.filter(p => p.category === filter && p.featured);

    featuredProducts.innerHTML = filtered.map(product => createProductCard(product)).join('');
    lucide.createIcons();
}

function renderNewProducts() {
    newProductsEl.innerHTML = newProducts.map(product => createProductCard(product)).join('');
    lucide.createIcons();
}

function createProductCard(product) {
    const badgeHTML = product.badge
        ? `<span class="product-badge ${product.badge}">${getBadgeText(product.badge)}</span>`
        : '';

    const oldPriceHTML = product.oldPrice
        ? `<span class="price-old">${product.oldPrice} ريال</span>`
        : '';

    const stars = generateStars(product.rating);

    return `
        <div class="product-card" data-id="${product.id}">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                ${badgeHTML}
                <button class="wishlist-btn" aria-label="إضافة للمفضلة">
                    <i data-lucide="heart"></i>
                </button>
            </div>
            <div class="product-info">
                <span class="product-category">${getCategoryName(product.category)}</span>
                <h3 class="product-name">${product.name}</h3>
                <div class="product-rating">
                    <div class="stars">${stars}</div>
                    <span class="rating-count">(${product.reviews})</span>
                </div>
                <div class="product-price">
                    <span class="price-current">${product.price} ريال</span>
                    ${oldPriceHTML}
                </div>
                <button class="add-to-cart" onclick="addToCart(${product.id})">
                    <i data-lucide="shopping-cart"></i>
                    أضف للسلة
                </button>
            </div>
        </div>
    `;
}

function generateStars(rating) {
    let stars = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= Math.floor(rating)) {
            stars += '<i data-lucide="star" fill="currentColor"></i>';
        } else if (i - rating < 1 && i - rating > 0) {
            stars += '<i data-lucide="star-half"></i>';
        } else {
            stars += '<i data-lucide="star"></i>';
        }
    }
    return stars;
}

function getBadgeText(badge) {
    const badges = {
        'new': 'جديد',
        'sale': 'خصم',
        'hot': 'الأكثر طلباً'
    };
    return badges[badge] || badge;
}

function getCategoryName(category) {
    const categories = {
        'educational': 'تعليمية',
        'outdoor': 'خارجية',
        'puzzles': 'ذكاء',
        'creative': 'إبداعية',
        'electronic': 'إلكترونية',
        'dolls': 'دمى'
    };
    return categories[category] || category;
}

// ========================================
// Cart Functions
// ========================================
function addToCart(productId) {
    const allProducts = [...products, ...newProducts];
    const product = allProducts.find(p => p.id === productId);

    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    saveCart();
    updateCartUI();
    showToast('تمت الإضافة للسلة');

    // Animate cart button
    cartBtn.style.transform = 'scale(1.2)';
    setTimeout(() => {
        cartBtn.style.transform = 'scale(1)';
    }, 200);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartUI();
    showToast('تم حذف المنتج');
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);

    if (item) {
        item.quantity += change;

        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            saveCart();
            updateCartUI();
        }
    }
}

function clearCart() {
    cart = [];
    saveCart();
    updateCartUI();
    showToast('تم تفريغ السلة');
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function updateCartUI() {
    // Update count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    cartCount.style.display = totalItems > 0 ? 'flex' : 'none';

    // Update subtotal
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    subtotalValue.textContent = `${subtotal} ريال`;

    // Update cart items
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="cart-empty">
                <i data-lucide="shopping-cart"></i>
                <h4>السلة فارغة</h4>
                <p>لم تضف أي منتجات للسلة بعد</p>
                <button class="btn btn-primary" onclick="closeCart()">
                    تصفح المنتجات
                </button>
            </div>
        `;
        cartFooter.style.display = 'none';
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-image">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="cart-item-details">
                    <h4 class="cart-item-name">${item.name}</h4>
                    <span class="cart-item-price">${item.price} ريال</span>
                    <div class="cart-item-qty">
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                        <span>${item.quantity}</span>
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                    </div>
                    <button class="cart-item-remove" onclick="removeFromCart(${item.id})">
                        <i data-lucide="trash-2"></i>
                        حذف
                    </button>
                </div>
            </div>
        `).join('');
        cartFooter.style.display = 'block';
    }

    lucide.createIcons();
}

// ========================================
// Cart Sidebar Toggle
// ========================================
function openCart() {
    cartSidebar.classList.add('active');
    cartOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeCart() {
    cartSidebar.classList.remove('active');
    cartOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

cartBtn.addEventListener('click', openCart);
cartClose.addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);
clearCartBtn.addEventListener('click', clearCart);

// ========================================
// Search Modal
// ========================================
function openSearch() {
    searchModal.classList.add('active');
    searchInput.focus();
    document.body.style.overflow = 'hidden';
}

function closeSearch() {
    searchModal.classList.remove('active');
    searchInput.value = '';
    searchResults.innerHTML = '';
    document.body.style.overflow = '';
}

searchBtn.addEventListener('click', openSearch);
searchClose.addEventListener('click', closeSearch);

searchInput.addEventListener('input', (e) => {
    const query = e.target.value.trim().toLowerCase();

    if (query.length < 2) {
        searchResults.innerHTML = '';
        return;
    }

    const allProducts = [...products, ...newProducts];
    const results = allProducts.filter(p =>
        p.name.toLowerCase().includes(query) ||
        getCategoryName(p.category).includes(query)
    );

    if (results.length === 0) {
        searchResults.innerHTML = `
            <div class="search-result-item" style="justify-content: center; color: var(--text-secondary);">
                لا توجد نتائج
            </div>
        `;
    } else {
        searchResults.innerHTML = results.map(product => `
            <div class="search-result-item" onclick="addToCart(${product.id}); closeSearch();">
                <img src="${product.image}" alt="${product.name}">
                <div>
                    <strong>${product.name}</strong>
                    <br>
                    <small style="color: var(--primary);">${product.price} ريال</small>
                </div>
            </div>
        `).join('');
    }
});

// ========================================
// Mobile Menu
// ========================================
menuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('active');
});

// Close mobile menu when clicking a link
document.querySelectorAll('.mobile-nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
    });
});

// ========================================
// Product Filter
// ========================================
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.dataset.filter;
        renderFeaturedProducts(filter);
    });
});

function filterByOffer() {
    filterBtns.forEach(b => b.classList.remove('active'));
    filterBtns[1].classList.add('active');
    document.getElementById('featured').scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => {
        renderFeaturedProducts('educational');
    }, 500);
}

// ========================================
// Newsletter
// ========================================
newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = newsletterForm.querySelector('input').value;
    showToast('شكراً لاشتراكك! سنرسل لك أحدث العروض');
    newsletterForm.reset();
});

// ========================================
// Toast Notification
// ========================================
function showToast(message) {
    toastMessage.textContent = message;
    toast.classList.add('show');

    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// ========================================
// Countdown Timer
// ========================================
function initCountdown() {
    // Set end date to 3 days from now
    const endDate = new Date();
    endDate.setDate(endDate.getDate() + 3);

    function updateCountdown() {
        const now = new Date();
        const diff = endDate - now;

        if (diff <= 0) {
            document.getElementById('days').textContent = '00';
            document.getElementById('hours').textContent = '00';
            document.getElementById('minutes').textContent = '00';
            document.getElementById('seconds').textContent = '00';
            return;
        }

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);

        document.getElementById('days').textContent = String(days).padStart(2, '0');
        document.getElementById('hours').textContent = String(hours).padStart(2, '0');
        document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
        document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);
}

// ========================================
// Smooth Scroll
// ========================================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// ========================================
// Category Cards Click
// ========================================
document.querySelectorAll('.category-card').forEach(card => {
    card.addEventListener('click', () => {
        const category = card.dataset.category;
        filterBtns.forEach(b => b.classList.remove('active'));

        const matchingBtn = Array.from(filterBtns).find(btn => {
            const categoryMap = {
                'educational': 'educational',
                'outdoor': 'outdoor',
                'puzzles': 'puzzles',
                'creative': 'creative'
            };
            return btn.dataset.filter === categoryMap[category];
        });

        if (matchingBtn) {
            matchingBtn.classList.add('active');
            renderFeaturedProducts(matchingBtn.dataset.filter);
        }

        document.getElementById('featured').scrollIntoView({ behavior: 'smooth' });
    });
});

// ========================================
// Keyboard Events
// ========================================
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeCart();
        closeSearch();
    }
});

// ========================================
// Wishlist Animation
// ========================================
document.addEventListener('click', (e) => {
    if (e.target.closest('.wishlist-btn')) {
        const btn = e.target.closest('.wishlist-btn');
        btn.style.transform = 'scale(1.3)';
        btn.style.color = 'var(--primary)';
        setTimeout(() => {
            btn.style.transform = '';
        }, 300);
        showToast('تمت الإضافة للمفضلة');
    }
});
