// menu.js
async function renderMenu(container) {
    const user = api.getUser();
    if(!user) return window.location.hash = '#/login';

    container.innerHTML = `
        <div class="app-container">
            <div class="top-bar">
                <div class="top-bar-title">Campus Canteen</div>
                <div class="badge badge-pending">Balance: $84.20</div>
            </div>
            
            <div class="category-tabs">
                <div class="tab active" data-cat="snacks">Snacks</div>
                <div class="tab" data-cat="breakfast">Breakfast</div>
                <div class="tab" data-cat="lunch">Lunch</div>
            </div>
            
            <div id="menu-items" class="p-4">Loading...</div>
            
            ${renderBottomNav('menu')}
        </div>
    `;

    let allItems = [];
    try {
        allItems = await api.request('/menu');
    } catch(e) {
        document.getElementById('menu-items').innerText = "Failed to load menu.";
        return;
    }

    const renderItems = (cat) => {
        const filtered = allItems.filter(i => i.category === cat);
        const html = filtered.map(item => `
            <div class="card menu-item-card">
                <img src="${item.image_url}" class="menu-item-img">
                <div class="menu-item-content">
                    <div class="menu-item-title">${item.name}</div>
                    <div class="menu-item-desc">${item.description}</div>
                    <div class="menu-item-footer">
                        <div class="price">$${item.price}</div>
                        <button class="add-btn" onclick="addToCart(${item.id}, '${item.name}', ${item.price})">Add</button>
                    </div>
                </div>
            </div>
        `).join('');
        document.getElementById('menu-items').innerHTML = html || 'No items.';
    };

    renderItems('snacks');

    document.querySelectorAll('.tab').forEach(tab => {
        tab.addEventListener('click', (e) => {
            document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
            e.target.classList.add('active');
            renderItems(e.target.dataset.cat);
        });
    });
}

window.addToCart = function(id, name, price) {
    const existing = cart.find(i => i.item_id === id);
    if(existing) existing.quantity++;
    else cart.push({ item_id: id, name, price, quantity: 1 });
    updateCart(cart);
    alert('Added to cart!');
};
