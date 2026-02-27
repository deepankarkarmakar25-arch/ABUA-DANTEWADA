// student.js - Student Development Module
function initStudent(container) {
    container.innerHTML = `
        <div class="module-view student-view animate-in">
            <img src="file:///C:/Users/windows%2010/.gemini/antigravity/brain/9af7f78e-dc6a-486b-afe5-998969f7a31f/student_premium_bg_1772199934789.png" class="parallax-bg" alt="Student Background">
            <div class="module-header glass-card">
                <button class="back-link" onclick="switchView('home')"><i class="fas fa-arrow-left"></i> Back</button>
                <h2>Student Development</h2>
            </div>

            <div class="student-grid" style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px;">
                <div class="student-card glass-card p-2 center" onclick="loadTraining('defense')">
                    <i class="fas fa-shield-alt mb-1" style="font-size: 1.5rem; color: #ffbc00;"></i>
                    <span>Self Defense</span>
                </div>
                <div class="student-card glass-card p-2 center" onclick="loadTraining('drawing')">
                    <i class="fas fa-palette mb-1" style="font-size: 1.5rem; color: #4facfe;"></i>
                    <span>Art & Design</span>
                </div>
                <div class="student-card glass-card p-2 center" onclick="loadTraining('dance')">
                    <i class="fas fa-music mb-1" style="font-size: 1.5rem; color: #e74c3c;"></i>
                    <span>Tribal Dance</span>
                </div>
                <div class="student-card glass-card p-2 center" onclick="loadTraining('sports')">
                    <i class="fas fa-running mb-1" style="font-size: 1.5rem; color: #2ecc71;"></i>
                    <span>Sports Hub</span>
                </div>
            </div>

            <div id="student-content" class="mt-2">
                <div class="glass-card p-3">
                    <h3>Abua Student Portal</h3>
                    <p style="font-size: 0.8rem; opacity: 0.7;">Select a module to begin your professional training journey.</p>
                </div>
            </div>
        </div>
    `;

    const backBtn = document.getElementById('student-back');
    if (backBtn) backBtn.addEventListener('click', () => switchView('home'));
}

window.loadTraining = (id) => {
    const area = document.getElementById('student-content');
    const data = {
        defense: { title: "Self Defense Academy", desc: "Learn basic Krav Maga and traditional wrestling.", vid: "Defense Fundamentals" },
        drawing: { title: "Creative Arts Studio", desc: "Master digital illustration and tribal motifs.", vid: "Sketching Bastar Motifs" },
        dance: { title: "Cultural Rhythms", desc: "Learn Gaur Dance and Mandari rhythms.", vid: "Step-by-step Maria Dance" },
        sports: { title: "Champions Hub", desc: "Football, Archery, and Athletics programs.", vid: "Archery Basics for Beginners" }
    };

    const training = data[id];
    area.innerHTML = `
        <div class="glass-card animate-in">
            <h3 style="margin-bottom: 5px;">${training.title}</h3>
            <p style="font-size: 0.75rem; opacity: 0.7; margin-bottom: 15px;">${training.desc}</p>
            <div class="video-placeholder glass-card center" style="height: 150px; background: rgba(0,0,0,0.3); border-radius: 15px;">
                <i class="fas fa-play-circle" style="font-size: 3rem; color: var(--secondary); cursor: pointer;" onclick="alert('Streaming Training Content...')"></i>
                <p style="font-size: 0.7rem; margin-top: 10px;">NOW STREAMING: ${training.vid}</p>
            </div>
            <button class="add-btn btn-sm mt-1" style="width: 100%;" onclick="alert('Downloading offline course material...')">Download Study Material</button>
        </div>
    `;

    if (window.speakAdvanced) speakAdvanced(`${training.title} ट्रेनिंग मॉड्यूल में आपका स्वागत है।`);
}
