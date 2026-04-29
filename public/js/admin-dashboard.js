// admin-dashboard.js
async function renderAdminDashboard(container) {
    const user = api.getUser();
    if(!user || user.role !== 'admin') return window.location.hash = '#/admin/login';

    container.innerHTML = `
        <div class="app-container p-4">
            <div class="flex justify-between items-center mb-6">
                <h2 class="text-2xl text-primary">Station Overview</h2>
                <button class="btn btn-outline" style="width:auto; padding:6px 12px" onclick="api.logout()">Logout</button>
            </div>
            
            <div class="flex gap-4 mb-6">
                <button class="btn btn-primary flex items-center justify-center gap-2" onclick="window.location.hash='#/admin/scanner'">
                    <span class="material-icons-outlined">qr_code_scanner</span> Scan QR
                </button>
            </div>
            
            <div id="statsGrid" class="flex" style="flex-wrap:wrap; gap:16px;">
                Loading stats...
            </div>
            
            <h3 class="mt-6 mb-4">Today's Orders</h3>
            <div id="adminOrders">Loading...</div>
        </div>
    `;

    try {
        const data = await api.request('/admin/orders/today');
        
        document.getElementById('statsGrid').innerHTML = `
            <div class="card" style="flex:1; min-width:40%;">
                <div class="text-muted text-sm">Total Orders Today</div>
                <div class="text-2xl font-bold">${data.stats.totalOrders}</div>
            </div>
            <div class="card" style="flex:1; min-width:40%;">
                <div class="text-muted text-sm">Revenue Generated</div>
                <div class="text-2xl font-bold">$${data.stats.totalRevenue}</div>
            </div>
            <div class="card" style="flex:1; min-width:40%;">
                <div class="text-muted text-sm">Pending Scans</div>
                <div class="text-2xl font-bold text-tertiary">${data.stats.pendingOrders}</div>
            </div>
        `;

        document.getElementById('adminOrders').innerHTML = data.orders.map(o => `
            <div class="card flex justify-between items-center cursor-pointer" onclick="window.location.hash='#/admin/verify?id=${o.id}'">
                <div>
                    <div class="font-bold">Order #${o.id}</div>
                    <div class="text-sm text-muted">${o.user_name}</div>
                </div>
                <div class="badge ${o.status === 'completed' ? 'badge-completed' : 'badge-pending'}">${o.status.toUpperCase()}</div>
            </div>
        `).join('') || '<p>No orders today.</p>';
        
    } catch(e) {
        document.getElementById('statsGrid').innerText = "Failed to load dashboard data.";
        document.getElementById('adminOrders').innerText = "";
    }
}
