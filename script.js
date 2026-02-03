// Question Bank
const questions = [
    {
        question: "Which language runs in a web browser?",
        options: ["Java", "C", "Python", "JavaScript"],
        correct: 3
    },
    {
        question: "What does CSS stand for?",
        options: [
            "Central Style Sheets",
            "Cascading Style Sheets",
            "Cascading Simple Sheets",
            "Cars SUVs Sailboats"
        ],
        correct: 1
    },
    {
        question: "What does HTML stand for?",
        options: [
            "Hypertext Markup Language",
            "Hypertext Markdown Language",
            "Hyperloop Machine Language",
            "Helicopters Terminals Motorboats Lamborghinis"
        ],
        correct: 0
    },
    {
        question: "What year was JavaScript launched?",
        options: ["1996", "1995", "1994", "none of the above"],
        correct: 1
    },
    {
        question: "Which is the most popular CSS framework?",
        options: ["Tailwind", "Bootstrap", "Bulma", "Sass"],
        correct: 1
    }
];

// App State
let currentQuestionIndex = 0;
let score = 0;
let timeLeft = 30;
let timerId = null;
let userAnswers = new Array(questions.length).fill(null);

// DOM Elements
const heroSection = document.getElementById('hero');
const quizSection = document.getElementById('quiz');
const resultsSection = document.getElementById('results');

const startBtn = document.getElementById('start-btn');
const nextBtn = document.getElementById('next-btn');
const prevBtn = document.getElementById('prev-btn');
const restartBtn = document.getElementById('restart-btn');
const homeBtn = document.getElementById('home-btn');

const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const currentQSpan = document.getElementById('current-q');
const totalQSpan = document.getElementById('total-q');
const progressBarFill = document.getElementById('progress-bar-fill');

const timerText = document.getElementById('timer-text');
const timerProgress = document.getElementById('timer-progress');

const finalScore = document.getElementById('final-score');
const correctCount = document.getElementById('correct-count');
const accuracyPercent = document.getElementById('accuracy-percent');
const resultAnimation = document.getElementById('result-animation');

// Initialize
totalQSpan.textContent = questions.length;

// Event Listeners
startBtn.addEventListener('click', startQuiz);
nextBtn.addEventListener('click', () => {
    if (currentQuestionIndex < questions.length - 1) {
        currentQuestionIndex++;
        loadQuestion();
    } else {
        showResults();
    }
});
prevBtn.addEventListener('click', () => {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        loadQuestion();
    }
});
restartBtn.addEventListener('click', startQuiz);
homeBtn.addEventListener('click', () => {
    resultsSection.classList.remove('active');
    heroSection.classList.add('active');
});

// Shortcuts
window.addEventListener('keydown', (e) => {
    if (quizSection.classList.contains('active')) {
        const key = parseInt(e.key);
        if (key >= 1 && key <= 4) {
            selectOption(key - 1);
        } else if (e.key === 'Enter') {
            nextBtn.click();
        } else if (e.key === 'ArrowLeft') {
            prevBtn.click();
        }
    }
});

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    userAnswers.fill(null);
    
    heroSection.classList.remove('active');
    resultsSection.classList.remove('active');
    quizSection.classList.add('active');
    
    loadQuestion();
    startTimer();
}

function loadQuestion() {
    const question = questions[currentQuestionIndex];
    questionText.textContent = question.question;
    currentQSpan.textContent = currentQuestionIndex + 1;
    
    // Update progress bar
    const progress = ((currentQuestionIndex + 1) / questions.length) * 100;
    progressBarFill.style.width = `${progress}%`;
    
    // Update buttons
    prevBtn.disabled = currentQuestionIndex === 0;
    nextBtn.textContent = currentQuestionIndex === questions.length - 1 ? 'Finish' : 'Next';
    
    // Render options
    optionsContainer.innerHTML = '';
    question.options.forEach((option, index) => {
        const optionElement = document.createElement('div');
        optionElement.className = `option ${userAnswers[currentQuestionIndex] === index ? 'selected' : ''}`;
        optionElement.innerHTML = `
            <div class="option-indicator">${index + 1}</div>
            <span class="option-text">${option}</span>
        `;
        optionElement.addEventListener('click', () => selectOption(index));
        optionsContainer.appendChild(optionElement);
    });
}

function selectOption(index) {
    userAnswers[currentQuestionIndex] = index;
    
    // Refresh options UI
    const options = optionsContainer.querySelectorAll('.option');
    options.forEach((opt, i) => {
        if (i === index) opt.classList.add('selected');
        else opt.classList.remove('selected');
    });
}

function startTimer() {
    if (timerId) clearInterval(timerId);
    timeLeft = 30;
    updateTimerUI();
    
    timerId = setInterval(() => {
        timeLeft--;
        updateTimerUI();
        
        if (timeLeft <= 0) {
            clearInterval(timerId);
            timeLeft = 0;
            updateTimerUI();
            // Automatically show results or move to next if timed out? 
            // Let's just finish the quiz for simplicity or give more time per question.
            // For now, let's just stop at 0.
            showResults();
        }
    }, 1000);
}

function updateTimerUI() {
    timerText.textContent = timeLeft;
    const offset = 283 - (283 * timeLeft) / 30;
    timerProgress.style.strokeDashoffset = offset;
    
    if (timeLeft <= 5) {
        timerProgress.style.stroke = '#ef4444'; // Red for warning
    } else {
        timerProgress.style.stroke = '#6366f1';
    }
}

function calculateScore() {
    let correctIdx = 0;
    questions.forEach((q, i) => {
        if (userAnswers[i] === q.correct) {
            correctIdx++;
        }
    });
    return correctIdx;
}

function showResults() {
    clearInterval(timerId);
    quizSection.classList.remove('active');
    resultsSection.classList.add('active');
    
    const correctCountVal = calculateScore();
    const totalPoints = correctCountVal * 100;
    const accuracy = (correctCountVal / questions.length) * 100;
    
    finalScore.textContent = totalPoints;
    correctCount.textContent = `${correctCountVal} / ${questions.length}`;
    accuracyPercent.textContent = `${Math.round(accuracy)}%`;
    
    // Result feedback
    if (accuracy >= 80) {
        resultAnimation.innerHTML = '🏆';
        resultAnimation.style.color = '#f59e0b';
    } else if (accuracy >= 50) {
        resultAnimation.innerHTML = '⭐';
        resultAnimation.style.color = '#6366f1';
    } else {
        resultAnimation.innerHTML = '💪';
        resultAnimation.style.color = '#94a3b8';
    }
}
