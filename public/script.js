const API_URL = 'http://localhost:3000/api';

const app = {
    state: {
        products: [],
        cart: JSON.parse(localStorage.getItem('cart')) || [],
        user: JSON.parse(localStorage.getItem('user')) || null,
        currentRoute: 'home'
    },

    init: () => {
        app.updateAuthUI();
        app.updateCartCount();
        app.router('home');

        // Event Listeners for Forms
        document.getElementById('login-form').addEventListener('submit', app.handleLogin);
        document.getElementById('register-form').addEventListener('submit', app.handleRegister);
    },

    router: (route, data = null) => {
        app.state.currentRoute = route;

        // Hide all pages
        document.querySelectorAll('.page-section').forEach(el => {
            el.classList.remove('active');
            el.classList.add('hidden');
        });

        // Show specific page
        const pageId = mapRouteToId(route);
        const pageEl = document.getElementById(pageId);

        if (pageEl) {
            pageEl.classList.remove('hidden');
            // Small timeout for fade-in effect
            setTimeout(() => pageEl.classList.add('active'), 10);
        }

        // Logic for specific pages
        if (route === 'home') {
            app.fetchProducts();
        } else if (route === 'product-details' && data) {
            app.renderProductDetails(data);
        } else if (route === 'cart') {
            app.renderCart();
        }
    },

    fetchProducts: async () => {
        try {
            const res = await fetch(`${API_URL}/products`);
            const products = await res.json();
            app.state.products = products;
            app.renderProductList(products);
        } catch (error) {
            console.error('Error fetching products:', error);
        }
    },

    renderProductList: (products) => {
        const container = document.getElementById('product-list');
        container.innerHTML = products.map(product => `
            <div class="product-card">
                <img src="${product.image}" alt="${product.name}" class="product-image">
                <div class="product-info">
                    <h3 class="product-title">${product.name}</h3>
                    <p class="product-price">$${product.price}</p>
                    <button onclick="app.viewProduct(${product.id})" class="btn btn-primary full-width">View Details</button>
                    <button onclick="app.addToCart(${product.id})" class="btn btn-outline full-width" style="margin-top: 0.5rem">Add to Cart</button>
                </div>
            </div>
        `).join('');
    },

    viewProduct: (id) => {
        const product = app.state.products.find(p => p.id === id);
        if (product) {
            app.router('product-details', product);
        }
    },

    renderProductDetails: (product) => {
        const container = document.getElementById('product-details-content');
        container.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="detail-image">
            <div class="detail-info">
                <h2 class="detail-title">${product.name}</h2>
                <div class="detail-price">$${product.price}</div>
                <p class="detail-desc">${product.description || 'No description available.'}</p>
                <button onclick="app.addToCart(${product.id})" class="btn btn-primary btn-large">Add to Cart</button>
            </div>
        `;
    },

    addToCart: (id) => {
        const product = app.state.products.find(p => p.id === id);
        const existingItem = app.state.cart.find(item => item.product_id === id);

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            app.state.cart.push({
                product_id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                quantity: 1
            });
        }

        app.saveCart();
        alert('Added to cart!');
    },

    removeFromCart: (index) => {
        app.state.cart.splice(index, 1);
        app.saveCart();
        app.renderCart();
    },

    updateQuantity: (index, change) => {
        const item = app.state.cart[index];
        const newQty = item.quantity + change;

        if (newQty > 0) {
            item.quantity = newQty;
            app.saveCart();
            app.renderCart();
        }
    },

    saveCart: () => {
        localStorage.setItem('cart', JSON.stringify(app.state.cart));
        app.updateCartCount();
    },

    updateCartCount: () => {
        const count = app.state.cart.reduce((sum, item) => sum + item.quantity, 0);
        document.getElementById('cart-count').innerText = count;
    },

    renderCart: () => {
        const container = document.getElementById('cart-items');
        const totalEl = document.getElementById('cart-total');

        if (app.state.cart.length === 0) {
            container.innerHTML = '<p style="padding: 1rem; text-align: center;">Your cart is empty.</p>';
            totalEl.innerText = '0.00';
            return;
        }

        let total = 0;
        container.innerHTML = app.state.cart.map((item, index) => {
            total += item.price * item.quantity;
            return `
                <div class="cart-item">
                    <img src="${item.image}" alt="${item.name}">
                    <div class="cart-item-details">
                        <div class="cart-item-title">${item.name}</div>
                        <div class="cart-item-price">$${item.price}</div>
                    </div>
                    <div class="cart-controls">
                        <button onclick="app.updateQuantity(${index}, -1)" class="qty-btn">-</button>
                        <span>${item.quantity}</span>
                        <button onclick="app.updateQuantity(${index}, 1)" class="qty-btn">+</button>
                        <button onclick="app.removeFromCart(${index})" class="remove-btn"><i class="fas fa-trash"></i></button>
                    </div>
                </div>
            `;
        }).join('');

        totalEl.innerText = total.toFixed(2);
    },

    handleLogin: async (e) => {
        e.preventDefault();
        const email = document.getElementById('login-email').value;
        const password = document.getElementById('login-password').value;

        try {
            const res = await fetch(`${API_URL}/auth/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });

            const data = await res.json();

            if (res.ok) {
                app.state.user = data.user;
                localStorage.setItem('user', JSON.stringify(data.user));
                app.updateAuthUI();
                app.router('home');
            } else {
                alert(data.message);
            }
        } catch (error) {
            console.error(error);
            alert('Login failed');
        }
    },

    handleRegister: async (e) => {
        e.preventDefault();
        const name = document.getElementById('reg-name').value;
        const email = document.getElementById('reg-email').value;
        const password = document.getElementById('reg-password').value;

        try {
            const res = await fetch(`${API_URL}/auth/register`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, email, password })
            });

            const data = await res.json();
            if (res.ok) {
                alert('Registration successful! Please login.');
                app.router('login');
            } else {
                alert(data.message);
            }
        } catch (error) {
            console.error(error);
            alert('Registration failed');
        }
    },

    logout: () => {
        app.state.user = null;
        localStorage.removeItem('user');
        app.updateAuthUI();
        app.router('home');
    },

    updateAuthUI: () => {
        const container = document.getElementById('auth-links');
        if (app.state.user) {
            container.innerHTML = `
                <span class="nav-link">Hello, ${app.state.user.name}</span>
                <a href="#" onclick="app.logout()" class="nav-link">Logout</a>
            `;
        } else {
            container.innerHTML = `
                <a href="#" onclick="app.router('login')" class="nav-link">Login</a>
                <a href="#" class="btn btn-primary" onclick="app.router('register')">Register</a>
            `;
        }
    },

    checkout: async () => {
        if (!app.state.user) {
            alert('Please login to checkout');
            app.router('login');
            return;
        }

        if (app.state.cart.length === 0) return;

        try {
            const orderData = {
                user_id: app.state.user.id,
                items: app.state.cart
            };

            const res = await fetch(`${API_URL}/orders`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(orderData)
            });

            if (res.ok) {
                app.state.cart = [];
                app.saveCart();
                app.router('order-success');
            } else {
                alert('Checkout failed');
            }
        } catch (error) {
            console.error(error);
            alert('Error processing order');
        }
    }
};

// Helper: Map routes to HTML element IDs
function mapRouteToId(route) {
    const map = {
        'home': 'home-page',
        'product-details': 'product-details-page',
        'cart': 'cart-page',
        'login': 'login-page',
        'register': 'register-page',
        'order-success': 'order-success-page'
    };
    return map[route] || 'home-page';
}

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', app.init);
