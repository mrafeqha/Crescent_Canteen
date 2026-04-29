// auth.js
function renderLogin(container) {
    container.innerHTML = `
        <div class="app-container p-6">
            <h1 class="text-2xl mb-2 text-primary">Campus Canteen</h1>
            <p class="text-muted mb-6">Welcome back. Please enter your credentials to access your meal portal.</p>
            
            <form id="loginForm">
                <div class="form-group">
                    <label class="form-label">Email</label>
                    <input type="email" id="email" class="form-control" value="alex.thompson@university.edu" required>
                </div>
                <div class="form-group">
                    <label class="form-label">Password</label>
                    <input type="password" id="password" class="form-control" value="user123" required>
                </div>
                <button type="submit" class="btn btn-primary mb-4">Login</button>
            </form>
            <div class="text-center text-sm">
                Don't have an account? <a href="#/register">Register now</a>
            </div>
            <div id="loginError" class="text-secondary mt-4 text-center"></div>
        </div>
    `;

    document.getElementById('loginForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        try {
            const data = await api.request('/auth/login', {
                method: 'POST',
                body: JSON.stringify({ email, password })
            });
            api.setToken(data.token);
            api.setUser(data.user);
            window.location.hash = '#/menu';
        } catch (err) {
            document.getElementById('loginError').innerText = err.message;
        }
    });
}

function renderRegister(container) {
    container.innerHTML = `
        <div class="app-container p-6">
            <h1 class="text-2xl mb-2 text-primary">Campus Canteen</h1>
            <p class="text-muted mb-6">Create a new student account to start ordering.</p>
            
            <form id="registerForm">
                <div class="form-group">
                    <label class="form-label">Full Name</label>
                    <input type="text" id="regName" class="form-control" required>
                </div>
                <div class="form-group">
                    <label class="form-label">Email</label>
                    <input type="email" id="regEmail" class="form-control" required>
                </div>
                <div class="form-group">
                    <label class="form-label">Password</label>
                    <input type="password" id="regPassword" class="form-control" required minlength="6">
                </div>
                <button type="submit" class="btn btn-primary mb-4">Register</button>
            </form>
            <div class="text-center text-sm">
                Already have an account? <a href="#/login">Login here</a>
            </div>
            <div id="registerError" class="text-secondary mt-4 text-center"></div>
        </div>
    `;

    document.getElementById('registerForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        const name = document.getElementById('regName').value;
        const email = document.getElementById('regEmail').value;
        const password = document.getElementById('regPassword').value;
        try {
            const data = await api.request('/auth/register', {
                method: 'POST',
                body: JSON.stringify({ name, email, password })
            });
            api.setToken(data.token);
            api.setUser(data.user);
            window.location.hash = '#/menu';
        } catch (err) {
            document.getElementById('registerError').innerText = err.message;
        }
    });
}
