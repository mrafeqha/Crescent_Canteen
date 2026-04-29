// payment.js
function renderPayment(container) {
    if(cart.length === 0) return window.location.hash = '#/menu';
    let total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    container.innerHTML = `
        <div class="app-container p-4">
            <h2 class="mb-4 text-primary">Checkout</h2>
            <div class="card mb-6">
                <h3 class="mb-2">Order Summary</h3>
                ${cart.map(i => `<div class="flex justify-between text-sm mb-2"><span>${i.name} (x${i.quantity})</span><span>$${(i.price*i.quantity).toFixed(2)}</span></div>`).join('')}
                <div class="font-bold flex justify-between mt-2 pt-2" style="border-top:1px solid var(--border)"><span>Total</span><span>$${total.toFixed(2)}</span></div>
            </div>
            
            <h3 class="mb-4">Pay via UPI</h3>
            <div class="form-group">
                <input type="text" class="form-control" placeholder="Enter UPI ID (e.g. user@okaxis)">
            </div>
            
            <button class="btn btn-primary mt-4" id="payBtn">Pay $${total.toFixed(2)}</button>
            <div id="payStatus" class="mt-4 text-center"></div>
        </div>
    `;

    document.getElementById('payBtn').addEventListener('click', async () => {
        const btn = document.getElementById('payBtn');
        const status = document.getElementById('payStatus');
        btn.disabled = true;
        btn.innerText = 'Processing...';
        
        // Simulate payment delay
        setTimeout(async () => {
            try {
                const data = await api.request('/orders', {
                    method: 'POST',
                    body: JSON.stringify({ items: cart.map(i => ({item_id: i.item_id, quantity: i.quantity})) })
                });
                updateCart([]); // clear cart
                window.location.hash = `#/order-confirmation?id=${data.order.id}`;
            } catch (e) {
                status.innerText = "Payment failed. " + e.message;
                btn.disabled = false;
                btn.innerText = 'Try Again';
            }
        }, 1500);
    });
}
