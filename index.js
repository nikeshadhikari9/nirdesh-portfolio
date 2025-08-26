// Terminal lines for typewriter effect (after name)
const terminalLines = [
    "initializing portfolio...",
    "connecting to Kachankawal-2, Jhapa, Nepal...",
    "checking access...",
    "ACCESS GRANTED",
    "Entering the website...."
];

let userName = ""; // Will hold the entered name

function typePrompt(charIndex = 0) {
    const lineElem = document.getElementById("line1");
    const prompt = "guest@matrix:~$ Enter your name: ";
    if (charIndex < prompt.length) {
        lineElem.innerHTML =
            `<span style="color:#0f0">${prompt.slice(0, charIndex)}</span><span class="cli-cursor">|</span>`;
        setTimeout(() => typePrompt(charIndex + 1), 35);
    } else {
        // Show input box styled like CLI
        lineElem.innerHTML =
            `<span style="color:#0f0">${prompt}</span><input id="cli-input" type="text" maxlength="16" autofocus style="
                background: transparent;
                border: none;
                outline: none;
                color: #0f0;
                font-family: inherit;
                font-size: 1em;
                width: 120px;
            ">`;
        const input = document.getElementById("cli-input");
        input.focus();
        input.addEventListener("keydown", function (e) {
            if (e.key === "Enter" && input.value.trim()) {
                userName = input.value.trim();
                lineElem.innerHTML =
                    `<span style="color:#0f0">${prompt}</span>${userName}`;
                setTimeout(() => typeLine(2, 0), 400); // Start from line2
            }
        });
    }
}

function typeLine(lineIndex, charIndex = 0) {
    // lineIndex 1 is reserved for name input
    if (lineIndex - 2 >= terminalLines.length) {
        // All lines typed, show main content
        setTimeout(() => {
            document.getElementById("loading").style.display = "none";
            document.getElementById("matrixCanvas").style.display = "block";
            document.getElementById("content").style.display = "block";
            startMatrixRain();
        }, 600);
        return;
    }
    const lineId = `line${lineIndex}`;
    const lineElem = document.getElementById(lineId);
    const text = terminalLines[lineIndex - 2];
    const prompt = `${userName ? userName : "guest"}@matrix:~$ `;

    // Show blinking cursor only while typing
    if (charIndex < text.length) {
        lineElem.innerHTML =
            `<span style="color:#0f0">${prompt}</span>` +
            text.slice(0, charIndex) +
            `<span class="cli-cursor">|</span>`;
        setTimeout(() => typeLine(lineIndex, charIndex + 1), 35);
    } else {
        lineElem.innerHTML =
            `<span style="color:#0f0">${prompt}</span>` +
            text;
        setTimeout(() => typeLine(lineIndex + 1, 0), 400);
    }
}

// Start with name prompt
typePrompt();

// Matrix Rain: Professional (green only)
function startMatrixRain() {
    const canvas = document.getElementById("matrixCanvas");
    const ctx = canvas.getContext("2d");

    canvas.height = window.innerHeight;
    canvas.width = window.innerWidth;

    const letters = "01";
    const fontSize = 14;
    const columns = canvas.width / fontSize;

    const drops = [];
    for (let x = 0; x < columns; x++) drops[x] = 1;

    function draw() {
        ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.fillStyle = "#0f0";
        ctx.font = fontSize + "px monospace";
        for (let i = 0; i < drops.length; i++) {
            const text = letters.charAt(Math.floor(Math.random() * letters.length));
            ctx.fillText(text, i * fontSize, drops[i] * fontSize);

            if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                drops[i] = 0;
            }
            drops[i]++;
        }
    }

    setInterval(draw, 35);
}