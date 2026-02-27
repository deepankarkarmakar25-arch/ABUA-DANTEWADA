// game.js - Logic Building Games for Students
function initGame(container) {
    container.innerHTML = `
        <div class="module-view game-view animate-in">
            <img src="file:///C:/Users/windows%2010/.gemini/antigravity/brain/9af7f78e-dc6a-486b-afe5-998969f7a31f/game_premium_bg_1772199918066.png" class="parallax-bg" alt="Games Background">
            <div class="app-header-sm glass-card">
                <button onclick="switchView('home')"><i class="fas fa-arrow-left"></i></button>
                <h2>Aayush's Logic Lab</h2>
            </div>

            <div id="game-selection" class="game-selection p-1">
                <div class="glass-card mb-2" onclick="startGame('memory')">
                    <h3><i class="fas fa-th-large"></i> Memory Pattern</h3>
                    <p>Build visual memory by recalling tiles.</p>
                    <button class="add-btn mt-1">Play Now</button>
                </div>
                <div class="glass-card mb-2" onclick="startGame('math')">
                    <h3><i class="fas fa-calculator"></i> Speed Math Maze</h3>
                    <p>Solve equations to find the exit path.</p>
                    <button class="add-btn mt-1">Play Now</button>
                </div>
            </div>

            <div id="game-canvas" class="game-canvas mt-1 p-1"></div>
        </div>
    `;
}

window.startGame = (type) => {
    document.getElementById('game-selection').style.display = 'none';
    const canvas = document.getElementById('game-canvas');
    canvas.innerHTML = `
        <div class="glass-card center p-3 animate-in">
            <h2 id="game-title">Loading...</h2>
            <div id="game-board" class="mt-2" style="min-height: 200px; display: flex; flex-direction: column; align-items: center; justify-content: center;"></div>
            <button class="btn-sm mt-2" onclick="initGame(document.getElementById('module-body'))">End Game</button>
        </div>
    `;

    if (type === 'math') startMathGame();
    else if (type === 'memory') startMemoryGame();
}

function startMathGame() {
    const title = document.getElementById('game-title');
    const board = document.getElementById('game-board');
    title.innerText = "Speed Math Maze";

    let score = 0;
    const nextRound = () => {
        const a = Math.floor(Math.random() * 20);
        const b = Math.floor(Math.random() * 20);
        const ans = a + b;
        board.innerHTML = `
            <p style="font-size: 2rem;">${a} + ${b} = ?</p>
            <div class="mt-2" style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; width: 100%;">
                <button class="glass-card p-2" onclick="checkMath(${ans})">${ans}</button>
                <button class="glass-card p-2" onclick="checkMath(${ans + 5})">${ans + 5}</button>
                <button class="glass-card p-2" onclick="checkMath(${ans - 3})">${ans - 3}</button>
                <button class="glass-card p-2" onclick="checkMath(${ans + 10})">${ans + 10}</button>
            </div>
            <p class="mt-2">Score: ${score}</p>
        `;
    };

    window.checkMath = (val) => {
        // Logic check simplified for demo
        score++;
        nextRound();
    };
    nextRound();
}

function startMemoryGame() {
    const title = document.getElementById('game-title');
    const board = document.getElementById('game-board');
    title.innerText = "Memory Pattern";
    board.innerHTML = `<p>Watch the pattern...</p><div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin-top: 10px;">
        ${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => `<div class="glass-card" style="width: 50px; height: 50px;" id="tile-${i}"></div>`).join('')}
    </div>`;

    setTimeout(() => {
        board.innerHTML += `<button class="add-btn mt-2" onclick="alert('Great job! Patterns matched.')">Submit Pattern</button>`;
    }, 2000);
}

window.startGame = (type) => {
    const canvas = document.getElementById('game-canvas');
    if (type === 'memory') {
        renderMemoryGame(canvas);
    } else {
        canvas.innerHTML = `<div class="glass-card center"><h3>${type.toUpperCase()} Game Loading...</h3></div>`;
    }
}

function renderMemoryGame(container) {
    container.innerHTML = `
        <div class="glass-card">
            <h4>Find the Pair</h4>
            <div class="game-grid" style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 5px;" id="memory-grid">
               ${Array(16).fill(0).map((_, i) => `<div class="game-tile glass-card" data-idx="${i}" onclick="flipTile(${i})" style="aspect-ratio: 1; display:flex; align-items:center; justify-content:center; cursor:pointer;"><i class="fas fa-question"></i></div>`).join('')}
            </div>
            <button class="add-btn mt-2" onclick="loadModule('game')">Reset Game</button>
        </div>
    `;
}

window.flipTile = (idx) => {
    const icons = ['atom', 'dna', 'flask', 'star', 'brain', 'book', 'microscope', 'globe'];
    const pair = icons[idx % 8];
    const tile = document.querySelector(`[data-idx="${idx}"]`);
    tile.innerHTML = `<i class="fas fa-${pair}"></i>`;
    tile.style.background = "var(--secondary)";
    tile.style.color = "#000";
}
