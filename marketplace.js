// marketplace.js - Stateful Marketplace with Tribal Pay Simulation
function initMarketplace(container) {
    container.innerHTML = `
        <div class="module-view marketplace-view animate-in">
            <img src="file:///C:/Users/windows%2010/.gemini/antigravity/brain/9af7f78e-dc6a-486b-afe5-998969f7a31f/market_premium_bg_1772199852415.png" class="parallax-bg" alt="Market Background">
            <div class="app-top-bar glass-card mb-1" style="display: flex; align-items: center; justify-content: space-between; padding: 10px;">
                <button onclick="switchView('home')" style="background: none; border: none; color: white;"><i class="fas fa-arrow-left"></i></button>
                <div class="search-pill" style="flex: 1; margin: 0 15px;">
                    <i class="fas fa-search"></i>
                    <input type="text" placeholder="Search Tribal Arts..." style="width: 100%; background: none; border: none; color: white;">
                </div>
                <button class="icon-btn" onclick="showCart()" style="position: relative; background: none; border: none; color: white; font-size: 1.2rem;">
                    <i class="fas fa-shopping-basket"></i>
                    <span class="badge" id="cart-count" style="position: absolute; top: -5px; right: -5px; background: var(--secondary); color: black; font-size: 0.6rem; padding: 2px 5px; border-radius: 50%; font-weight: bold;">${appState.cart.length}</span>
                </button>
            </div>

            <div class="cat-strip scroll-x mt-1" style="display: flex; gap: 10px; overflow-x: auto; padding-bottom: 10px;">
                <div class="cat-pill"><i class="fas fa-gem"></i><span>Jewelry</span></div>
                <div class="cat-pill"><i class="fas fa-paint-brush"></i><span>Dhokra Art</span></div>
                <div class="cat-pill"><i class="fas fa-seedling"></i><span>Organic</span></div>
                <div class="cat-pill"><i class="fas fa-tshirt"></i><span>Kosa Silk</span></div>
                <button class="cat-pill" onclick="showDukaanSetup()" style="background: var(--accent); color: black;"><i class="fas fa-plus-circle"></i><span>Open My Shop</span></button>
            </div>

            <div id="market-main-content">
                <div class="promo-banner mt-1 glass-card" style="padding: 20px; background: var(--gradient); border-radius: 15px;">
                    <h3>Bastar Dhokra Sale</h3>
                    <p>Authentic Brass Art directly from Artisans.</p>
                    <button class="btn-sm mt-1" style="background: white; color: var(--primary); border: none; padding: 5px 15px; border-radius: 50px; font-weight: bold;">Browse Collection</button>
                </div>

                <div class="product-grid mt-2" id="product-list" style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px;">
                    ${renderProducts()}
                </div>
            </div>
        </div>
    `;
}

function renderProducts() {
    const products = [
        { id: 1, name: "Dhokra Nandi Statue", price: 1249, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6sFz..." },
        { id: 2, name: "Organic Forest Honey", price: 350, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTG..." },
        { id: 3, name: "Tussar Silk Saree", price: 4999, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR..." },
        { id: 4, name: "Wooden Mandar Drum", price: 2100, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ..." }
    ];

    return products.map(p => `
        <div class="product-card glass-card" style="overflow: hidden; border-radius: 15px;">
            <div class="p-img" style="height: 120px; background: url('${p.img}') center/cover;"></div>
            <div class="p-info" style="padding: 10px;">
                <h4 style="font-size: 0.9rem; margin-bottom: 5px;">${p.name}</h4>
                <p class="price" style="color: var(--secondary); font-weight: bold;">₹${p.price}</p>
                <button class="add-btn mt-1" onclick="addToCart(${p.id}, '${p.name}', ${p.price})" style="width: 100%; border: none; padding: 8px; border-radius: 8px; background: var(--glass-bg); color: white; font-size: 0.8rem;">Add to Cart</button>
            </div>
        </div>
    `).join('');
}

window.addToCart = (id, name, price) => {
    appState.cart.push({ id, name, price });
    const count = document.getElementById('cart-count');
    if (count) count.innerText = appState.cart.length;

    // Mini Notification
    const btn = event.target;
    const originalText = btn.innerText;
    btn.innerText = "Added!";
    btn.style.background = "var(--success)";
    setTimeout(() => {
        btn.innerText = originalText;
        btn.style.background = "var(--glass-bg)";
    }, 1000);
}

window.showCart = () => {
    const main = document.getElementById('market-main-content');
    if (appState.cart.length === 0) {
        main.innerHTML = `
            <div class="glass-card mt-2 text-center p-3">
                <i class="fas fa-shopping-basket" style="font-size: 3rem; opacity: 0.3;"></i>
                <p class="mt-1">Your cart is empty.</p>
                <button class="add-btn mt-2" onclick="initMarketplace(document.getElementById('module-body'))">Start Shopping</button>
            </div>
        `;
        return;
    }

    const total = appState.cart.reduce((sum, item) => sum + item.price, 0);
    main.innerHTML = `
        <div class="glass-card mt-2 p-2">
            <h3>My Shopping Cart</h3>
            <div class="cart-items mt-1">
                ${appState.cart.map((item, idx) => `
                    <div class="list-item" style="display: flex; justify-content: space-between; border-bottom: 1px solid var(--glass-border); padding: 5px 0;">
                        <span>${item.name}</span>
                        <span>₹${item.price}</span>
                    </div>
                `).join('')}
            </div>
            <div class="cart-total mt-2" style="display: flex; justify-content: space-between; font-weight: bold; font-size: 1.1rem; color: var(--secondary);">
                <span>Total</span>
                <span>₹${total}</span>
            </div>
            <button class="add-btn mt-2" style="width: 100%; background: var(--gradient); border: none; font-weight: bold; padding: 15px;" onclick="processTribalPay()">
                <i class="fas fa-shield-alt"></i> Checkout with Tribal Pay
            </button>
        </div>
    `;
}

window.showDukaanSetup = () => {
    const main = document.getElementById('market-main-content');
    main.innerHTML = `
        <div class="glass-card mt-2 animate-in p-3" style="border: 1px solid var(--accent);">
            <h2 style="color: var(--secondary);"><i class="fas fa-store"></i> My Digital Dukaan</h2>
            <p style="font-size: 0.85rem; opacity: 0.8; margin-bottom: 20px;">Register your local business and sell globally. No fees for Dantewada residents.</p>
            
            <div class="setup-form">
                <div class="form-group mb-2">
                    <label style="font-size: 0.7rem; display: block; margin-bottom: 5px;">Product Name</label>
                    <input type="text" id="p-name" placeholder="e.g. Handmade Tora Oil" class="glass-card" style="width: 100%; padding: 10px; background: rgba(255,255,255,0.05); border: 1px solid var(--glass-border); color: white;">
                </div>
                <div class="form-group mb-2">
                    <label style="font-size: 0.7rem; display: block; margin-bottom: 5px;">Base Price (₹)</label>
                    <input type="number" id="p-price" placeholder="450" class="glass-card" style="width: 100%; padding: 10px; background: rgba(255,255,255,0.05); border: 1px solid var(--glass-border); color: white;">
                </div>
                <div class="form-group mb-2">
                    <label style="font-size: 0.7rem; display: block; margin-bottom: 5px;">Product Photo</label>
                    <div style="height: 100px; border: 2px dashed var(--glass-border); border-radius: 15px; display: flex; align-items: center; justify-content: center; cursor: pointer;" onclick="alert('Camera opening for product scan...')">
                        <i class="fas fa-camera" style="font-size: 1.5rem; opacity: 0.5;"></i>
                    </div>
                </div>
                <button class="add-btn mt-1" style="width: 100%;" onclick="registerProduct()">Launch My Shop Online</button>
            </div>
        </div>
    `;
}

window.registerProduct = () => {
    const name = document.getElementById('p-name').value;
    const price = document.getElementById('p-price').value;
    if (!name || !price) {
        alert("Please fill all details to open your shop!");
        return;
    }

    const main = document.getElementById('market-main-content');
    main.innerHTML = `
        <div class="glass-card mt-2 text-center p-3 animate-in" style="border: 2px solid var(--success);">
            <div class="verified-badge mb-2" style="background: var(--success); color: black; padding: 5px 15px; border-radius: 50px; display: inline-block;">LIVE NOW</div>
            <i class="fas fa-rocket" style="font-size: 3rem; color: var(--secondary); display: block; margin-bottom: 15px;"></i>
            <h3>Congratulations!</h3>
            <p>Your shop <strong>"Bastar ${name}"</strong> is now live on the global Abua Marketplace.</p>
            <div class="mt-2 glass-card p-2" style="font-size: 0.75rem;">
                <p>Global Link: abua.gov/shop/bastar-${name.toLowerCase().replace(' ', '-')}</p>
            </div>
            <button class="add-btn mt-2" onclick="initMarketplace(document.getElementById('module-body'))">Return to Market</button>
        </div>
    `;
    if (window.speakAdvanced) speakAdvanced(`बधाई हो! आपकी ${name} की दुकान अब ऑनलाइन है। पूरे भारत से ग्राहक इसे देख सकते हैं।`);
}

window.processTribalPay = () => {
    const main = document.getElementById('market-main-content');
    main.innerHTML = `
        <div class="glass-card mt-2 text-center p-3">
            <div class="pulse-dot" style="margin: 0 auto 20px;"></div>
            <h3>Tribal Pay</h3>
            <p>Authenticating Transaction via Secure Gateway...</p>
        </div>
    `;

    setTimeout(() => {
        main.innerHTML = `
            <div class="glass-card mt-2 text-center p-3" style="border-color: var(--success);">
                <i class="fas fa-check-circle" style="font-size: 3.5rem; color: var(--success);"></i>
                <h3 class="mt-1">Transaction Success!</h3>
                <p>Your order has been placed successfully.</p>
                <div class="mt-2" style="font-size: 0.8rem; opacity: 0.7;">
                    Order ID: #DNT-${Math.floor(Math.random() * 90000) + 10000}<br>
                    Points Earned: +50 Citizen Credits
                </div>
                <button class="add-btn mt-2" onclick="initMarketplace(document.getElementById('module-body'))">Continue Shopping</button>
            </div>
        `;
        appState.cart = [];
        appState.userProfile.badges.push("Art Supporter");
    }, 2500);
}
