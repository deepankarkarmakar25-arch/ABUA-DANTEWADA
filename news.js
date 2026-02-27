// news.js - Daily News Hub with Dainik Bhaskar & Others
function initNews(container) {
    container.innerHTML = `
        <div class="module-view news-view animate-in">
            <img src="file:///C:/Users/windows%2010/.gemini/antigravity/brain/9af7f78e-dc6a-486b-afe5-998969f7a31f/news_premium_bg_1772199897466.png" class="parallax-bg" alt="News Background">
            <div class="app-header-sm glass-card">
                <button onclick="switchView('home')"><i class="fas fa-arrow-left"></i></button>
                <h2>Daily Dantewada News</h2>
                <button><i class="fas fa-sync"></i></button>
            </div>

            <div class="news-sources mt-1 scroll-x">
                <button class="h-pill active">Dainik Bhaskar</button>
                <button class="h-pill" onclick="window.open('https://www.haribhoomi.com/chhattisgarh')">Hari Bhoomi</button>
                <button class="h-pill" onclick="window.open('https://zeenews.india.com/hindi/india/chhattisgarh')">Z News</button>
            </div>

            <div class="news-list mt-2" id="news-feed">
                <div class="news-card glass-card mb-2" onclick="analyzeNews('IT Hub')">
                    <span class="tag">Breaking</span>
                    <h3>Dantewada to get new IT Hub in Geedam.</h3>
                    <p>Administrative approvals granted for 50-acre land...</p>
                    <div class="news-footer mt-1">
                        <span>Source: Dainik Bhaskar</span>
                        <button class="btn-sm">Smart Analysis</button>
                    </div>
                </div>
                <div class="news-card glass-card mb-2" onclick="analyzeNews('Madai')">
                    <span class="tag" style="background: #e74c3c;">Live</span>
                    <h3>Madai Mela concludes with tribal dance performance.</h3>
                    <p>Thousands gathered from neighboring villages...</p>
                    <div class="news-footer mt-1">
                        <span>Source: Hari Bhoomi</span>
                        <button class="btn-sm">Smart Analysis</button>
                    </div>
                </div>
            </div>
            <div id="news-analysis-box" class="mt-1"></div>
        </div>
    `;
}

window.analyzeNews = (topic) => {
    const area = document.getElementById('news-analysis-box');
    area.innerHTML = `
        <div class="glass-card animate-in p-3" style="border-left: 4px solid var(--secondary);">
            <h4 style="color: var(--secondary);"><i class="fas fa-brain"></i> AI Semantic Analysis</h4>
            <p style="font-size: 0.8rem; margin-top: 5px;">Analysis for "${topic}": This event indicates a significant shift towards ${topic === 'IT Hub' ? 'technological growth and employment' : 'cultural preservation and tourism'} in the Bastar region.</p>
            <button class="add-btn btn-sm mt-1" onclick="this.parentElement.remove()">Dismiss</button>
        </div>
    `;
    if (window.speakAdvanced) speakAdvanced(`एआई ${topic} पर आधारित खबर का विश्लेषण कर रहा है।`);
}
