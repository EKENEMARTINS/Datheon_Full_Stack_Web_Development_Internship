let products = [];
let currentCategory = 'all';
let searchText = '';

const productGrid = document.getElementById('productGrid');
const loading = document.getElementById('loading');
const errorMessage = document.getElementById('errorMessage');
const emptyMessage = document.getElementById('emptyMessage');
const productCount = document.getElementById('productCount');
const searchInput = document.getElementById('searchInput');
const filterButtons = document.getElementById('filterButtons');

function getVisibleProducts() {
    return products.filter(function (product) {
        const matchesCategory =
            currentCategory === 'all' ||
            (currentCategory === 'clothing'
                ? product.category.includes('clothing')
                : product.category === currentCategory);
        const matchesSearch = product.title.toLowerCase().includes(searchText.toLowerCase());
        return matchesCategory && matchesSearch;
    });
}

function renderProducts() {
    const visible = getVisibleProducts();

    productCount.textContent = visible.length + (visible.length === 1 ? ' product' : ' products');
    emptyMessage.hidden = visible.length !== 0;

    productGrid.innerHTML = visible.map(function (product) {
        const badge = product.rating.rate >= 4.5 ? '★ Bestseller' : 'New';
        return `
        <article class="product-card">
            <img class="product-image" src="${product.image}" alt="${product.title}" loading="lazy">
            <span class="product-badge">${badge}</span>
            <h3 class="product-title">${product.title}</h3>
            <p class="product-category">${product.category}</p>
            <p class="product-rating">★ ${product.rating.rate} (${product.rating.count} reviews)</p>
            <p class="product-price">$${product.price.toFixed(2)}</p>
            <button class="button button-primary" type="button" data-action="add" data-id="${product.id}">Add to cart</button>
        </article>`;
    }).join('');
}

async function fetchProducts() {
    try {
        const response = await fetch('https://fakestoreapi.com/products');
        if (!response.ok) {
            throw new Error('Could not load the products. Please try again.');
        }
        products = await response.json();
        renderProducts();
        renderCart();
    } catch (error) {
        errorMessage.textContent = error.message === 'Failed to fetch'
            ? 'No internet connection. Check your connection and try again.'
            : error.message;
        errorMessage.hidden = false;
        productCount.textContent = 'No products loaded.';
    } finally {
        loading.hidden = true;
    }
}

filterButtons.addEventListener('click', function (event) {
    const button = event.target.closest('.filter-button');
    if (!button) return;

    currentCategory = button.dataset.category;

    document.querySelectorAll('.filter-button').forEach(function (btn) {
        const isActive = btn === button;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-pressed', isActive);
    });

    renderProducts();
});

searchInput.addEventListener('input', function () {
    searchText = searchInput.value.trim();
    renderProducts();
});

fetchProducts();

const CART_KEY = 'emo-shop-cart';

function loadCart() {
    try {
        return JSON.parse(localStorage.getItem(CART_KEY)) || [];
    } catch (error) {
        return [];
    }
}

function saveCart() {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

let cart = loadCart();

const cartDrawer = document.getElementById('cartDrawer');
const cartOverlay = document.getElementById('cartOverlay');
const cartButton = document.getElementById('cartButton');
const closeCart = document.getElementById('closeCart');
const cartCount = document.getElementById('cartCount');
const cartItems = document.getElementById('cartItems');
const cartEmpty = document.getElementById('cartEmpty');
const cartSummary = document.getElementById('cartSummary');
const cartSubtotal = document.getElementById('cartSubtotal');
const cartShipping = document.getElementById('cartShipping');
const cartTax = document.getElementById('cartTax');
const cartTotal = document.getElementById('cartTotal');
const checkoutButton = document.getElementById('checkoutButton');
const checkoutModal = document.getElementById('checkoutModal');
const checkoutSummary = document.getElementById('checkoutSummary');
const cancelCheckout = document.getElementById('cancelCheckout');
const confirmCheckout = document.getElementById('confirmCheckout');
const orderConfirmation = document.getElementById('orderConfirmation');
const orderNumber = document.getElementById('orderNumber');

function calculateTotal() {
    const subtotal = cart.reduce(function (sum, item) {
        const product = products.find(function (p) { return p.id === item.id; });
        return product ? sum + product.price * item.qty : sum;
    }, 0);

    const shipping = subtotal === 0 ? 0 : (subtotal >= 50 ? 0 : 5);
    const tax = subtotal * 0.08;
    return { subtotal: subtotal, shipping: shipping, tax: tax, total: subtotal + shipping + tax };
}

function addToCart(id) {
    const item = cart.find(function (i) { return i.id === id; });

    if (item) {
        item.qty += 1;
    } else {
        cart.push({ id: id, qty: 1 });
    }
    saveCart();
    renderCart();
    openCart();
}

function removeFromCart(id) {
    cart = cart.filter(function (i) { return i.id !== id; });
    saveCart();
    renderCart();
}

function updateQuantity(id, change) {
    const item = cart.find(function (i) { return i.id === id; });

    if (!item) return;

    item.qty += change;

    if (item.qty <= 0) {
        removeFromCart(id);
        return;
    }
    saveCart();
    renderCart();
}

function renderCart() {
    const totalQty = cart.reduce(function (sum, item) { return sum + item.qty; }, 0);
    cartCount.textContent = totalQty;

    cartEmpty.hidden = cart.length !== 0;
    cartSummary.hidden = cart.length === 0;

    cartItems.innerHTML = cart.map(function (item) {
        const product = products.find(function (p) { return p.id === item.id; });

        if (!product) return '';

        return `
        <div class="cart-item">
            <img src="${product.image}" alt="${product.title}">
            <div class="cart-item-details">
                <p class="cart-item-title">${product.title}</p>
                <p class="cart-item-price">$${product.price.toFixed(2)} each</p>
                <div class="quantity-controls">
                    <button type="button" data-action="decrease" data-id="${product.id}" aria-label="Decrease quantity">−</button>
                    <span>${item.qty}</span>
                    <button type="button" data-action="increase" data-id="${product.id}" aria-label="Increase quantity">+</button>
                    <button type="button" data-action="remove" data-id="${product.id}" aria-label="Remove from cart">🗑</button>
                </div>
            </div>
            <p class="cart-item-price">$${(product.price * item.qty).toFixed(2)}</p>
        </div>`;
    }).join('');

    const totals = calculateTotal();
    cartSubtotal.textContent = '$' + totals.subtotal.toFixed(2);
    cartShipping.textContent = totals.shipping === 0 ? 'Free' : '$' + totals.shipping.toFixed(2);
    cartTax.textContent = '$' + totals.tax.toFixed(2);
    cartTotal.textContent = '$' + totals.total.toFixed(2);
}

function openCart() {
    cartDrawer.classList.add('open');
    cartOverlay.hidden = false;
}

function closeCartDrawer() {
    cartDrawer.classList.remove('open');
    cartOverlay.hidden = true;
}

cartButton.addEventListener('click', openCart);
closeCart.addEventListener('click', closeCartDrawer);
cartOverlay.addEventListener('click', closeCartDrawer);

productGrid.addEventListener('click', function (event) {
    const button = event.target.closest('[data-action="add"]');
    if (!button) return;
    addToCart(Number(button.dataset.id));
});

cartItems.addEventListener('click', function (event) {
    const button = event.target.closest('button[data-action]');
    if (!button) return;
    const id = Number(button.dataset.id);
    if (button.dataset.action === 'increase') updateQuantity(id, 1);
    if (button.dataset.action === 'decrease') updateQuantity(id, -1);
    if (button.dataset.action === 'remove') removeFromCart(id);
});

checkoutButton.addEventListener('click', function () {
    const totals = calculateTotal();
    const totalQty = cart.reduce(function (sum, item) { return sum + item.qty; }, 0);
    checkoutSummary.textContent = totalQty + (totalQty === 1 ? ' item' : ' items') + ' — Total $' + totals.total.toFixed(2);
    orderConfirmation.hidden = true;
    checkoutModal.hidden = false;
});

cancelCheckout.addEventListener('click', function () {
    checkoutModal.hidden = true;
});

confirmCheckout.addEventListener('click', function () {
    orderNumber.textContent = 'EMO-' + Date.now().toString().slice(-6);
    orderConfirmation.hidden = false;
    cart = [];
    saveCart();
    renderCart();
});

const themeToggle = document.getElementById('themeToggle');

if (localStorage.getItem('shop-theme') === 'light') {
    document.documentElement.classList.add('light');
}

themeToggle.addEventListener('click', function () {
    const isLight = document.documentElement.classList.toggle('light');
    localStorage.setItem('shop-theme', isLight ? 'light' : 'dark');
    themeToggle.setAttribute('aria-label', isLight ? 'Switch to dark theme' : 'Switch to light theme');
});

const menuToggle = document.getElementById('menuToggle');
const mobileNav = document.getElementById('mobileNav');

menuToggle.addEventListener('click', function () {
    const isOpen = mobileNav.hidden;
    mobileNav.hidden = !isOpen;
    menuToggle.setAttribute('aria-expanded', isOpen);
});

mobileNav.addEventListener('click', function (event) {
    if (event.target.tagName === 'A') {
        mobileNav.hidden = true;
        menuToggle.setAttribute('aria-expanded', 'false');
    }
});

const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', function () {
    backToTop.classList.toggle('visible', window.scrollY > 400);
});

backToTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

document.getElementById('year').textContent = new Date().getFullYear();
renderCart();