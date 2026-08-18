const quizData = {
    "General Knowledge": [
        { q: "What is the capital of France?", answers: ["London", "Paris", "Berlin", "Madrid"], correct: 1 },
        { q: "Which planet is known as the Red Planet?", answers: ["Venus", "Mars", "Jupiter", "Saturn"], correct: 1 },
        { q: "What is the largest ocean?", answers: ["Atlantic", "Indian", "Pacific", "Arctic"], correct: 2 },
        { q: "How many continents are there?", answers: ["5", "6", "7", "8"], correct: 2 },
        { q: "What year did World War II end?", answers: ["1943", "1944", "1945", "1946"], correct: 2 },
        { q: "What is the chemical symbol for gold?", answers: ["Go", "Gd", "Au", "Ag"], correct: 2 },
        { q: "Which is the longest river?", answers: ["Amazon", "Nile", "Mississippi", "Yangtze"], correct: 1 },
        { q: "What is the speed of light?", answers: ["300,000 km/s", "150,000 km/s", "500,000 km/s", "100,000 km/s"], correct: 0 },
        { q: "How many bones are in the human body?", answers: ["196", "206", "216", "226"], correct: 1 },
        { q: "What is the smallest country?", answers: ["Monaco", "Vatican City", "San Marino", "Liechtenstein"], correct: 1 }
    ],
    "Science": [
        { q: "What gas do plants absorb?", answers: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"], correct: 2 },
        { q: "What is H2O?", answers: ["Hydrogen", "Water", "Oxygen", "Helium"], correct: 1 },
        { q: "What force keeps us on Earth?", answers: ["Magnetism", "Friction", "Gravity", "Inertia"], correct: 2 },
        { q: "What is the boiling point of water?", answers: ["90°C", "100°C", "110°C", "120°C"], correct: 1 },
        { q: "What is the powerhouse of the cell?", answers: ["Nucleus", "Ribosome", "Mitochondria", "Golgi Body"], correct: 2 },
        { q: "What planet is closest to the Sun?", answers: ["Venus", "Mercury", "Mars", "Earth"], correct: 1 },
        { q: "What element makes up most of the atmosphere?", answers: ["Oxygen", "Carbon", "Nitrogen", "Argon"], correct: 2 },
        { q: "How many legs does a spider have?", answers: ["6", "8", "10", "12"], correct: 1 },
        { q: "What is the hardest natural substance?", answers: ["Gold", "Iron", "Diamond", "Platinum"], correct: 2 },
        { q: "What type of animal is a dolphin?", answers: ["Fish", "Mammal", "Reptile", "Amphibian"], correct: 1 }
    ],
    "History": [
        { q: "In which year did the Titanic sink?", answers: ["1910", "1911", "1912", "1913"], correct: 2 },
        { q: "Who was the first president of the USA?", answers: ["Jefferson", "Washington", "Adams", "Lincoln"], correct: 1 },
        { q: "Which ancient civilization built the pyramids?", answers: ["Romans", "Greeks", "Egyptians", "Mayans"], correct: 2 },
        { q: "When did the Berlin Wall fall?", answers: ["1987", "1988", "1989", "1990"], correct: 2 },
        { q: "Who discovered America?", answers: ["Columbus", "Vespucci", "Cabot", "Drake"], correct: 0 },
        { q: "Which war was fought between 1939-1945?", answers: ["WWI", "WWII", "Cold War", "Korean War"], correct: 1 },
        { q: "Who wrote Romeo and Juliet?", answers: ["Dickens", "Shakespeare", "Austen", "Twain"], correct: 1 },
        { q: "What year did humans first land on the Moon?", answers: ["1967", "1968", "1969", "1970"], correct: 2 },
        { q: "Which empire was ruled by Genghis Khan?", answers: ["Roman", "Ottoman", "Mongol", "Persian"], correct: 2 },
        { q: "What was the Renaissance?", answers: ["War", "Art movement", "Religion", "Disease"], correct: 1 }
    ],
    "Technology": [
        { q: "What does HTML stand for?", answers: ["Hyper Text Markup Language", "High Tech Modern Language", "Home Tool Management Language", "Hyper Transfer Markup Language"], correct: 0 },
        { q: "Who co-founded Apple?", answers: ["Bill Gates", "Steve Jobs", "Mark Zuckerberg", "Jeff Bezos"], correct: 1 },
        { q: "What does CPU stand for?", answers: ["Central Process Unit", "Central Processing Unit", "Computer Personal Unit", "Central Program Utility"], correct: 1 },
        { q: "What year was the iPhone released?", answers: ["2005", "2006", "2007", "2008"], correct: 2 },
        { q: "What does USB stand for?", answers: ["Universal Serial Bus", "United System Bus", "Ultra Speed Bus", "Universal System Bus"], correct: 0 },
        { q: "Which language is used for web styling?", answers: ["HTML", "JavaScript", "CSS", "Python"], correct: 2 },
        { q: "What is the brain of a computer?", answers: ["RAM", "CPU", "GPU", "Hard Drive"], correct: 1 },
        { q: "What does WiFi stand for?", answers: ["Wireless Fidelity", "Wireless Finder", "Wide Fidelity", "Wired Function"], correct: 0 },
        { q: "Who founded Microsoft?", answers: ["Steve Jobs", "Bill Gates", "Larry Page", "Mark Zuckerberg"], correct: 1 },
        { q: "What is an API?", answers: ["Application Programming Interface", "Advanced Program Integration", "Application Process Interface", "Advanced Programming Input"], correct: 0 }
    ],
    "Geography": [
        { q: "What is the largest country by area?", answers: ["China", "USA", "Canada", "Russia"], correct: 3 },
        { q: "What is the capital of Japan?", answers: ["Seoul", "Beijing", "Tokyo", "Bangkok"], correct: 2 },
        { q: "Which continent is Egypt in?", answers: ["Asia", "Europe", "Africa", "South America"], correct: 2 },
        { q: "What is the deepest ocean?", answers: ["Atlantic", "Indian", "Pacific", "Arctic"], correct: 2 },
        { q: "Which country has the most people?", answers: ["India", "China", "USA", "Indonesia"], correct: 0 },
        { q: "What is the largest desert?", answers: ["Sahara", "Gobi", "Kalahari", "Antarctic"], correct: 3 },
        { q: "What is the tallest mountain?", answers: ["K2", "Kangchenjunga", "Mount Everest", "Lhotse"], correct: 2 },
        { q: "Which river flows through London?", answers: ["Seine", "Thames", "Danube", "Rhine"], correct: 1 },
        { q: "What is the capital of Australia?", answers: ["Sydney", "Melbourne", "Canberra", "Perth"], correct: 2 },
        { q: "How many countries are in Europe?", answers: ["33", "44", "50", "55"], correct: 2 }
    ]
};

let selectedCategory = "General Knowledge";
let currentQuestion = 0;
let score = 0;
let timer = null;
let timeLeft = 30;
let correctAnswers = 0;
let wrongAnswers = 0;
let highScores = JSON.parse(localStorage.getItem("quizHighScores") || "[]");
let questions = [];

function saveHighScores() {
    localStorage.setItem("quizHighScores", JSON.stringify(highScores));
}

function showScreen(screenId) {
    document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
    document.getElementById(screenId).classList.add("active");
}

function renderCategories() {
    const list = document.getElementById("categoryList");
    list.innerHTML = Object.keys(quizData).map(cat => `
        <button class="category-btn ${cat === selectedCategory ? 'selected' : ''}" data-category="${cat}">
            ${cat}
        </button>
    `).join("");

    list.querySelectorAll(".category-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            selectedCategory = btn.dataset.category;
            list.querySelectorAll(".category-btn").forEach(b => b.classList.remove("selected"));
            btn.classList.add("selected");
        });
    });
}

function startQuiz() {
    questions = [...quizData[selectedCategory]].sort(() => Math.random() - 0.5).slice(0, 10);
    currentQuestion = 0;
    score = 0;
    correctAnswers = 0;
    wrongAnswers = 0;
    document.getElementById("categoryBadge").textContent = selectedCategory;
    showScreen("quizScreen");
    loadQuestion();
}

function loadQuestion() {
    if (currentQuestion >= questions.length) {
        endQuiz();
        return;
    }

    const q = questions[currentQuestion];
    document.getElementById("questionCount").textContent = `${currentQuestion + 1}/${questions.length}`;
    document.getElementById("questionText").textContent = q.q;
    document.getElementById("currentScore").textContent = score;
    document.getElementById("progressFill").style.width = `${((currentQuestion + 1) / questions.length) * 100}%`;

    const answersList = document.getElementById("answersList");
    answersList.innerHTML = q.answers.map((answer, i) => `
        <button class="answer-btn" data-index="${i}">${answer}</button>
    `).join("");

    answersList.querySelectorAll(".answer-btn").forEach(btn => {
        btn.addEventListener("click", () => selectAnswer(parseInt(btn.dataset.index)));
    });

    startTimer();
}

function startTimer() {
    clearInterval(timer);
    timeLeft = 30;
    document.getElementById("timerValue").textContent = timeLeft;
    document.getElementById("timer").classList.remove("warning");

    timer = setInterval(() => {
        timeLeft--;
        document.getElementById("timerValue").textContent = timeLeft;

        if (timeLeft <= 10) {
            document.getElementById("timer").classList.add("warning");
        }

        if (timeLeft <= 0) {
            clearInterval(timer);
            timeUp();
        }
    }, 1000);
}

function timeUp() {
    wrongAnswers++;
    const q = questions[currentQuestion];
    const buttons = document.querySelectorAll(".answer-btn");
    buttons.forEach((btn, i) => {
        btn.disabled = true;
        if (i === q.correct) btn.classList.add("correct");
    });
    setTimeout(() => {
        currentQuestion++;
        loadQuestion();
    }, 1500);
}

function selectAnswer(index) {
    clearInterval(timer);
    const q = questions[currentQuestion];
    const buttons = document.querySelectorAll(".answer-btn");
    const isCorrect = index === q.correct;

    buttons.forEach((btn, i) => {
        btn.disabled = true;
        if (i === q.correct) btn.classList.add("correct");
        if (i === index && !isCorrect) btn.classList.add("wrong");
    });

    if (isCorrect) {
        correctAnswers++;
        score += Math.max(10, timeLeft * 2);
    } else {
        wrongAnswers++;
    }

    document.getElementById("currentScore").textContent = score;

    setTimeout(() => {
        currentQuestion++;
        loadQuestion();
    }, 1500);
}

function endQuiz() {
    clearInterval(timer);
    const accuracy = correctAnswers + wrongAnswers > 0 ? Math.round((correctAnswers / (correctAnswers + wrongAnswers)) * 100) : 0;

    document.getElementById("finalScore").textContent = score;
    document.getElementById("correctCount").textContent = correctAnswers;
    document.getElementById("wrongCount").textContent = wrongAnswers;
    document.getElementById("accuracy").textContent = accuracy + "%";

    if (accuracy >= 80) {
        document.getElementById("resultIcon").textContent = "🎉";
        document.getElementById("resultTitle").textContent = "Amazing!";
    } else if (accuracy >= 60) {
        document.getElementById("resultIcon").textContent = "👍";
        document.getElementById("resultTitle").textContent = "Good Job!";
    } else if (accuracy >= 40) {
        document.getElementById("resultIcon").textContent = "😊";
        document.getElementById("resultTitle").textContent = "Not Bad!";
    } else {
        document.getElementById("resultIcon").textContent = "💪";
        document.getElementById("resultTitle").textContent = "Keep Trying!";
    }

    highScores.push({
        score: score,
        category: selectedCategory,
        accuracy: accuracy,
        date: new Date().toISOString()
    });
    highScores.sort((a, b) => b.score - a.score);
    highScores = highScores.slice(0, 10);
    saveHighScores();

    renderHighScores();
    showScreen("resultScreen");
}

function renderHighScores() {
    const list = document.getElementById("highScoresList");
    if (highScores.length === 0) {
        list.innerHTML = "<p style='color:#999; text-align:center;'>No scores yet</p>";
        return;
    }

    list.innerHTML = highScores.map((hs, i) => `
        <div class="high-score-item">
            <span class="hs-rank">#${i + 1}</span>
            <span class="hs-score">${hs.score} pts</span>
            <span class="hs-date">${hs.category} · ${hs.accuracy}%</span>
        </div>
    `).join("");
}

// Event Listeners
document.getElementById("startBtn").addEventListener("click", startQuiz);
document.getElementById("playAgainBtn").addEventListener("click", startQuiz);
document.getElementById("homeBtn").addEventListener("click", () => showScreen("startScreen"));

// Initialize
renderCategories();
renderHighScores();
