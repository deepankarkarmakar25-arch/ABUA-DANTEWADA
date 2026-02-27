// arts.js - Arts, Music, & Craft Module
function initArts(container) {
    container.innerHTML = `
        <div class="module-view arts-view animate-in">
            <img src="file:///C:/Users/windows%2010/.gemini/antigravity/brain/9af7f78e-dc6a-486b-afe5-998969f7a31f/arts_premium_bg_1772199791681.png" class="parallax-bg" alt="Arts Background">
            <div class="module-header glass-card">
                <button class="back-btn" onclick="switchView('home')"><i class="fas fa-arrow-left"></i></button>
                <h2>Bastar Arts & Culture</h2>
            </div>

            <div class="edu-categories scroll-x" style="display: flex; gap: 10px; overflow-x: auto; padding-bottom: 10px;">
                <button class="arts-cat-btn active" data-cat="music" style="white-space: nowrap;">Instruments</button>
                <button class="arts-cat-btn" data-cat="dance" style="white-space: nowrap;">Tribal Dance</button>
                <button class="arts-cat-btn" data-cat="craft" style="white-space: nowrap;">DIY Craft</button>
            </div>

            <div id="arts-content-area" class="arts-content-area mt-2">
                ${renderInstruments()}
            </div>
        </div>
    `;

    document.querySelectorAll('.arts-cat-btn').forEach(btn => {
        btn.onclick = () => {
            document.querySelectorAll('.arts-cat-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            loadArtsCategory(btn.getAttribute('data-cat'));
        };
    });

    const backBtn = document.getElementById('arts-back');
    if (backBtn) backBtn.onclick = () => switchView('home');
}

function loadArtsCategory(cat) {
    const area = document.getElementById('arts-content-area');
    if (cat === 'music') area.innerHTML = renderInstruments();
    if (cat === 'dance') area.innerHTML = renderDance();
    if (cat === 'craft') {
        area.innerHTML = renderCraft();
        // Give time for DOM update
        setTimeout(() => window.initCanvas(), 100);
    }
}

function renderInstruments() {
    const items = [
        { name: "Mandri (Mandar)", type: "Percussion", desc: "Waist-tied drum played with rhythmic 'bol' syllables.", step: "1. Tie around waist. 2. Use palms for 'Tha' and 'Dhin'." },
        { name: "Tutari", type: "Wind", desc: "Long brass trumpet used in tribal greetings.", step: "Blow with tight lips to produce sharp alert sound." },
        { name: "Gungun", type: "String/Local", desc: "Local bamboo-based sonic instrument.", step: "Pluck the bamboo string while keeping it near ear." }
    ];

    return items.map(m => `
        <div class="glass-card mb-2">
            <div style="display: flex; gap: 1rem; align-items: center;">
                 <i class="fas fa-music" style="font-size: 2rem; color: var(--secondary);"></i>
                 <div>
                    <h3>${m.name}</h3>
                    <p style="font-size: 0.8rem; color: var(--text-muted);">${m.type}</p>
                 </div>
            </div>
            <p class="mt-1" style="font-size: 0.85rem;">${m.desc}</p>
            <div class="steps mt-1" style="background: rgba(0,0,0,0.1); padding: 0.5rem; border-radius: 10px;">
                <p style="font-size: 0.8rem; font-weight: 700;">How to play:</p>
                <p style="font-size: 0.75rem;">${m.step}</p>
            </div>
            <button class="add-btn mt-1" onclick="alert('Playing simulation audio...')"><i class="fas fa-play"></i> Listen Sound</button>
        </div>
    `).join('');
}

function renderDance() {
    return `
        <div class="dance-hub">
            <div class="glass-card mb-2">
                <h3><i class="fas fa-mask"></i> Gaur Dance (Bison Horn)</h3>
                <p style="font-size: 0.75rem; margin-bottom: 10px;">Master the rhythm to unlock professional certifications.</p>
                <div class="rhythm-master glass-card p-3 center" style="background: rgba(0,0,0,0.4); border-radius: 15px;">
                    <p style="font-size: 0.8rem; color: var(--secondary);">LEVEL: TRADITIONAL MASTER</p>
                    <div id="rhythm-visual" style="height: 10px; width: 100%; background: #222; margin: 15px 0; border-radius: 5px; position: relative; overflow: hidden;">
                        <div id="rhythm-indicator" style="position: absolute; height: 100%; width: 20px; background: var(--accent); left: 0;"></div>
                    </div>
                    <button class="add-btn btn-sm" id="dance-rhythm-btn" onclick="startDanceRhythm()">Tap to Beat</button>
                    <p id="rhythm-status" style="font-size: 0.6rem; margin-top: 10px; opacity: 0.6;">Ready...</p>
                </div>
                <div class="video-placeholder mt-2" onclick="window.open('https://www.youtube.com/results?search_query=Bastar+Gaur+Dance+Performance')" style="height: 80px; background: rgba(0,0,0,0.5); border-radius: 15px; display: flex; align-items: center; justify-content: center; cursor: pointer;">
                    <i class="fas fa-play-circle" style="font-size: 2rem; color: #fff;"></i>
                    <span style="font-size: 0.7rem; margin-left: 10px;">Watch Academy Video</span>
                </div>
            </div>
        </div>
    `;
}

window.startDanceRhythm = () => {
    const indicator = document.getElementById('rhythm-indicator');
    const status = document.getElementById('rhythm-status');
    const btn = document.getElementById('dance-rhythm-btn');

    btn.disabled = true;
    status.innerText = "FOLLOW THE MANDAR BEAT!";

    let left = 0;
    let speed = 5;
    const interval = setInterval(() => {
        left += speed;
        if (left >= 100 || left <= 0) speed = -speed;
        indicator.style.left = left + '%';
    }, 50);

    btn.onclick = () => {
        clearInterval(interval);
        if (left > 40 && left < 60) {
            status.innerHTML = "<span style='color: var(--success); font-weight: bold;'>PERFECT BEAT!</span> +25 Culture Points";
            if (window.speakAdvanced) speakAdvanced("लाजवाब! आपकी लय बिलकुल सही है।");
        } else {
            status.innerHTML = "<span style='color: var(--accent);'>MISS!</span> Try again.";
        }
        setTimeout(() => {
            btn.disabled = false;
            btn.onclick = startDanceRhythm;
        }, 1500);
    };
}

function renderCraft() {
    return `
        <div class="craft-hub mt-1">
            <div class="glass-card mb-2">
                <h3><i class="fas fa-pencil-alt"></i> Bastar Art Drawing</h3>
                <p style="font-size: 0.8rem; margin-bottom: 10px;">Practice traditional tribal motifs below.</p>
                <div class="drawing-container glass-card" style="background: white; border-radius: 15px; overflow: hidden; height: 300px; position: relative;">
                    <canvas id="tribal-canvas" style="width: 100%; height: 100%; cursor: crosshair; touch-action: none;"></canvas>
                    <div class="canvas-tools" style="position: absolute; bottom: 10px; left: 10px; display: flex; gap: 5px;">
                        <button class="btn-sm" onclick="clearCanvas()" style="background: var(--dark); color: white; border: none; padding: 5px 10px; border-radius: 5px;">Clear</button>
                        <button class="btn-sm" onclick="setStroke('black')" style="background: #000; width: 25px; height: 25px; border-radius: 50%; border: 2px solid #ccc;"></button>
                        <button class="btn-sm" onclick="setStroke('red')" style="background: #e74c3c; width: 25px; height: 25px; border-radius: 50%; border: 2px solid #ccc;"></button>
                    </div>
                </div>
                <button class="add-btn mt-1" style="width: 100%;" onclick="alert('Saving masterpiece to Citizen Gallery...')">Save Art</button>
            </div>
            <div class="glass-card mb-2">
                <h3><i class="fas fa-drum"></i> Rhythmic Sound Pad</h3>
                <div class="sound-grid" style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px;">
                    <div class="glass-card center p-2" onclick="playSound('mandar')"><i class="fas fa-drum"></i><p style="font-size: 0.6rem;">Mandar</p></div>
                    <div class="glass-card center p-2" onclick="playSound('tutari')"><i class="fas fa-bullhorn"></i><p style="font-size: 0.6rem;">Tutari</p></div>
                    <div class="glass-card center p-2" onclick="playSound('payal')"><i class="fas fa-bell"></i><p style="font-size: 0.6rem;">Payal</p></div>
                </div>
            </div>
        </div>
    `;
}

// Logic for Drawing Pad
window.initCanvas = () => {
    const canvas = document.getElementById('tribal-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    let drawing = false;
    ctx.strokeStyle = "black";
    ctx.lineWidth = 3;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';

    const start = (e) => { drawing = true; draw(e); };
    const end = () => { drawing = false; ctx.beginPath(); };
    const draw = (e) => {
        if (!drawing) return;
        const rect = canvas.getBoundingClientRect();
        const x = (e.clientX || e.touches[0].clientX) - rect.left;
        const y = (e.clientY || e.touches[0].clientY) - rect.top;

        ctx.lineTo(x, y);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(x, y);
    };

    canvas.addEventListener('mousedown', start);
    canvas.addEventListener('mousemove', draw);
    canvas.addEventListener('mouseup', end);
    canvas.addEventListener('touchstart', (e) => { e.preventDefault(); start(e); });
    canvas.addEventListener('touchmove', (e) => { e.preventDefault(); draw(e); });
    canvas.addEventListener('touchend', end);

    window.clearCanvas = () => ctx.clearRect(0, 0, canvas.width, canvas.height);
    window.setStroke = (color) => ctx.strokeStyle = color;
};

window.playSound = (type) => {
    const frequencies = { mandar: 150, tutari: 800, payal: 1500 };
    const freq = frequencies[type] || 440;

    if (window.AudioContext || window.webkitAudioContext) {
        const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();

        osc.connect(gain);
        gain.connect(audioCtx.destination);

        osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
        gain.gain.setValueAtTime(0.2, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.5);

        osc.start();
        osc.stop(audioCtx.currentTime + 0.5);
    }
}
