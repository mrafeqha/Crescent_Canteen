// profile.js
async function renderProfile(container) {
    const user = api.getUser();
    if(!user) return window.location.hash = '#/login';

    container.innerHTML = `
        <div class="app-container">
            <div class="p-6 bg-primary" style="background:var(--primary); color:white;">
                <h2 class="text-2xl">${user.name}</h2>
                <div style="opacity:0.8">${user.email}</div>
            </div>
            
            <div class="p-4">
                <div class="card mb-6">
                    <h3 class="mb-2">Total Spent This Semester</h3>
                    <div class="text-2xl font-bold text-primary mb-2" id="totalSpent">...</div>
                    <button class="btn btn-outline mt-2" onclick="api.logout()">Logout</button>
                </div>
                
                <h3 class="mb-4">Order History</h3>
                <div id="orderHistory">Loading...</div>
            </div>
            ${renderBottomNav('profile')}
        </div>
    `;

    try {
        const orders = await api.request(`/orders/user/${user.id}`);
        let total = 0;
        const historyHtml = orders.map(o => {
            total += parseFloat(o.total_amount);
            const itemsStr = o.items.map(i => i.name).join(', ');
            return `
                <div class="card">
                    <div class="font-bold">${itemsStr}</div>
                    <div class="flex justify-between text-sm text-muted mt-2">
                        <span>${new Date(o.created_at).toLocaleDateString()}</span>
                        <span>$${o.total_amount}</span>
                    </div>
                </div>
            `;
        }).join('');
        
        document.getElementById('totalSpent').innerText = `$${total.toFixed(2)}`;
        document.getElementById('orderHistory').innerHTML = historyHtml || '<p>No orders yet.</p>';
    } catch(e) {
        document.getElementById('orderHistory').innerText = "Failed to load.";
    }
}
