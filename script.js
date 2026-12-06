// ========================================
// Muja Products - Main JavaScript
// ========================================

// Product data from images (สินค้าจากภาพจริง)
const products = [
    {
        id: 1,
        name: "ออสการ์ ผัดไทยสูตรโบราณ (Pad Thai Korat)",
        category: "อาหารสำเร็จรูป",
        price: 59,
        image: "https://images.unsplash.com/photo-1569721231932-94a5783315e5?w=600&q=80",
        badge: "ขายดี",
        description: "ผัดไทยสูตรโบราณจากจังหวัดนครราชสีมา รสชาติต้นตำรับแท้จริง"
    },
    {
        id: 2,
        name: "มาม่า สุกี้หยวน รสต้มยำกุ้ง",
        category: "อาหารสำเร็จรูป",
        price: 45,
        image: "https://images.unsplash.com/photo-1559338352-14d3c790935e?w=600&q=80",
        badge: "ใหม่",
        description: "เส้นก๋วยเตี๋ยวสำเร็จรูปรสต้มยำกุ้ง พร้อมปรุงใน 3 นาที"
    },
    {
        id: 3,
        name: "มาม่า สะดิ้งยำกุ้ง รสต้มยำ",
        category: "อาหารสำเร็จรูป",
        price: 42,
        image: "https://images.unsplash.com/photo-1543360627-12ab298494ec?w=600&q=80",
        badge: "แนะนำ",
        description: "ก๋วยเตี๋ยวสะดิ้งยำกุ้ง รสต้มยำแซ่บนัว เผ็ดร้อนถูกปาก"
    },
    {
        id: 4,
        name: "วายเล็ง รสผัดส้มมะนาว",
        category: "อาหารสำเร็จรูป",
        price: 38,
        image: "https://images.unsplash.com/photo-1569721231932-94a5783315e5?w=600&q=80",
        badge: "ร้อนแรง",
        description: "วายเล็งรสผัดส้มมะนาว เปรี้ยวจี๊ดจ๊าด ถูกปากคนไทย"
    },
    {
        id: 5,
        name: "พอยเซียน ยาดมสมุนไพร",
        category: "ผลิตภัณฑ์สุขภาพ",
        price: 89,
        image: "https://images.unsplash.com/photo-1585286730627-f5863b88a6cc?w=600&q=80",
        badge: "สุขภาพ",
        description: "ยาดมพอยเซียน สมุนไพรแท้ ช่วยหายใจคล่อง สดชื่น"
    }
];

// Cart state
let cart = JSON.parse(localStorage.getItem('muja_cart')) || [];

// DOM Elements
const productsGrid = document.getElementById('productsGrid');
const cartCount = document.getElementById('cartCount');
const cartItems = document.getElementById('cartItems');
const cartEmpty = document.getElementById('cartEmpty');
const summarySubtotal = document.getElementById('summarySubtotal');
const summaryTotal = document.getElementById('summaryTotal');
const checkoutBtn = document.getElementById('checkoutBtn');
const deviceToggle = document.getElementById('deviceToggle');
const deviceIcon = document.getElementById('deviceIcon');
const deviceText = document.getElementById('deviceText');
const notification = document.getElementById('cartNotification');
const notificationMessage = document.getElementById('notificationMessage');

// ========================================
// Initialize
// ========================================
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    updateCartUI();
    setupDeviceToggle();
    setupNavbar();
    setupNotifications();
    
    // If on cart page, render cart items
    if (cartItems) {
        renderCartItems();
    }
});
// ========================================
// Product Rendering
// ========================================
function renderProducts(filter = 'all') {
    if (!productsGrid) return;
    
    productsGrid.innerHTML = '';
    
    const filteredProducts = filter === 'all' 
        ? products 
        : products.filter(p => p.category === filter);
    
    filteredProducts.forEach((product, index) => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.style.animationDelay = `${index * 0.1}s`;
        
        card.innerHTML = `
            <div class="product-image">
                ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
                <img src="${product.image}" alt="${product.name}" loading="lazy">
            </div>
            <div class="product-info">
                <span class="product-category">${product.category}</span>
                <h3 class="product-name">${product.name}</h3>
                <p style="color: var(--gray-text); font-size: 1.4rem; margin-bottom: 1rem;">${product.description}</p>
                <span class="product-price">฿${product.price}</span>
                <button class="product-add-btn" onclick="addToCart(${product.id})">
                    🛒 เพิ่มลงตะกร้า
                </button>
            </div>
        `;
        
        productsGrid.appendChild(card);
    });
}

// ========================================
// Cart Functions
// ========================================
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.qty += 1;
    } else {
        cart.push({ ...product, qty: 1 });
    }
    
    saveCart();
    updateCartUI();
    showNotification(`เพิ่ม "${product.name}" ลงตะกร้าแล้ว!`);
    
    const cartLink = document.getElementById('cartLink');
    if (cartLink) {
        cartLink.classList.add('shake');
        setTimeout(() => cartLink.classList.remove('shake'), 500);
    }
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartUI();
    renderCartItems();
}

function updateQty(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.qty += change;
        if (item.qty <= 0) {
            removeFromCart(productId);
        } else {
            saveCart();
            updateCartUI();
            renderCartItems();
        }
    }
}

function saveCart() {
    localStorage.setItem('muja_cart', JSON.stringify(cart));
}

function updateCartUI() {
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    
    if (cartCount) {
        cartCount.textContent = totalItems;
        cartCount.style.display = totalItems > 0 ? 'flex' : 'none';
        cartCount.classList.remove('bounce');
        void cartCount.offsetWidth;
        cartCount.classList.add('bounce');
    }
    
    if (checkoutBtn) {
        checkoutBtn.disabled = totalItems === 0;
    }
    
    if (cartItems && cartEmpty) {
        renderCartItems();
    }
}

function renderCartItems() {
    if (!cartItems || !cartEmpty) return;
    
    if (cart.length === 0) {
        cartItems.style.display = 'none';
        cartEmpty.style.display = 'block';
        updateSummary(0);
        return;
    }
    
    cartItems.style.display = 'flex';
    cartEmpty.style.display = 'none';
    cartItems.innerHTML = '';
    
    let subtotal = 0;
    
    cart.forEach(item => {
        const itemTotal = item.price * item.qty;
        subtotal += itemTotal;
        
        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-image">
                <button class="cart-item-remove" onclick="removeFromCart(${item.id})">&times;</button>
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="cart-item-info">
                <h4 class="cart-item-name">${item.name}</h4>
                <span class="cart-item-price">฿${item.price}</span>
                <div class="cart-item-controls">
                    <button class="qty-btn" onclick="updateQty(${item.id}, -1)">−</button>
                    <span class="qty-value">${item.qty}</span>
                    <button class="qty-btn" onclick="updateQty(${item.id}, 1)">+</button>
                </div>
                <span class="cart-item-total">฿${itemTotal}</span>
            </div>
        `;
        
        cartItems.appendChild(cartItem);
    });
    
    updateSummary(subtotal);
}

function updateSummary(subtotal) {
    const shipping = subtotal > 0 ? 0 : 0;
    const total = subtotal + shipping;
// ========================================
// Device Toggle (PC/Mobile)
// ========================================
function setupDeviceToggle() {
    if (!deviceToggle) return;
    
    let isMobile = false;
    
    deviceToggle.addEventListener('click', () => {
        isMobile = !isMobile;
        
        if (isMobile) {
            deviceIcon.textContent = '📱';
            deviceText.textContent = 'Mobile';
            deviceToggle.classList.add('mobile');
            document.body.classList.add('mobile-view');
            document.body.style.maxWidth = '375px';
            document.body.style.margin = '0 auto';
            document.body.style.transform = 'scale(0.85)';
            document.body.style.transformOrigin = 'top center';
        } else {
            deviceIcon.textContent = '💻';
            deviceText.textContent = 'PC';
            deviceToggle.classList.remove('mobile');
            document.body.classList.remove('mobile-view');
            document.body.style.maxWidth = 'none';
            document.body.style.margin = '0';
            document.body.style.transform = 'scale(1)';
        }
    });
}

// ========================================
// Navbar Scroll Effect
// ========================================
function setupNavbar() {
    const navbar = document.getElementById('navbar');
    const navMenu = document.getElementById('navMenu');
    const navCenter = document.querySelector('.nav-center');
    
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }
    
    if (navMenu && navCenter) {
        navMenu.addEventListener('click', () => {
            navCenter.classList.toggle('active');
        });
    }
    
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            const navCenter = document.querySelector('.nav-center');
            if (navCenter) navCenter.classList.remove('active');
        });
    });
}

// ========================================
// Notifications
// ========================================
function setupNotifications() {
    const notificationClose = document.getElementById('notificationClose');
    if (notificationClose) {
        notificationClose.addEventListener('click', () => {
            hideNotification();
        });
    }
}

function showNotification(message) {
    if (!notification || !notificationMessage) return;
    
    notificationMessage.textContent = message;
    notification.classList.add('show');
    
    setTimeout(() => {
        hideNotification();
    }, 3000);
}

function hideNotification() {
    if (notification) {
        notification.classList.remove('show');
    }
}

// ========================================
// Filter Button Functionality
// ========================================
const filterBtns = document.querySelectorAll('.filter-btn');
if (filterBtns.length > 0) {
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderProducts(btn.dataset.filter);
        });
    });
}

// ========================================
// Smooth Scroll for Anchor Links
// ========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Export functions for HTML onclick
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.updateQty = updateQty;
    
    if (summarySubtotal) summarySubtotal.textContent = `฿${subtotal}`;
    if (summaryTotal) summaryTotal.textContent = `฿${total}`;
    if (document.getElementById('summaryShipping')) {
        document.getElementById('summaryShipping').textContent = shipping === 0 ? 'ฟรี' : `฿${shipping}`;
    }
}