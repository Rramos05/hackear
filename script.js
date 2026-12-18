
let attempts = 0;
let blocked = 0;
let score = 1000;
let hintsUsed = 0;
let completed = false;

// Código do desafio representado por caracteres numéricos.
// É uma simulação educacional, não proteção real.
const secretCode = [79, 82, 73, 79, 78, 55, 57]
    .map(n => String.fromCharCode(n))
    .join("");

const logs = document.getElementById("logs");

function log(message, color = "#00ff9c") {
    const p = document.createElement("p");
    p.textContent = "> " + message;
    p.style.color = color;
    logs.appendChild(p);
    logs.scrollTop = logs.scrollHeight;
}

function updateStats() {
    document.getElementById("attempts").textContent = attempts;
    document.getElementById("blocked").textContent = blocked;
    document.getElementById("score").textContent = score;
}

function checkPassword() {
    if (completed) return;

    const input = document.getElementById("password");
    const result = document.getElementById("result");

    const value = input.value.trim().toUpperCase();

    if (!value) {
        result.textContent = "DIGITE UM CÓDIGO!";
        result.style.color = "#ffcf64";
        return;
    }

    attempts++;

    if (value === secretCode) {
        completed = true;

        result.textContent = "✓ ACESSO AUTORIZADO! DESAFIO CONCLUÍDO.";
        result.style.color = "#00ff9c";

        log("Código correto detectado!", "#00ff9c");
        log("Participante concluiu o desafio!", "#00ff9c");

        document.querySelector(".lock").textContent = "✓";
        document.querySelector(".lock").style.color = "#00ff9c";

        document.getElementById("accessButton").textContent =
            "DESAFIO CONCLUÍDO";

        input.disabled = true;
        document.getElementById("accessButton").disabled = true;

    } else {
        blocked++;
        score = Math.max(0, score - 50);

        result.textContent = "✕ CÓDIGO INCORRETO!";
        result.style.color = "#ff3155";

        log("Tentativa incorreta registrada!", "#ff3155");
        log("Acesso fictício negado.", "#ff3155");
    }

    updateStats();
    input.value = "";
}

function showHint() {
    if (completed) return;

    hintsUsed++;
    score = Math.max(0, score - 100);

    const hints = [
        "A primeira parte tem 5 letras e começa com O.",
        "A segunda parte é o número de dias da semana.",
        "A terceira parte é o resultado de 3 x 3."
    ];

    const hintElement = document.getElementById("hint");

    if (hintsUsed <= 3) {
        hintElement.textContent =
            "DICA " + hintsUsed + ": " + hints[hintsUsed - 1];

        log("Uma dica foi solicitada.", "#ffcf64");
    } else {
        hintElement.textContent =
            "Você já desbloqueou todas as dicas.";
    }

    updateStats();
}

document.getElementById("password")
    .addEventListener("keydown", function(event) {
        if (event.key === "Enter") {
            checkPassword();
        }
    });

log("BLACKOUT SECURITY SYSTEM carregado.");
log("Desafio de autenticação iniciado.");
log("Aguardando tentativa do participante.");
