// utilities.js - Phone Utility Tools
function initUtilities(container) {
    container.innerHTML = `
        <div class="module-view utils-view animate-in">
            <img src="file:///C:/Users/windows%2010/.gemini/antigravity/brain/9af7f78e-dc6a-486b-afe5-998969f7a31f/util_premium_bg_1772200024242.png" class="parallax-bg" alt="Utilities Background">
            <div class="module-header glass-card">
                <button class="back-link" onclick="switchView('home')"><i class="fas fa-arrow-left"></i> Back</button>
                <h2>Utility Tools</h2>
            </div>

            <div class="utils-grid" style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 15px; margin-top: 20px;">
                <div class="util-item glass-card p-3 center" style="border-radius: 20px;" onclick="showUtil('qr')">
                    <i class="fas fa-qrcode mb-1" style="font-size: 2rem; color: var(--secondary);"></i>
                    <span>QR Scanner</span>
                </div>
                <div class="util-item glass-card p-3 center" style="border-radius: 20px;" onclick="showUtil('translate')">
                    <i class="fas fa-language mb-1" style="font-size: 2rem; color: #4facfe;"></i>
                    <span>Translator</span>
                </div>
                <div class="util-item glass-card p-3 center" style="border-radius: 20px;" onclick="showUtil('docs')">
                    <i class="fas fa-camera mb-1" style="font-size: 2rem; color: #00f2fe;"></i>
                    <span>Doc Scanner</span>
                </div>
                <div class="util-item glass-card p-3 center" style="border-radius: 20px;" onclick="alert('PDF Reader: Select file to load...')">
                    <i class="fas fa-file-pdf mb-1" style="font-size: 2rem; color: #ff416c;"></i>
                    <span>PDF Reader</span>
                </div>
            </div>

            <div id="util-content-area" class="mt-2">
                <div class="phone-controls glass-card p-3" style="border-radius: 20px;">
                    <h3 style="margin-bottom: 15px;">Phone Performance</h3>
                    <div class="control-item mb-2">
                        <div style="display: flex; justify-content: space-between; font-size: 0.8rem; margin-bottom: 5px;"><span>Brightness</span> <span id="bright-val">70%</span></div>
                        <input type="range" min="0" max="100" value="70" style="width: 100%;" oninput="document.getElementById('bright-val').innerText = this.value + '%'">
                    </div>
                    <div class="control-item">
                        <div style="display: flex; justify-content: space-between; font-size: 0.8rem; margin-bottom: 5px;"><span>Volume</span> <span id="vol-val">50%</span></div>
                        <input type="range" min="0" max="100" value="50" style="width: 100%;" oninput="document.getElementById('vol-val').innerText = this.value + '%'">
                    </div>
                </div>
            </div>
        </div>
    `;

    const backBtn = document.getElementById('utils-back');
    if (backBtn) backBtn.addEventListener('click', () => switchView('home'));
}

window.showUtil = (type) => {
    const area = document.getElementById('util-content-area');
    if (type === 'qr') {
        area.innerHTML = `
            <div class="glass-card animate-in center p-3">
                <h3>QR Scanner Active</h3>
                <div style="width: 200px; height: 200px; margin: 20px auto; border: 2px solid var(--secondary); border-radius: 20px; position: relative; overflow: hidden;">
                    <div style="position: absolute; width: 100%; height: 2px; background: var(--secondary); top: 0; animation: scan-move 2s linear infinite;"></div>
                    <i class="fas fa-qrcode" style="font-size: 10rem; opacity: 0.2; margin-top: 20px;"></i>
                </div>
                <p style="font-size: 0.8rem; opacity: 0.7;">Align QR code within the frame to scan.</p>
                <button class="add-btn mt-1" onclick="initUtilities(document.getElementById('module-body'))">Stop Scanner</button>
            </div>
        `;
    } else if (type === 'translate') {
        area.innerHTML = `
            <div class="glass-card animate-in p-3">
                <h3>Vocal Translator</h3>
                <div class="mt-1">
                    <p style="font-size: 0.7rem; opacity: 0.6;">FROM: Gondi / Halbi</p>
                    <div class="glass-card p-2 mb-1" style="background: rgba(255,255,255,0.05);">Hammar Dantewada...</div>
                    <p style="font-size: 0.7rem; opacity: 0.6;">TO: Hindi</p>
                    <div class="glass-card p-2" style="background: rgba(0,255,150,0.05); color: #00ff96;">हमारा दंतेवाड़ा...</div>
                </div>
                <button class="add-btn mt-2" style="width: 100%;" onclick="alert('Listening for translation...')"><i class="fas fa-microphone"></i> Start Translation</button>
                <button class="btn-sm mt-1" style="width: 100%; height: 40px;" onclick="initUtilities(document.getElementById('module-body'))">Close</button>
            </div>
        `;
    } else if (type === 'docs') {
        area.innerHTML = `
            <div class="glass-card animate-in center p-3">
                <h3>Document Scanner</h3>
                <div style="width: 100%; height: 150px; background: #000; border-radius: 15px; display: flex; align-items: center; justify-content: center; margin-bottom: 20px;">
                    <i class="fas fa-camera" style="font-size: 3rem; opacity: 0.5;"></i>
                </div>
                <button class="add-btn" onclick="alert('Capturing document edges...')">Capture Page</button>
                <button class="btn-sm mt-1" onclick="initUtilities(document.getElementById('module-body'))">Cancel</button>
            </div>
        `;
    }
}
