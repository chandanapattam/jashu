
let current = 0;

let questions = [
    "Who fights more? 😂",
    "Who is more naughty? 😜",
    "Who eats more chocolates? 🍫",
    "Who gets angry quickly? 😡",
    "Who cares more? ❤️",
    "Who is the best partner in crime? 😎"
];

function startGame() {
    current = 0;
    document.getElementById("result").innerHTML = "";
    showQuestion();
}

function showQuestion() {
    if (current < questions.length) {

        document.getElementById("level").innerHTML =
        "LEVEL " + (current + 1);

        document.getElementById("question").innerHTML =
        questions[current];

        document.getElementById("buttons").innerHTML =
        '<button onclick="answer(\'Chandana\')">Chandana 👧</button>' +
        '<button onclick="answer(\'Jashu\')">Jashu 👦</button>';

    } else {
        finishGame();
    }
}

function answer(name) {

    document.getElementById("result").innerHTML =
    name + " is the answer! ❤️";

    current++;

    document.getElementById("buttons").innerHTML =
    '<button onclick="showQuestion()">NEXT ➡️</button>';
}

function finishGame() {

    document.getElementById("level").innerHTML =
    "🏆 GAME COMPLETED!";

    document.getElementById("question").innerHTML =
    "Chandana ❤️ Jashu";

    document.getElementById("buttons").innerHTML =
    '<button onclick="startGame()">PLAY AGAIN 🔄</button>';

    document.getElementById("result").innerHTML =
    "Forever Brother & Sister Bond! 💕<br>" +
    "Endless Memories Together! 🥰";
}
