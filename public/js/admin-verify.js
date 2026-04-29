// admin-verify.js
async function renderAdminVerify(container) {
    const user = api.getUser();
    if(!user || user.role !== 'admin') return window.location.hash = '#/admin/login';

    const urlParams = new URLSearchParams(window.location.hash.split('?')[1]);
    const orderId = urlParams.get('id');
    
    if(!orderId) return window.location.hash = '#/admin/scanner';

    container.innerHTML = `
        <div class="app-container p-4">
            <h2 class="mb-4 text-primary">Order Verification</h2>
            <div id="verifyContent">Loading order #${orderId}...</div>
        </div>
    `;

    try {
        const order = await api.request(`/orders/${orderId}`);
        
        let html = `
            <div class="card mb-4">
                <div class="flex justify-between items-center mb-4">
                    <h3 class="font-bold">Order #${order.id}</h3>
                    <div class="badge ${order.status === 'completed' ? 'badge-completed' : 'badge-pending'}">${order.status.toUpperCase()}</div>
                </div>
                ${order.items.map(i => `<div class="mb-2"><strong>${i.name}</strong> x${i.quantity}</div>`).join('')}
            </div>
            
            <div class="card mb-6">
                <h4 class="text-muted text-sm mb-1">STUDENT INFORMATION</h4>
                <div class="font-bold text-lg">${order.user_name}</div>
                <div class="text-sm">${order.user_email}</div>
            </div>
        `;

        if(order.status === 'pending') {
            html += `
                <button class="btn btn-primary mb-4" id="markDoneBtn">Mark as Done</button>
            `;
        }

        html += `<button class="btn btn-outline" onclick="window.location.hash='#/admin/scanner'">Back to Scanner</button>`;
        
        document.getElementById('verifyContent').innerHTML = html;

        const markDoneBtn = document.getElementById('markDoneBtn');
        if(markDoneBtn) {
            markDoneBtn.addEventListener('click', async () => {
                try {
                    await api.request(`/admin/orders/${orderId}/complete`, { method: 'PUT' });
                    alert('Order marked as completed!');
                    renderAdminVerify(container); // reload
                } catch(e) {
                    alert('Error: ' + e.message);
                }
            });
        }

    } catch(e) {
        document.getElementById('verifyContent').innerHTML = `
            <p class="text-secondary">${e.message}</p>
            <button class="btn btn-outline mt-4" onclick="window.location.hash='#/admin/scanner'">Back to Scanner</button>
        `;
    }
}
