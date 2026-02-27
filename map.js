// map.js - Hyper-Advanced Earth AI with Quantum Scanning
function initMap(container) {
    container.innerHTML = `
        <div class="module-view map-view">
            <div class="app-top-bar glass-card mb-1" style="display: flex; align-items: center; justify-content: space-between; padding: 10px;">
                <div class="search-pill" style="flex: 1; border-radius: 50px; background: rgba(255,255,255,0.05); padding: 8px 15px; display: flex; align-items: center; gap: 10px;">
                    <i class="fas fa-satellite"></i>
                    <input type="text" id="map-search" placeholder="Scan for Hospitals, Schools..." style="width: 100%; background: none; border: none; color: white;">
                </div>
            </div>

            <div class="cat-strip mt-1" style="display: flex; gap: 8px; overflow-x: auto; padding-bottom: 15px; scrollbar-width: none;">
                  <button class="h-pill glass-card" onclick="filterMap('hospital')" style="border-radius: 50px; padding: 8px 20px; white-space: nowrap; border: 1px solid var(--glass-border);"><i class="fas fa-hospital-alt mr-1"></i> Hospitals</button>
                  <button class="h-pill glass-card" onclick="filterMap('water')" style="border-radius: 50px; padding: 8px 20px; white-space: nowrap; border: 1px solid var(--glass-border);"><i class="fas fa-faucet mr-1"></i> Water Points</button>
                  <button class="h-pill glass-card" onclick="filterMap('shop')" style="border-radius: 50px; padding: 8px 20px; white-space: nowrap; border: 1px solid var(--glass-border);"><i class="fas fa-shopping-cart mr-1"></i> Markets</button>
            </div>

            <!-- SCANNING OVERLAY VIEW -->
            <div class="scan-container glass-card mt-1" style="position: relative; height: 350px; overflow: hidden; border-radius: 20px;">
                <div class="scan-line"></div>
                <div class="scan-grid"></div>
                
                <iframe 
                    width="100%" 
                    height="100%" 
                    style="border:0; pointer-events: none;" 
                    loading="lazy" 
                    allowfullscreen 
                    src="https://maps.google.com/maps?q=Dantewada,Chhattisgarh&t=k&z=15&output=embed">
                </iframe>

                <div class="scan-overlay-text" style="position: absolute; top: 20px; right: 20px; text-align: right; pointer-events: none;">
                    <p style="font-size: 0.6rem; color: var(--secondary); margin: 0;">LAT: 18.89 N</p>
                    <p style="font-size: 0.6rem; color: var(--secondary); margin: 0;">LNG: 81.33 E</p>
                    <div style="font-size: 0.5rem; opacity: 0.5; margin-top: 5px;">QUANTUM SCAN ACTIVE</div>
                </div>
            </div>

            <div class="map-actions mt-2">
                 <button class="add-btn" style="width: 100%; background: var(--gradient); border: none; font-weight: bold; height: 50px; border-radius: 12px;" onclick="window.open('https://earth.google.com/web/search/Education+City,+Jawanga,+Chhattisgarh')">
                    <i class="fas fa-globe-asia"></i> Deploy 3D Satellite View
                 </button>
            </div>

            <div class="nearby-list mt-3">
                <h3 style="font-size: 1.1rem; margin-bottom: 15px;">Smart Analytics (Nearby)</h3>
                <div id="analytics-list" class="mt-1">
                    <div class="list-item glass-card mb-1 p-2" style="display: flex; justify-content: space-between; align-items: center; border-radius: 15px;">
                        <div>
                            <p style="font-size: 0.7rem; opacity: 0.6;">Dantewada Center</p>
                            <h4>District HQ</h4>
                        </div>
                        <span style="font-size: 0.8rem; color: var(--secondary);">0.5 km</span>
                    </div>
                </div>
            </div>
        </div>
    `;
}

window.filterMap = (type) => {
    const list = document.getElementById('analytics-list');
    const data = {
        hospital: [{ name: "District Hospital", dist: "0.8 km", status: "Open" }, { name: "Geedam CHC", dist: "12 km", status: "Emergency Ready" }],
        water: [{ name: "Amrit Sarovar", dist: "2.5 km", status: "Clean" }, { name: "Solar Pump", dist: "0.2 km", status: "Active" }],
        shop: [{ name: "Tribal Bazaar", dist: "1.2 km", status: "Busiest" }, { name: "Dhokra Workshop", dist: "3.5 km", status: "Artisans Present" }]
    };

    const pulseStats = document.getElementById('pulse-stats');
    if (pulseStats) {
        pulseStats.innerText = "SCANNING FOR " + type.toUpperCase();
        setTimeout(() => pulseStats.innerText = appState.pulseData.activeUsers.toLocaleString(), 2000);
    }

    if (window.speakAdvanced) speakAdvanced(`${type} केन्द्रों के लिए स्कैनिंग शुरू कर दी गई है।`);

    const results = data[type] || [];
    list.innerHTML = results.map(loc => `
        <div class="list-item glass-card mb-1 p-2" style="display: flex; justify-content: space-between; align-items: center; border-radius: 15px; border-left: 3px solid var(--secondary);">
            <div>
                <p style="font-size: 0.6rem; color: var(--secondary);">${loc.status}</p>
                <h4 style="font-size: 0.9rem;">${loc.name}</h4>
            </div>
            <div style="text-align: right;">
                <p style="font-size: 0.8rem; margin: 0;">${loc.dist}</p>
                <button class="icon-btn" style="background: none; border: none; color: var(--secondary); cursor: pointer;" onclick="alert('Routing with Earth AI...')"><i class="fas fa-location-arrow"></i></button>
            </div>
        </div>
    `).join('');
}
