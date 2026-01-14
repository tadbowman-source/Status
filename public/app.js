// ===========================
// REARVIEW POTTERY - MAIN APP
// ===========================

// Sample Product Data (will be replaced with real data later)
const products = [
    {
        id: 1,
        name: "Rustic Coffee Mug",
        category: "mugs",
        price: 32,
        image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=800",
        description: "Hand-thrown ceramic mug with beautiful glaze variations",
        badge: "new",
        featured: true
    },
    {
        id: 2,
        name: "Artisan Serving Bowl",
        category: "bowls",
        price: 68,
        image: "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=800",
        description: "Perfect for salads, pasta, or as a stunning centerpiece",
        featured: true
    },
    {
        id: 3,
        name: "Modern Vase Set",
        category: "vases",
        price: 95,
        image: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=800",
        description: "Set of three complementary vases in varying heights",
        badge: "new"
    },
    {
        id: 4,
        name: "Handcrafted Dinner Plate",
        category: "plates",
        price: 45,
        image: "https://images.unsplash.com/photo-1574873215043-edb196925d08?w=800",
        description: "Elegant dinner plate with hand-painted details",
        featured: true
    },
    {
        id: 5,
        name: "Decorative Wall Piece",
        category: "decorative",
        price: 120,
        image: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=800",
        description: "Unique sculptural piece for wall mounting"
    },
    {
        id: 6,
        name: "Morning Coffee Mug",
        category: "mugs",
        price: 28,
        image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=800",
        description: "Perfect size for your morning brew"
    },
    {
        id: 7,
        name: "Ceramic Mixing Bowl",
        category: "bowls",
        price: 55,
        image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=800",
        description: "Versatile bowl for cooking and serving",
        featured: true
    },
    {
        id: 8,
        name: "Tall Flower Vase",
        category: "vases",
        price: 72,
        image: "https://images.unsplash.com/photo-1493106819501-66d381c466f1?w=800",
        description: "Elegant vase for long-stemmed flowers"
    },
    {
        id: 9,
        name: "Artisan Salad Plates",
        category: "plates",
        price: 38,
        image: "https://images.unsplash.com/photo-1612198188060-c7c2a3b66eae?w=800",
        description: "Set of two perfectly matched salad plates"
    },
    {
        id: 10,
        name: "Sculptural Centerpiece",
        category: "decorative",
        price: 145,
        image: "https://images.unsplash.com/photo-1582735689369-4fe89db7114c?w=800",
        description: "Statement piece for any room",
        badge: "new"
    },
    {
        id: 11,
        name: "Tea Cup with Saucer",
        category: "mugs",
        price: 42,
        image: "https://images.unsplash.com/photo-1556881287-a8f2c86e6c56?w=800",
        description: "Delicate tea cup with matching saucer"
    },
    {
        id: 12,
        name: "Large Fruit Bowl",
        category: "bowls",
        price: 85,
        image: "https://images.unsplash.com/photo-1564512446629-19f6c1495f29?w=800",
        description: "Generous bowl perfect for fruit display",
        featured: true
    }
];

// Instagram Feed Placeholders
const instagramPosts = [
    { id: 1, image: "https://images.unsplash.com/photo-1493106819501-66d381c466f1?w=600" },
    { id: 2, image: "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=600" },
    { id: 3, image: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=600" },
    { id: 4, image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=600" },
    { id: 5, image: "https://images.unsplash.com/photo-1582735689369-4fe89db7114c?w=600" },
    { id: 6, image: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=600" }
];

// ===========================
// CART FUNCTIONALITY
// ===========================

let cart = JSON.parse(localStorage.getItem('rearviewCart')) || [];

function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cartCount').textContent = count;
}

function updateCartUI() {
    const cartItemsContainer = document.getElementById('cartItems');
    const cartEmpty = document.getElementById('cartEmpty');
    const cartFooter = document.getElementById('cartFooter');
    const cartTotalAmount = document.getElementById('cartTotalAmount');

    if (cart.length === 0) {
        cartEmpty.style.display = 'block';
        cartFooter.style.display = 'none';
        cartItemsContainer.innerHTML = '<div class="cart-empty"><p>Your cart is empty</p></div>';
    } else {
        cartEmpty.style.display = 'none';
        cartFooter.style.display = 'block';

        const cartHTML = cart.map(item => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                <div class="cart-item-info">
                    <div class="cart-item-title">${item.name}</div>
                    <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                    <div class="cart-item-quantity">
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                        <span>${item.quantity}</span>
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                    </div>
                    <button class="cart-item-remove" onclick="removeFromCart(${item.id})">Remove</button>
                </div>
            </div>
        `).join('');

        cartItemsContainer.innerHTML = cartHTML;

        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        cartTotalAmount.textContent = `$${total.toFixed(2)}`;
    }

    updateCartCount();
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }

    localStorage.setItem('rearviewCart', JSON.stringify(cart));
    updateCartUI();

    // Show cart
    openCart();
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('rearviewCart', JSON.stringify(cart));
    updateCartUI();
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        removeFromCart(productId);
    } else {
        localStorage.setItem('rearviewCart', JSON.stringify(cart));
        updateCartUI();
    }
}

function openCart() {
    document.getElementById('cartSidebar').classList.add('open');
    document.getElementById('cartOverlay').classList.add('active');
}

function closeCart() {
    document.getElementById('cartSidebar').classList.remove('open');
    document.getElementById('cartOverlay').classList.remove('active');
}

// ===========================
// PRODUCT DISPLAY
// ===========================

let currentProducts = [...products];

function renderProducts(productsToRender) {
    const productGrid = document.getElementById('productGrid');

    if (productsToRender.length === 0) {
        productGrid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 3rem; color: var(--text-secondary);">
                <p style="font-size: 1.25rem;">No products found matching your criteria</p>
            </div>
        `;
        return;
    }

    const productsHTML = productsToRender.map(product => `
        <article class="product-card">
            <div class="product-image-wrapper">
                <img src="${product.image}" alt="${product.name}" class="product-image">
                ${product.badge ? `<span class="product-badge ${product.badge === 'sold-out' ? 'sold-out' : 'new'}">${product.badge === 'sold-out' ? 'Sold Out' : 'New'}</span>` : ''}
            </div>
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <h3 class="product-title">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-footer">
                    <span class="product-price">$${product.price}</span>
                    <button class="quick-add-btn" onclick="addToCart(${product.id})">Add to Cart</button>
                </div>
            </div>
        </article>
    `).join('');

    productGrid.innerHTML = productsHTML;
}

// ===========================
// FILTERING & SEARCH
// ===========================

function filterProducts() {
    const searchQuery = document.getElementById('searchInput').value.toLowerCase();
    const categoryFilter = document.getElementById('categoryFilter').value;
    const sortFilter = document.getElementById('sortFilter').value;

    // Filter by search
    let filtered = products.filter(product => {
        const matchesSearch = product.name.toLowerCase().includes(searchQuery) ||
                            product.description.toLowerCase().includes(searchQuery) ||
                            product.category.toLowerCase().includes(searchQuery);
        const matchesCategory = categoryFilter === 'all' || product.category === categoryFilter;

        return matchesSearch && matchesCategory;
    });

    // Sort
    switch (sortFilter) {
        case 'price-low':
            filtered.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filtered.sort((a, b) => b.price - a.price);
            break;
        case 'newest':
            filtered.sort((a, b) => b.id - a.id);
            break;
        case 'featured':
            filtered.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
            break;
    }

    currentProducts = filtered;
    renderProducts(currentProducts);
}

// ===========================
// INSTAGRAM FEED
// ===========================

function renderInstagram() {
    const instagramGrid = document.getElementById('instagramGrid');

    const postsHTML = instagramPosts.map(post => `
        <div class="instagram-post">
            <img src="${post.image}" alt="Instagram post">
            <div class="instagram-overlay">
                <span class="instagram-icon">📷</span>
            </div>
        </div>
    `).join('');

    instagramGrid.innerHTML = postsHTML;
}

// ===========================
// CUSTOM ORDER FORM
// ===========================

function handleCustomOrderSubmit(e) {
    e.preventDefault();

    const formData = {
        name: document.getElementById('orderName').value,
        email: document.getElementById('orderEmail').value,
        phone: document.getElementById('orderPhone').value,
        type: document.getElementById('orderType').value,
        details: document.getElementById('orderDetails').value,
        timeline: document.getElementById('orderTimeline').value
    };

    // In a real app, this would send to a backend
    console.log('Custom Order Submitted:', formData);

    alert('Thank you for your custom order inquiry! We will contact you within 24 hours.');

    // Reset form
    e.target.reset();
}

// ===========================
// NAVIGATION & UI
// ===========================

function setupNavigation() {
    // Sticky header on scroll
    window.addEventListener('scroll', () => {
        const header = document.getElementById('header');
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Mobile menu toggle
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navMenu = document.getElementById('navMenu');

    mobileMenuBtn.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

    // Active nav link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
            navMenu.classList.remove('active');
        });
    });

    // Cart toggle
    document.getElementById('cartToggle').addEventListener('click', openCart);
    document.getElementById('cartClose').addEventListener('click', closeCart);
    document.getElementById('cartOverlay').addEventListener('click', closeCart);
}

// ===========================
// CHECKOUT
// ===========================

function handleCheckout() {
    // In a real app, this would integrate with Stripe/PayPal
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    alert(`Checkout functionality coming soon!\n\nTotal: $${total.toFixed(2)}\n\nThis will integrate with Stripe for payment processing.`);

    // For now, we'll just show a message
    console.log('Checkout initiated with cart:', cart);
}

// ===========================
// INITIALIZATION
// ===========================

document.addEventListener('DOMContentLoaded', () => {
    // Render initial products
    renderProducts(products);

    // Render Instagram feed
    renderInstagram();

    // Setup navigation
    setupNavigation();

    // Setup cart
    updateCartUI();

    // Setup search and filters
    document.getElementById('searchInput').addEventListener('input', filterProducts);
    document.getElementById('categoryFilter').addEventListener('change', filterProducts);
    document.getElementById('sortFilter').addEventListener('change', filterProducts);

    // Setup custom order form
    document.getElementById('customOrderForm').addEventListener('submit', handleCustomOrderSubmit);

    // Setup checkout button
    document.getElementById('checkoutBtn').addEventListener('click', handleCheckout);

    // Add fade-in animation to products on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);

    // Observe all product cards
    setTimeout(() => {
        document.querySelectorAll('.product-card').forEach(card => {
            observer.observe(card);
        });
    }, 100);
});

// ===========================
// UTILITY FUNCTIONS
// ===========================

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});
