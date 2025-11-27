// Words List
const words = [
    { word: "apple", category: "Fruit" },
    { word: "car", category: "Vehicle" },
    { word: "house", category: "Object" },
    { word: "dog", category: "Animal" },
    { word: "tree", category: "Nature" }
];

let score = 0;
let timeLeft = 60;
let timerInterval;

// Canvas Setup
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

canvas.width = canvas.offsetWidth;
canvas.height = canvas.offsetHeight;

let drawing = false;
let history = []; // For undo

// Pick a word
function newRound() {
    let random = words[Math.floor(Math.random() * words.length)];
    selectedWord = random.word;
    hidden = selectedWord.replace(/./g, "_");

    document.getElementById("hiddenWord").textContent = hidden;
    document.getElementById("category").textContent = random.category;
    document.getElementById("result").textContent = "";
    document.getElementById("hint").textContent = "";
    document.getElementById("guessInput").value = "";

    clearCanvas();
    history = [];

    resetTimer();
}

// Timer
function resetTimer() {
    clearInterval(timerInterval);
    timeLeft = 60;
    document.getElementById("timer").textContent = timeLeft;

    timerInterval = setInterval(() => {
        timeLeft--;
        document.getElementById("timer").textContent = timeLeft;

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            document.getElementById("result").textContent =
                "⏳ Time's up! Word was: " + selectedWord;
            setTimeout(newRound, 3000);
        }
    }, 1000);
}

// Guess check
function checkGuess() {
    let guess = document.getElementById("guessInput").value.toLowerCase();
    if (guess === selectedWord) {
        document.getElementById("result").textContent = "Correct! 🎉";

        score += 10;
        document.getElementById("score").textContent = score;

        clearInterval(timerInterval);
        setTimeout(newRound, 2000);
    } else {
        document.getElementById("result").textContent = "❌ Wrong guess!";
    }
}

// Hint
function showHint() {
    document.getElementById("hint").textContent =
        "Hint: Starts with " + selectedWord[0].toUpperCase();
}

// Reveal word
function showWord() {
    document.getElementById("hiddenWord").textContent = selectedWord;
}

// Canvas Drawing
canvas.addEventListener("mousedown", () => {
    drawing = true;
    saveState();
});
canvas.addEventListener("mouseup", () => drawing = false);
canvas.addEventListener("mousemove", draw);

function draw(e) {
    if (!drawing) return;

    let x = e.offsetX;
    let y = e.offsetY;

    ctx.fillStyle = document.getElementById("colorPicker").value;
    ctx.beginPath();
    ctx.arc(x, y, document.getElementById("brushSize").value, 0, Math.PI * 2);
    ctx.fill();
}

// Save Canvas State for Undo
function saveState() {
    history.push(canvas.toDataURL());
}

// Undo
function undo() {
    if (history.length > 0) {
        let restore = history.pop();
        let img = new Image();
        img.src = restore;
        img.onload = () => {
            clearCanvas();
            ctx.drawImage(img, 0, 0);
        };
    }
}

function clearCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
}

// Start game
newRound();
