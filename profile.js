// profile.js - Hyper-Advanced Citizen Profile
function initProfile(container) {
    const profile = appState.userProfile;

    container.innerHTML = `
        <div class="module-view profile-view animate-in">
            <img src="file:///C:/Users/windows%2010/.gemini/antigravity/brain/9af7f78e-dc6a-486b-afe5-998969f7a31f/profile_premium_bg_1772200042862.png" class="parallax-bg" alt="Profile Background">
            <div class="profile-card glass-card p-2 text-center" style="border-radius: 20px;">
                <div class="profile-avatar" style="width: 100px; height: 100px; margin: 0 auto; border-radius: 50%; background: var(--gradient); display: flex; align-items: center; justify-content: center; border: 3px solid var(--secondary);">
                    <i class="fas fa-user-shield" style="font-size: 3rem; color: black;"></i>
                </div>
                <h2 class="mt-1">${profile.name}</h2>
                <div class="verified-badge mt-1" style="display: inline-flex; align-items: center; gap: 5px; background: rgba(0,255,150,0.1); color: #00ff96; padding: 5px 15px; border-radius: 50px; font-size: 0.8rem; border: 1px solid #00ff96;">
                    <i class="fas fa-check-circle"></i> Fully Verified Citizen
                </div>
                <p class="mt-1" style="color: var(--secondary); font-weight: bold;">Rank: ${profile.rank}</p>
            </div>

            <div class="achievement-section mt-2">
                <h3 style="font-size: 1.1rem; margin-bottom: 15px;">Achievements & Badges</h3>
                <div class="badge-grid" style="display: flex; gap: 15px; overflow-x: auto; padding-bottom: 10px; scrollbar-width: none;">
                    ${profile.badges.map(b => `
                        <div class="badge-item glass-card" onclick="alert('Achievement: ${b}\\nVerified by District Admin.')" style="min-width: 90px; text-align: center; padding: 15px; border-radius: 15px; cursor: pointer;">
                            <i class="fas fa-medal" style="color: gold; font-size: 2rem;"></i>
                            <p style="font-size: 0.7rem; margin-top: 8px;">${b}</p>
                        </div>
                    `).join('')}
                    <div class="badge-item glass-card" style="min-width: 90px; text-align: center; padding: 15px; opacity: 0.3; border-radius: 15px;">
                        <i class="fas fa-lock" style="font-size: 2rem;"></i>
                        <p style="font-size: 0.7rem; margin-top: 8px;">Top Contributor</p>
                    </div>
                </div>
            </div>

            <div class="document-locker mt-2">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px;">
                    <h3 style="font-size: 1.1rem;">E-Document Locker</h3>
                    <button class="btn-sm" style="background: none; border: none; color: white; opacity: 0.6;" onclick="alert('Accessing Blockchain Records...')"><i class="fas fa-sync"></i></button>
                </div>
                <div class="doc-list">
                    <div class="list-item glass-card mb-1" style="display: flex; justify-content: space-between; align-items: center; padding: 20px; border-radius: 15px;">
                        <div style="display: flex; align-items: center; gap: 15px;">
                            <i class="fas fa-id-card" style="color: #4facfe; font-size: 1.2rem;"></i>
                            <span style="font-weight: 500;">Aadhar (Digital)</span>
                        </div>
                        <i class="fas fa-qrcode" onclick="showDocumentQR('Aadhar')" style="cursor: pointer; color: var(--secondary);"></i>
                    </div>
                    <div class="list-item glass-card mb-1" style="display: flex; justify-content: space-between; align-items: center; padding: 20px; border-radius: 15px;">
                        <div style="display: flex; align-items: center; gap: 15px;">
                            <i class="fas fa-file-contract" style="color: #00f2fe; font-size: 1.2rem;"></i>
                            <span style="font-weight: 500;">Land Records</span>
                        </div>
                        <i class="fas fa-qrcode" onclick="showDocumentQR('Land Records')" style="cursor: pointer; color: var(--secondary);"></i>
                    </div>
                </div>
            </div>

            <button class="add-btn mt-2" style="width: 100%; border-color: #ff416c; color: #ff416c; background: none; border: 1px solid; border-radius: 12px; padding: 15px; font-weight: bold;" onclick="switchView('home')">
                <i class="fas fa-sign-out-alt"></i> Secure Logout
            </button>
        </div>
    `;
}

window.showDocumentQR = (doc) => {
    const pulseStats = document.getElementById('pulse-stats');
    if (pulseStats) {
        const originalText = pulseStats.innerText;
        pulseStats.innerText = "VERIFYING " + doc.toUpperCase();
        setTimeout(() => pulseStats.innerText = originalText, 3000);
    }

    if (window.speakAdvanced) speakAdvanced(`प्रमाणित किया जा रहा है: आपका ${doc} सुरक्षित रूप से लोड हो गया है।`);

    setTimeout(() => {
        alert(`Encrypted QR Code for ${doc} has been generated for on-field verification.`);
    }, 1000);
}
