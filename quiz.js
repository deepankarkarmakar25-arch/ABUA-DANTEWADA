// quiz.js - Quiz System
function renderQuiz(container, subject) {
    container.innerHTML = `
        <div class="quiz-container">
            <h3>${subject.toUpperCase()} Quiz</h3>
            <div class="quiz-q">1. What is the capital of Chhattisgarh?</div>
            <div class="quiz-options">
                <button class="opt">Bhilai</button>
                <button class="opt">Raipur</button>
                <button class="opt">Bilaspur</button>
                <button class="opt">Durg</button>
            </div>
            <div class="quiz-nav">
                <button id="quiz-next">Next Question</button>
            </div>
        </div>
    `;

    container.querySelectorAll('.opt').forEach(opt => {
        opt.addEventListener('click', () => {
            container.querySelectorAll('.opt').forEach(o => o.classList.remove('selected'));
            opt.classList.add('selected');
        });
    });
}
