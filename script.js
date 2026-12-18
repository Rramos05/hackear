
let attempts = 0;
let blocked = 0;

function log(message) {
    const logs = document.getElementById("logs");
    const p = document.createElement("p");

    p.textContent = "> " + message;
    logs.appendChild(p);
    logs.scrollTop = logs.scrollHeight;
}

function simulate() {
    attempts++;
    blocked++;

    document.getElementById("attempts").textContent = attempts;
    document.getElementById("blocked").textContent = blocked;

    log("Tentativa simulada detectada!");
    log("Firewall bloqueou o acesso fictício.");
}

function checkPassword() {
    const password = document.getElementById("password").value;
    const result = document.getElementById("result");

    if (password === "HACKER2026") {
        result.textContent = "ACESSO LIBERADO!";
        result.style.color = "#00ff88";
        log("Desafio concluído!");
    } else {
        result.textContent = "ACESSO NEGADO!";
        result.style.color = "red";
        log("Senha incorreta.");
    }
}
