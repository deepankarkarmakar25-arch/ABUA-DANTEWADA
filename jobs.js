// jobs.js - LinkedIn-cloned Jobs & Schemes for ABUA DANTEWADA
function initJobs(container) {
    container.innerHTML = `
        <div class="module-view jobs-view animate-in">
            <img src="file:///C:/Users/windows%2010/.gemini/antigravity/brain/9af7f78e-dc6a-486b-afe5-998969f7a31f/jobs_premium_bg_1772199834036.png" class="parallax-bg" alt="Jobs Background">
            <div class="linkedin-header glass-card">
                <button class="back-link" onclick="switchView('home')"><i class="fas fa-arrow-left"></i> Home</button>
                <div class="search-bar-full mt-1">
                    <i class="fas fa-search"></i>
                    <input type="text" placeholder="Search jobs, skills, companies...">
                </div>
            </div>

            <div class="jobs-tabs mt-1">
                <button class="tab-btn active">Feed</button>
                <button class="tab-btn">Jobs</button>
                <button class="tab-btn">My Network</button>
            </div>

            <div class="jobs-feed mt-2" id="jobs-content">
                <div class="job-post glass-card mb-2">
                    <div class="post-header">
                        <div class="company-logo"><i class="fas fa-building"></i></div>
                        <div class="post-meta">
                            <h4>CG Vyapam Alerts</h4>
                            <p>Govt of Chhattisgarh • 2h ago</p>
                        </div>
                    </div>
                    <div class="post-body mt-1">
                        <p>Applications open for 500+ Hostel Superintendent posts. Minimum eligibility: 12th Pass.</p>
                        <button class="apply-btn mt-1 btn-primary">Apply on Official Site</button>
                    </div>
                </div>

                <div class="job-post glass-card mb-2">
                    <div class="post-header">
                        <div class="company-logo"><i class="fas fa-code"></i></div>
                        <div class="post-meta">
                            <h4>NavGurukul Recruitment</h4>
                            <p>Geedam Campus • 1d ago</p>
                        </div>
                    </div>
                    <div class="post-body mt-1">
                        <p>Hiring Coding Mentors for our new batch. Experience in Python/JS required.</p>
                        <button class="apply-btn mt-1">View Details</button>
                    </div>
                </div>

                <div class="job-post glass-card mb-2" onclick="showJobAnalysis('Citizen Marriage')">
                    <!-- ... -->
                    <div class="post-body mt-1">
                         <p>Register now for the mega community marriage event scheduled for next month.</p>
                         <button class="apply-btn mt-1">Smart Apply</button>
                    </div>
                </div>
            </div>
            
            <div id="job-analysis-area" class="mt-1"></div>
            <div class="fab-post" onclick="startJobMatcher()"><i class="fas fa-magic"></i> AI Match</div>
        </div>
    `;
}

window.showJobAnalysis = (title) => {
    const area = document.getElementById('job-analysis-area');
    area.innerHTML = `
        <div class="glass-card animate-in p-3" style="border-left: 4px solid var(--accent);">
            <h4 style="color: var(--accent);">AI Career Guide</h4>
            <p style="font-size: 0.8rem; margin-top: 5px;">Analysis for "${title}": Your profile suggests a high suitability for this social coordination role.</p>
            <button class="add-btn btn-sm mt-1" onclick="this.parentElement.remove()">Dismiss</button>
        </div>
    `;
}

window.startJobMatcher = () => {
    const feed = document.getElementById('jobs-content');
    feed.innerHTML = `
        <div class="glass-card p-3 animate-in center">
            <h3>AI Talent Scout</h3>
            <p style="font-size: 0.8rem; margin-bottom: 20px;">Which sector interests you most?</p>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; width: 100%;">
                <button class="glass-card p-2" onclick="initJobs(document.getElementById('module-body'))">Technical</button>
                <button class="glass-card p-2" onclick="initJobs(document.getElementById('module-body'))">Administrative</button>
            </div>
        </div>
    `;
}
