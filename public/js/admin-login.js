// admin-login.js
function renderAdminLogin(container) {
    container.innerHTML = `
        <div class="app-container p-6">
            <h1 class="text-2xl mb-2 text-primary">Campus Canteen</h1>
            <h2 class="text-xl mb-6">Management Suite</h2>
            <p class="text-muted mb-6">Enter your institutional credentials to proceed.</p>
            
            <form id="adminLoginForm">
                <div class="form-group">
                    <label class="form-label">Admin Email</label>
                    <input type="email" id="adminEmail" class="form-control" value="admin@canteen.edu" required>
                </div>
                <div class="form-group">
                    <label class="form-label">Password</label>
                    <input type="password" id="adminPassword" class="form-control" value="admin123" required>
                </div>
                <button type="submit" class="btn btn-primary">Access Dashboard</button>
            </form>
            <div id="adminLoginError" class="text-secondary mt-4"></div>
        </div>
    `;

    document.getElementById('adminLoginForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = document.getElementById('adminEmail').value;
        const password = document.getElementById('adminPassword').value;
        try {
            const data = await api.request('/auth/login', {
                method: 'POST',
                body: JSON.stringify({ email, password })
            });
            if(data.user.role !== 'admin') throw new Error("Not an admin account");
            api.setToken(data.token);
            api.setUser(data.user);
            window.location.hash = '#/admin/dashboard';
        } catch (err) {
            document.getElementById('adminLoginError').innerText = err.message;
        }
    });
}
