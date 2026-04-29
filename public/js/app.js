// app.js
const routes = {
    '#/login': renderLogin,
    '#/register': renderRegister,
    '#/menu': renderMenu,
    '#/cart': renderCart,
    '#/payment': renderPayment,
    '#/order-confirmation': renderOrderConfirmation,
    '#/profile': renderProfile,
    '#/admin/login': renderAdminLogin,
    '#/admin/dashboard': renderAdminDashboard,
    '#/admin/scanner': renderAdminScanner,
    '#/admin/verify': renderAdminVerify
};

function router() {
    let path = window.location.hash;
    if (!path) {
        path = '#/login';
        window.location.hash = path;
    }

    // Handle dynamic routes like #/admin/verify/1
    const baseRoute = Object.keys(routes).find(r => path.startsWith(r));
    
    const appDiv = document.getElementById('app');
    appDiv.innerHTML = ''; // clear

    if (baseRoute && routes[baseRoute]) {
        routes[baseRoute](appDiv, path);
    } else {
        appDiv.innerHTML = '<h2>404 Not Found</h2>';
    }
}

window.addEventListener('hashchange', router);
window.addEventListener('DOMContentLoaded', router);

// Global Cart State
let cart = JSON.parse(localStorage.getItem('cart')) || [];
function updateCart(newCart) {
    cart = newCart;
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Utility for bottom nav
function renderBottomNav(active) {
    return `
        <div class="bottom-nav">
            <a href="#/menu" class="nav-item ${active === 'menu' ? 'active' : ''}">
                <span class="material-icons-outlined">restaurant</span>
                Menu
            </a>
            <a href="#/cart" class="nav-item ${active === 'cart' ? 'active' : ''}">
                <span class="material-icons-outlined">shopping_cart</span>
                Cart
            </a>
            <a href="#/profile" class="nav-item ${active === 'profile' ? 'active' : ''}">
                <span class="material-icons-outlined">person</span>
                Profile
            </a>
        </div>
    `;
}
