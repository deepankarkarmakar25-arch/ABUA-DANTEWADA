// education.js - Ultimate Education Hub: NavGurukul & Institute Wiki

function initEducation(container) {
    container.innerHTML = `
        <div class="module-view education-view animate-in">
            <img src="file:///C:/Users/windows%2010/.gemini/antigravity/brain/9af7f78e-dc6a-486b-afe5-998969f7a31f/edu_premium_bg_1772199811803.png" class="parallax-bg" alt="Education Background">
            <div class="app-header-sm glass-card">
                <button onclick="switchView('home')"><i class="fas fa-arrow-left"></i></button>
                <h2>Mega Edu Hub</h2>
            </div>
            <div class="edu-app-grid mt-1">

            <div class="edu-app-grid mt-1">
                 <div class="edu-tile" onclick="openNavGurukul()">
                    <i class="fas fa-code"></i>
                    <span>NavGurukul Geedam</span>
                 </div>
                 <div class="edu-tile" onclick="openInstitute('lakshya')">
                    <i class="fas fa-vial"></i>
                    <span>Lakshya (NEET/JEE)</span>
                 </div>
                 <div class="edu-tile" onclick="openInstitute('toppers')">
                    <i class="fas fa-star"></i>
                    <span>Toppers Kota</span>
                 </div>
                 <div class="edu-tile" onclick="openQuiz()">
                    <i class="fas fa-tasks"></i>
                    <span>Knowledge Quiz</span>
                </div>
                 <div class="edu-tile" onclick="loadEduCategory('papers')">
                    <i class="fas fa-file-pdf"></i>
                    <span>AI Papers</span>
                </div>
            </div>

            <div id="edu-main-area" class="mt-2">
                ${renderNavGurukulFull()}
            </div>
        </div>
    `;
}

// ... (previous helper functions) ...

window.openQuiz = () => {
    const area = document.getElementById('edu-main-area');
    area.innerHTML = `
        <div class="glass-card animate-in center p-3" style="border: 2px solid var(--accent);">
            <div style="display: flex; justify-content: space-between; border-bottom: 1px solid var(--glass-border); padding-bottom: 10px; margin-bottom: 15px;">
                <span>Quest: Dantewada Lore</span>
                <span id="quiz-credits" style="color: var(--secondary); font-weight: bold;">+0 CC</span>
            </div>
            <div id="quiz-game-body">
                <h3 id="q-text">Who is the primary deity of Dantewada?</h3>
                <div class="quiz-options mt-2" style="display: grid; gap: 10px;">
                    <button class="glass-card p-2" onclick="playQuizStep(true)">A. Danteshwari Mata</button>
                    <button class="glass-card p-2" onclick="playQuizStep(false)">B. Samleshwari Mata</button>
                    <button class="glass-card p-2" onclick="playQuizStep(false)">C. Bamleshwari Mata</button>
                </div>
            </div>
        </div>
    `;
}

let quizScore = 0;
window.playQuizStep = (isCorrect) => {
    if (isCorrect) {
        quizScore += 100;
        document.getElementById('quiz-credits').innerText = `+${quizScore} CC`;
        document.getElementById('quiz-game-body').innerHTML = `
            <div class="animate-in">
                <i class="fas fa-crown" style="font-size: 3rem; color: gold; display: block; margin-bottom: 10px;"></i>
                <h3 style="color: var(--success);">Correct!</h3>
                <p>Knowledge Level Up!</p>
                <button class="add-btn mt-2" onclick="openQuiz()">Next Level</button>
            </div>
        `;
        if (window.speakAdvanced) speakAdvanced("शानदार! आपका ज्ञान स्तर बढ़ गया है।");
    } else {
        alert("Incorrect! Try again to earn Citizen Credits.");
    }
}

function renderNavGurukulFull() {
    return `
        <div class="institute-card glass-card">
            <div class="banner-img" style="height: 120px; background: url('https://navgurukul.org/assets/img/main/logo.png') center/contain no-repeat #fff; border-radius: 15px;"></div>
            <div class="p-2">
                <h3>NavGurukul (Dantewada Campus)</h3>
                <p style="font-size: 0.85rem; color: var(--secondary);">Digital skilling residential program by Tribal Welfare Dept.</p>
                <div class="course-list mt-1">
                    <div class="tag-pill">HTML/CSS</div> <div class="tag-pill">JavaScript</div>
                    <div class="tag-pill">Python</div> <div class="tag-pill">ReactJS</div>
                    <div class="tag-pill">Business</div> <div class="tag-pill">Soft Skills</div>
                </div>
                <p class="mt-1" style="font-size: 0.8rem;"><strong>Mission:</strong> To equip underprivileged youth with tech skills and guarantee professional employment.</p>
                <div class="links mt-1">
                    <button class="add-btn btn-sm" onclick="window.open('http://admissions.navgurukul.org/partnerLanding/dantewada')"><i class="fas fa-external-link-alt"></i> Apply Site</button>
                    <button class="add-btn btn-sm" style="background: #E1306C;" onclick="window.open('https://instagram.com/navgurukul')"><i class="fab fa-instagram"></i> Instagram</button>
                </div>
            </div>
        </div>
    `;
}

window.openNavGurukul = () => {
    document.getElementById('edu-main-area').innerHTML = renderNavGurukulFull();
}

window.openInstitute = (id) => {
    const data = {
        lakshya: { name: "Lakshya Institute", courses: "NEET, IIT-JEE, Foundation", loc: "Katiyarra, Dantewada", desc: "Nurturing environment for medical and engineering aspirants." },
        toppers: { name: "Toppers Kota", courses: "NEET Specialists", loc: "Telam, Dantewada", desc: "Kota-style specialized coaching for medical entrance." }
    };
    const inst = data[id];
    document.getElementById('edu-main-area').innerHTML = `
        <div class="glass-card">
            <h3>${inst.name}</h3>
            <p style="color: var(--secondary);">${inst.courses}</p>
            <p class="mt-1" style="font-size: 0.8rem;"><i class="fas fa-map-marker-alt"></i> ${inst.loc}</p>
            <p class="mt-1" style="font-size: 0.85rem;">${inst.desc}</p>
            <button class="add-btn mt-1" onclick="alert('Contacting Institute...')">Contact for Admission</button>
        </div>
    `;
}

function loadEduCategory(cat) {
    if (cat === 'papers') {
        document.getElementById('edu-main-area').innerHTML = `
            <div class="glass-card">
                <h3>AI Exam Analytics</h3>
                <p>Downloading latest question papers from Telegram repositories...</p>
                <progress value="45" max="100" style="width: 100%; height: 10px;"></progress>
                <p style="font-size: 0.7rem; margin-top: 5px;">Source: @CG_Board_Papers Bot</p>
            </div>
        `;
    }
}
