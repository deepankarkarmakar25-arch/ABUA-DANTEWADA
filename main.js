// main.js - Hyper-Advanced Super App Logic (Phase 2)

// Global State Management
window.appState = {
    cart: [],
    userProfile: {
        name: "Citizen No. 0421",
        rank: "Rising Leader",
        badges: ["Early Citizen", "Knowledge Seeker"]
    },
    currentContext: "home",
    pulseData: {
        activeUsers: 1420,
        news: [
            "Bastar Dhokra Art workshop starting tomorrow in Geedam.",
            "Weather Alert: Heavy rain expected in NMDC area.",
            "Success! 50 students selected for Lakshya NEET program."
        ]
    }
};

document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initAssistantGlobal();
    renderDashboard();
    startPulseManager();
});

function startPulseManager() {
    setInterval(() => {
        // Randomly fluctuate active users
        appState.pulseData.activeUsers += Math.floor(Math.random() * 21) - 10;
        updatePulseUI();
    }, 5000);
}

function updatePulseUI() {
    const pulseStats = document.getElementById('pulse-stats');
    if (pulseStats) {
        pulseStats.innerText = appState.pulseData.activeUsers.toLocaleString();
    }
}

function initNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const target = item.getAttribute('data-target');
            switchView(target);

            navItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');
        });
    });
}

function switchView(target) {
    appState.currentContext = target;
    const mainContent = document.getElementById('main-content');

    // Clear existing content with fade-out effect
    mainContent.style.opacity = '0';

    setTimeout(() => {
        if (target === 'home') {
            renderDashboard();
        } else {
            loadModule(target);
        }
        mainContent.style.opacity = '1';
    }, 200);
}

function renderDashboard() {
    const mainContent = document.getElementById('main-content');
    const now = new Date();
    const hours = now.getHours();
    let greeting = "नमस्ते (Namaste)";

    if (hours < 12) greeting = "शुभ प्रभात (Good Morning)";
    else if (hours < 17) greeting = "शुभ दोपहर (Good Afternoon)";
    else greeting = "शुभ संध्या (Good Evening)";

    mainContent.innerHTML = `
        <section id="home-screen" class="active module-view">
            <div class="welcome-banner">
                <div class="live-pulse-container">
                    <span class="pulse-dot"></span>
                    <span class="pulse-text">LIVE PULSE: <span id="pulse-stats">${appState.pulseData.activeUsers.toLocaleString()}</span> CITIZENS ONLINE</span>
                </div>
                <h2 class="mt-1">${greeting}, ${appState.userProfile.rank}</h2>
                <div class="dashboard-widgets mt-1">
                    <div class="widget-card" onclick="showProgressDetails()">
                        <i class="fas fa-chart-line"></i>
                        <span>District Progress</span>
                        <div class="stats-chart">
                            <div class="chart-bar" style="height: 40%"></div>
                            <div class="chart-bar" style="height: 65%"></div>
                            <div class="chart-bar" style="height: 85%"></div>
                            <div class="chart-bar" style="height: 100%"></div>
                        </div>
                        <p style="font-size: 0.5rem; margin-top: 5px; opacity: 0.6;">Click for live KPIs</p>
                    </div>
                    <div class="widget-card" onclick="alert('Weather Intelligence: No rain expected for the next 4 hours in Geedam block.')">
                        <i class="fas fa-cloud-sun"></i>
                        <span>Weather AI</span>
                        <h4>28°C | Sunny</h4>
                    </div>
                </div>
                <div class="advanced-ticker mt-1" style="background: rgba(255,255,255,0.05); border-radius: 50px; padding: 5px 15px; font-size: 0.7rem; overflow: hidden; border: 1px solid rgba(255,255,255,0.1);">
                    <div style="animation: scroll-left 20s linear infinite; white-space: nowrap;">
                        <i class="fas fa-bullhorn mr-2"></i> ${appState.pulseData.news.join(' • ')}
                    </div>
                </div>
            </div>

            <div class="module-grid animate-in">
                <!-- Slide-in Mission Bar -->
                <div class="glass-card mb-2 p-2" onclick="showVision()" style="grid-column: span 2; background: rgba(0,255,150,0.1); border-left: 5px solid #00ff96; cursor: pointer;">
                    <p style="font-size: 0.75rem; color: #00ff96; font-weight: bold;"><i class="fas fa-bullseye"></i> MISSION: DIGITAL DANTEWADA (Tap to See Vision)</p>
                    <p style="font-size: 0.7rem; opacity: 0.8;">Creating a direct digital bridge between Tribal Artisans and the Global Market. Every click solves a local challenge.</p>
                </div>
                
                <div class="module-card glass-2" data-module="education">
                    <i class="fas fa-university"></i>
                    <span>Mega Edu Hub</span>
                </div>
                <div class="module-card glass-2" data-module="health">
                    <i class="fas fa-hand-holding-heart"></i>
                    <span>Health & Mom</span>
                </div>
                <div class="module-card glass-2" data-module="arts">
                    <i class="fas fa-palette"></i>
                    <span>Arts & Dance</span>
                </div>
                <div class="module-card glass-2" data-module="jobs">
                    <i class="fas fa-briefcase"></i>
                    <span>Schemes & Jobs</span>
                </div>
                <div class="module-card glass-2" data-module="market">
                    <i class="fas fa-store"></i>
                    <span>Tribal Market</span>
                </div>
                <div class="module-card glass-2" data-module="map">
                    <i class="fas fa-globe-asia"></i>
                    <span>Earth Explorer</span>
                </div>
                <div class="module-card glass-2" data-module="news">
                    <i class="fas fa-newspaper"></i>
                    <span>Daily News</span>
                </div>
                <div class="module-card glass-2" data-module="game">
                    <i class="fas fa-gamepad"></i>
                    <span>Logic Games</span>
                </div>
                 <div class="module-card glass-2" data-module="student">
                    <i class="fas fa-user-graduate"></i>
                    <span>Student Development</span>
                </div>
                <div class="module-card glass-2" data-module="utilities">
                    <i class="fas fa-tools"></i>
                    <span>Utility Tools</span>
                </div>
                <div class="module-card glass-2" data-module="assistant">
                    <i class="fas fa-robot"></i>
                    <span>AI Assistant</span>
                </div>
                <div class="module-card glass-2" data-module="profile">
                    <i class="fas fa-id-card-alt"></i>
                    <span>Citizen Profile</span>
                </div>
            </div>
        </section>
    `;
    initModules(); // Re-attach module listeners
}

function initAssistantGlobal() {
    const assistantBtn = document.getElementById('voice-assistant-btn');
    const overlay = document.getElementById('assistant-overlay');
    const closeBtn = document.getElementById('close-assistant');

    if (assistantBtn) {
        assistantBtn.onclick = () => {
            overlay.classList.remove('hidden');
            const intro = "नमस्ते, मैं आपका हाइपर-एडवांस असिस्टेंट हूँ। मैं जानता हूँ कि आप दंतेवाड़ा की प्रगति देख रहे हैं।";
            speakAdvanced(intro);
        };
    }

    if (closeBtn) {
        closeBtn.onclick = () => {
            overlay.classList.add('hidden');
            if (window.speechSynthesis) window.speechSynthesis.cancel();
        };
    }
}

function initModules() {
    const cards = document.querySelectorAll('.module-card');
    cards.forEach(card => {
        card.addEventListener('click', () => {
            const module = card.getAttribute('data-module');
            switchView(module);
        });
    });
}

function loadModule(moduleName) {
    const mainContent = document.getElementById('main-content');

    // Add Back Button Header
    mainContent.innerHTML = `
        <div class="module-header">
            <button class="back-btn" onclick="switchView('home')"><i class="fas fa-arrow-left"></i> Back</button>
            <h2 id="module-title">${moduleName.charAt(0).toUpperCase() + moduleName.slice(1)}</h2>
        </div>
        <div id="module-body" class="module-view">
            <!-- Content Injected by Module Script -->
        </div>
    `;

    const body = document.getElementById('module-body');

    // Routing Logic to Module initializers
    if (moduleName === 'education') initEducation(body);
    else if (moduleName === 'health') initHealth(body);
    else if (moduleName === 'jobs') initJobs(body);
    else if (moduleName === 'assistant') initAssistant(body);
    else if (moduleName === 'map') initMap(body);
    else if (moduleName === 'market' || moduleName === 'marketplace') initMarketplace(body);
    else if (moduleName === 'news') initNews(body);
    else if (moduleName === 'profile') initProfile(body);
    else if (moduleName === 'arts') initArts(body);
    else if (moduleName === 'game') initGame(body);
    else if (moduleName === 'student') initStudent(body);
    else if (moduleName === 'utilities') initUtilities(body);
    else {
        body.innerHTML = `<p>Coming Soon: ${moduleName}</p>`;
    }
}

window.showVision = () => {
    const modal = document.createElement('div');
    modal.className = 'module-view animate-in';
    modal.style.cssText = 'position: fixed; top:0; left:0; width:100%; height:100%; z-index: 9999; overflow-y: auto; padding: 20px; color: white;';
    modal.innerHTML = `
        <img src="file:///C:/Users/windows%2010/.gemini/antigravity/brain/9af7f78e-dc6a-486b-afe5-998969f7a31f/assistant_premium_bg_1772199870832.png" class="parallax-bg" style="opacity: 0.8 !important;">
        <div class="glass-card p-3" style="margin-top: 50px; border: 2px solid var(--secondary); background: rgba(0,0,0,0.8); backdrop-filter: blur(20px);">
            <div style="display:flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
                <h2 style="color: var(--secondary);">OUR VISION: Bridging Bastar</h2>
                <button onclick="this.closest('.module-view').remove()" style="background: none; border: none; color: white; font-size: 1.5rem; cursor: pointer;"><i class="fas fa-times"></i></button>
            </div>
            
            <div class="vision-content" style="display: grid; gap: 20px;">
                <div class="vision-item">
                    <h4><i class="fas fa-handshake"></i> Motive</h4>
                    <p style="font-size: 0.85rem; opacity: 0.9;">The "ABUA DANTEWADA" app is designed to solve the Digital Divide. Our motive is to empower local citizens with advanced AI tools that understand their culture and language.</p>
                </div>
                <div class="vision-item">
                    <h4><i class="fas fa-tools"></i> Problems We Solve</h4>
                    <ul style="font-size: 0.8rem; line-height: 1.6; opacity: 0.8; list-style: none; padding: 0;">
                        <li><i class="fas fa-check-circle" style="color: var(--success);"></i> <strong>Rural Commerce:</strong> "Digital Dukaan" lets artisans sell directly to cities.</li>
                        <li><i class="fas fa-check-circle" style="color: var(--success);"></i> <strong>Health Access:</strong> "Vedic Clinic" combines modern meds with forest wisdom.</li>
                        <li><i class="fas fa-check-circle" style="color: var(--success);"></i> <strong>Language Barrier:</strong> Translation tools Bridge Gondi/Halbi to tech worlds.</li>
                        <li><i class="fas fa-check-circle" style="color: var(--success);"></i> <strong>Skill Gap:</strong> Gamified learning makes education addictive for children.</li>
                    </ul>
                </div>
                <div class="vision-item glass-card p-2 center" style="background: var(--gradient); border-radius: 12px; text-align: center;">
                    <p style="font-size: 0.9rem; font-weight: bold; margin: 0;">EVERY CLICK SUPPORTS A LOCAL LIFE.</p>
                </div>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
}

window.showProgressDetails = () => {
    alert("DANTEWADA KPI BOARD 2026\n\n- Literacy: 78.4% (+4.2%)\n- Health Access: 92%\n- Digital Inclusion: 65%\n- Farmer Income Up: 12%\n\nSyncing with live district data server...");
    if (appState.pulseData) {
        appState.pulseData.activeUsers += Math.floor(Math.random() * 50);
        updatePulseUI();
    }
}

function speakAdvanced(text) {
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'hi-IN';

        const overlay = document.getElementById('assistant-overlay');
        const textDisplay = document.getElementById('assistant-text');

        utterance.onstart = () => {
            if (overlay) {
                const wave = overlay.querySelector('.voice-wave');
                if (wave) wave.classList.add('active');
            }
            if (textDisplay) textDisplay.innerText = text;
        };

        utterance.onend = () => {
            if (overlay) {
                const wave = overlay.querySelector('.voice-wave');
                if (wave) wave.classList.remove('active');
            }
        };

        window.speechSynthesis.speak(utterance);
    }
}
