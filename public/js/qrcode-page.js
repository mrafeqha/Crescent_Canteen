// qrcode-page.js
function renderOrderConfirmation(container, path) {
    const urlParams = new URLSearchParams(window.location.hash.split('?')[1]);
    const orderId = urlParams.get('id');

    if(!orderId) return window.location.hash = '#/menu';

    container.innerHTML = `
        <div class="app-container p-4 text-center">
            <h1 class="text-2xl text-primary mt-6 mb-2">Order Confirmed!</h1>
            <p class="text-muted mb-6">Show this QR at the counter to collect your order.</p>
            
            <div class="card p-6 flex items-center" style="justify-content:center; flex-direction:column;">
                <img src="https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(orderId)}" alt="Order QR Code" width="250" height="250" style="border-radius: 8px;">
                <div class="mt-4 font-bold text-xl">Order #${orderId}</div>
            </div>
            
            <button class="btn btn-primary mt-6" onclick="window.location.hash='#/menu'">Back to Menu</button>
        </div>
    `;
}
