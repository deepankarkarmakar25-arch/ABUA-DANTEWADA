// health.js - Ultimate Health App with Symptom Checker & Vedic clinic
function initHealth(container) {
    container.innerHTML = `
        <div class="module-view health-view animate-in">
            <img src="file:///C:/Users/windows%2010/.gemini/antigravity/brain/9af7f78e-dc6a-486b-afe5-998969f7a31f/health_premium_bg_1772199772061.png" class="parallax-bg" alt="Health Background">
            <div class="app-header-sm glass-card">
                <button onclick="switchView('home')"><i class="fas fa-arrow-left"></i></button>
                <h2>Health & Vedic Clinic</h2>
            </div>
            <div class="health-nav mt-1 scroll-x" style="display: flex; gap: 10px; overflow-x: auto; padding-bottom: 15px;">
                <button class="h-pill glass-card active" onclick="showHealthPortal('symptoms')">Symptom Checker</button>
                <button class="h-pill glass-card" onclick="showHealthPortal('vedic')">Vedic Clinic</button>
                <button class="h-pill glass-card" onclick="showHealthPortal('card')">Health Card</button>
                <button class="h-pill glass-card" onclick="showHealthPortal('tele')">Tele-Consult</button>
            </div>

            <div id="health-portal" class="health-portal mt-2">
                ${renderSymptomChecker()}
            </div>
        </div>
    `;
}

window.showHealthPortal = (tab) => {
    const portal = document.getElementById('health-portal');
    const buttons = document.querySelectorAll('.h-pill');
    buttons.forEach(btn => btn.classList.remove('active'));

    if (tab === 'symptoms') {
        portal.innerHTML = renderSymptomChecker();
        event.target.classList.add('active');
    } else if (tab === 'vedic') {
        portal.innerHTML = renderVedicClinic();
        event.target.classList.add('active');
    } else if (tab === 'card') {
        portal.innerHTML = renderHealthCard();
        event.target.classList.add('active');
    } else if (tab === 'tele') {
        portal.innerHTML = renderTeleConsult();
        event.target.classList.add('active');
    }
}

function renderSymptomChecker() {
    return `
        <div class="glass-card">
            <h3><i class="fas fa-stethoscope"></i> AI Symptom Checker</h3>
            <p style="font-size: 0.8rem; opacity: 0.8;">How are you feeling today?</p>
            <div class="symptom-grid mt-1" style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
                <button class="btn-symptom glass-card p-1" onclick="checkAilment('malaria')">Fever/Chills</button>
                <button class="btn-symptom glass-card p-1" onclick="checkAilment('diarrhea')">Stomach Pain</button>
                <button class="btn-symptom glass-card p-1" onclick="checkAilment('respiratory')">Cough/Cold</button>
                <button class="btn-symptom glass-card p-1" onclick="checkAilment('skin')">Skin Issues</button>
            </div>
            <div id="analysis-result" class="mt-2"></div>
        </div>
    `;
}

function renderVedicClinic() {
    return `
        <div class="glass-card">
            <h3 style="color: var(--secondary);"><i class="fas fa-leaf"></i> Ancient Vedic Clinic</h3>
            <p style="font-size: 0.8rem; margin-bottom: 15px;">Natural remedies from local Dantewada herbs.</p>
            <div class="vedic-list">
                <div class="list-item glass-card mb-1 p-2">
                    <h4>Mahua Detox</h4>
                    <p style="font-size: 0.75rem;">Boil mahua flowers for immunity boost.</p>
                </div>
                <div class="list-item glass-card mb-1 p-2">
                    <h4>Giloy Kadha</h4>
                    <p style="font-size: 0.75rem;">Fever prevention and platelet increase.</p>
                </div>
                <div class="list-item glass-card mb-1 p-2">
                    <h4>Tora Oil</h4>
                    <p style="font-size: 0.75rem;">Local seed oil for joint pain relief.</p>
                </div>
            </div>
        </div>
    `;
}

function renderHealthCard() {
    return `
        <div class="glass-card" style="background: linear-gradient(135deg, rgba(26,71,42,0.8), rgba(12,143,181,0.5)); border: 1px solid rgba(255,255,255,0.2);">
            <div style="display: flex; justify-content: space-between; align-items: flex-start;">
                <div>
                    <h3 style="color: white; margin: 0;">CITIZEN HEALTH ID</h3>
                    <p style="font-size: 0.6rem; color: rgba(255,255,255,0.7);">ABUA HEALTH MISSION</p>
                </div>
                <i class="fas fa-microchip" style="font-size: 1.5rem; color: gold;"></i>
            </div>
            <div class="mt-2">
                <h4 style="margin: 0;">${appState.userProfile.name}</h4>
                <p style="font-size: 0.7rem; margin-top: 5px;">ID: AB-2026-0812</p>
            </div>
            <div class="mt-1" style="display: flex; gap: 20px;">
                <div><p style="font-size: 0.5rem; opacity: 0.7;">BLOOD</p> <p style="font-size: 0.9rem; margin: 0;">B+</p></div>
                <div><p style="font-size: 0.5rem; opacity: 0.7;">ALLERGY</p> <p style="font-size: 0.9rem; margin: 0;">None</p></div>
                <div style="margin-left: auto;">
                    <i class="fas fa-qrcode" style="font-size: 2.5rem; opacity: 0.8;"></i>
                </div>
            </div>
        </div>
    `;
}

function renderTeleConsult() {
    return `
        <div class="glass-card">
            <h3><i class="fas fa-video"></i> Live Tele-Consult</h3>
            <div class="doctor-list mt-1">
                <div class="doc-card glass-card p-2 mb-1" style="display: flex; gap: 15px; align-items: center;">
                    <div style="width: 50px; height: 50px; border-radius: 50%; background: #2ecc71; display: flex; align-items: center; justify-content: center;"><i class="fas fa-user-md" style="font-size: 1.5rem;"></i></div>
                    <div>
                        <h4 style="margin: 0;">Dr. Mandavi</h4>
                        <p style="font-size: 0.7rem; color: var(--secondary);">Family Physician • ONLINE</p>
                    </div>
                    <button class="add-btn btn-sm" style="margin-left: auto;" onclick="alert('Starting encrypted video call...')">Call</button>
                </div>
            </div>
        </div>
    `;
}

const medicalData = {
    malaria: {
        name: "Malaria / Dengue (Possible)",
        symp: "High fever, shivering, body pain, weakness.",
        vedic: "Giloy Satva (2g) + Tulsi leaves (5-7) decoction twice daily.",
        desi: "Papaya leaf juice for platelets, Goat milk.",
        modern: "Paracetamol 650mg (for fever). Consult Doctor for Test."
    },
    diarrhea: {
        name: "Diarrhea / Stomach Infection",
        symp: "Loose motions, dehydration, nausea.",
        vedic: "Kutaja Rishta (2 spoons) with water after meals.",
        desi: "Buttermilk with Roasted Cumin, ORS Water.",
        modern: "ORS Solution, Zinc supplements. Call 108 if severe."
    },
    respiratory: {
        name: "Respiratory Infection",
        symp: "Cough, sore throat, mild fever.",
        vedic: "Sitopaladi Churna with Honey.",
        desi: "Ginger-Tulsi Tea with Black Pepper.",
        modern: "Steam inhalation, Antihistamines. X-ray if persistent."
    },
    skin: {
        name: "Skin Allergy / Rash",
        symp: "Itching, redness, small bumps.",
        vedic: "Neem leaf paste application.",
        desi: "Coconut oil with Camphor.",
        modern: "Calamine lotion. Keep area dry and clean."
    }
};

window.checkAilment = (type) => {
    const data = medicalData[type];
    const result = document.getElementById('analysis-result');
    if (!data) {
        result.innerHTML = `<p>Researching remedy for this...</p>`;
        return;
    }
    result.innerHTML = `
        <div class="diagnosis-box glass-card" style="background: rgba(255,255,255,0.05); border: 1px solid var(--accent);">
            <h4 style="color: var(--accent);">${data.name}</h4>
            <div class="remedy-list mt-1">
                <div class="rem-item mb-1"><span class="tag vedic" style="background: rgba(255,165,0,0.2); color: orange; padding: 2px 8px; border-radius: 4px; font-size: 0.6rem;">VEDIC</span> <p style="font-size: 0.75rem; margin: 3px 0;">${data.vedic}</p></div>
                <div class="rem-item mb-1"><span class="tag desi" style="background: rgba(46,204,113,0.2); color: #2ecc71; padding: 2px 8px; border-radius: 4px; font-size: 0.6rem;">LOCAL</span> <p style="font-size: 0.75rem; margin: 3px 0;">${data.desi}</p></div>
                <div class="rem-item"><span class="tag med" style="background: rgba(52,152,219,0.2); color: #3498db; padding: 2px 8px; border-radius: 4px; font-size: 0.6rem;">MODERN</span> <p style="font-size: 0.75rem; margin: 3px 0;">${data.modern}</p></div>
            </div>
            <button class="add-btn mt-1" style="width: 100%;" onclick="alert('Connecting to local center...')">Call Nearest Hospital</button>
        </div>
    `;
}
