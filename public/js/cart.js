// cart.js
function renderCart(container) {
    let total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    container.innerHTML = `
        <div class="app-container">
            <div class="top-bar">
                <div class="top-bar-title">Your Cart</div>
            </div>
            <div class="p-4" id="cart-content">
                ${cart.length === 0 ? '<p>Cart is empty.</p>' : cart.map(item => `
                    <div class="cart-item">
                        <div>
                            <div class="font-bold">${item.name}</div>
                            <div class="text-primary">$${item.price}</div>
                        </div>
                        <div class="qty-controls">
                            <button class="qty-btn" onclick="updateQty(${item.item_id}, -1)">-</button>
                            <span>${item.quantity}</span>
                            <button class="qty-btn" onclick="updateQty(${item.item_id}, 1)">+</button>
                        </div>
                    </div>
                `).join('')}
                
                ${cart.length > 0 ? `
                    <div class="flex justify-between items-center mt-4 p-4 card">
                        <span class="font-bold">Total</span>
                        <span class="text-xl font-bold text-primary">$${total.toFixed(2)}</span>
                    </div>
                    <button class="btn btn-primary mt-4" onclick="window.location.hash='#/payment'">Proceed to Payment</button>
                ` : ''}
            </div>
            ${renderBottomNav('cart')}
        </div>
    `;
}

window.updateQty = function(id, delta) {
    const item = cart.find(i => i.item_id === id);
    if(item) {
        item.quantity += delta;
        if(item.quantity <= 0) cart = cart.filter(i => i.item_id !== id);
        updateCart(cart);
        renderCart(document.getElementById('app'));
    }
};
