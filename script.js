
const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

// Substitution alphabet: A -> Q, B -> W, C -> E, etc.
const substitutionAlphabet = "QWERTYUIOPASDFGHJKLZXCVBNM";

// Pigpen-style symbols.
const pigpenSymbols = [
  "┌", "┬", "┐", "├", "┼", "┤", "└", "┴", "┘",
  "┌•", "┬•", "┐•", "├•", "┼•", "┤•", "└•", "┴•", "┘•",
  "◸", "◹", "◿", "◺", "◸•", "◹•", "◿•", "◺•"
];

const levels = [
  {
    title: "Santa's Secret Message",
    type: "Caesar Cipher — Shift 13",
    message: "SANTA NEEDS YOUR HELP"
  },
  {
    title: "The Elves' Secret Alphabet",
    type: "Substitution Cipher",
    message: "THE PRESENTS ARE MISSING",
    showSubstitutionKey: false
  },
  {
    title: "A Message from the Workshop",
    type: "Binary to ASCII",
    message: "THE REINDEER KNOW THE WAY"
  },
  {
    title: "The North Pole's Ancient Seal",
    type: "Pigpen Cipher",
    message: "CHRISTMAS MAGIC IS REAL",
    showPigpenKey: false
  },
  {
    title: "The Final Christmas Secret",
    type: "Image Metadata",
    message: "CHRISTMAS SPIRIT",
    finalImage: true
  }
];

let currentLevel = 0;
let completed = false;

// ---------- CIPHER FUNCTIONS ----------

function caesarEncrypt(message, shift = 13) {
  return message.toUpperCase().split("").map(char => {
    const index = alphabet.indexOf(char);

    if (index === -1) return char;

    return alphabet[(index + shift) % 26];
  }).join("");
}

function substitutionEncrypt(message) {
  return message.toUpperCase().split("").map(char => {
    const index = alphabet.indexOf(char);

    if (index === -1) return char;

    return substitutionAlphabet[index];
  }).join("");
}

function binaryEncrypt(message) {
  return message.split("").map(char => {
    return char.charCodeAt(0).toString(2).padStart(8, "0");
  }).join(" ");
}

function pigpenEncrypt(message) {
  return message.toUpperCase().split("").map(char => {
    const index = alphabet.indexOf(char);

    if (index === -1) return char;

    return pigpenSymbols[index];
  }).join(" ");
}

function normalizeAnswer(answer) {
  return answer.trim().toUpperCase().replace(/\s+/g, " ");
}

function encryptMessage(level) {
  if (level.type.startsWith("Caesar")) {
    return caesarEncrypt(level.message, 13);
  }

  if (level.type.startsWith("Substitution")) {
    return substitutionEncrypt(level.message);
  }

  if (level.type.startsWith("Binary")) {
    return binaryEncrypt(level.message);
  }

  if (level.type.startsWith("Pigpen")) {
    return pigpenEncrypt(level.message);
  }

  return "LOOK BEYOND THE CHRISTMAS PICTURE";
}

// ---------- REFERENCE KEYS ----------

function createReferenceKey() {
  const container = document.getElementById("reference");
  const level = levels[currentLevel];

  container.innerHTML = "";
  container.classList.add("hidden");

  if (level.showSubstitutionKey) {
    container.classList.remove("hidden");

    container.innerHTML = `
      <p class="reference-title">ELVES' SECRET ALPHABET</p>
      <p>Original: &nbsp; ABCDEFGHIJKLMNOPQRSTUVWXYZ</p>
      <p>Secret: &nbsp;&nbsp; ${substitutionAlphabet}</p>
    `;
  }

  if (level.showPigpenKey) {
    container.classList.remove("hidden");

    const title = document.createElement("p");
    title.className = "reference-title";
    title.textContent = "NORTH POLE SYMBOL KEY";
    container.appendChild(title);

    const grid = document.createElement("div");
    grid.className = "reference-grid";

    alphabet.split("").forEach((letter, index) => {
      const cell = document.createElement("div");
      cell.className = "key-cell";

      const symbol = document.createElement("span");
      symbol.className = "key-symbol";
      symbol.textContent = pigpenSymbols[index];

      const label = document.createElement("span");
      label.textContent = letter;

      cell.append(symbol, label);
      grid.appendChild(cell);
    });

    container.appendChild(grid);
  }
}

// ---------- FINAL IMAGE WITH METADATA ----------

function createFinalImage() {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg"
         width="600" height="400" viewBox="0 0 600 400">
      <metadata>
        North Pole Mystery Clue.
        Secret answer: CHRISTMAS SPIRIT.
      </metadata>

      <rect width="600" height="400" fill="#081b14"/>

      <circle cx="480" cy="75" r="42" fill="#f5d58b"/>

      <g fill="#ffffff">
        <circle cx="90" cy="65" r="3"/>
        <circle cx="190" cy="110" r="3"/>
        <circle cx="330" cy="55" r="3"/>
        <circle cx="420" cy="145" r="3"/>
        <circle cx="540" cy="190" r="3"/>
        <circle cx="140" cy="185" r="3"/>
      </g>

      <g fill="#174b32">
        <path d="M0 330 L90 190 L180 330 Z"/>
        <path d="M100 330 L230 150 L360 330 Z"/>
        <path d="M300 330 L450 165 L600 330 Z"/>
      </g>

      <g fill="#a8293c">
        <circle cx="90" cy="265" r="7"/>
        <circle cx="230" cy="230" r="7"/>
        <circle cx="450" cy="260" r="7"/>
        <circle cx="390" cy="300" r="7"/>
      </g>

      <g transform="translate(300 255)">
        <rect x="-9" y="-100" width="18" height="30"
              rx="5" fill="#8b5a2b"/>
        <path d="M0 -100 L-90 -20 L90 -20 Z" fill="#17633c"/>
        <path d="M0 -70 L-115 35 L115 35 Z" fill="#17633c"/>
        <path d="M0 -35 L-140 85 L140 85 Z" fill="#17633c"/>
        <rect x="-12" y="85" width="24" height="35" fill="#80502f"/>

        <circle cx="-60" cy="-20" r="9" fill="#d9ad55"/>
        <circle cx="55" cy="10" r="9" fill="#a8293c"/>
        <circle cx="-20" cy="50" r="9" fill="#d9ad55"/>
        <circle cx="80" cy="55" r="9" fill="#a8293c"/>
        <path d="M0 -112 L-12 -90 L12 -90 Z" fill="#f5d58b"/>
      </g>

      <text x="300" y="385" text-anchor="middle"
            font-family="monospace" font-size="19"
            fill="#f5d58b">THE MAGIC OF CHRISTMAS</text>
    </svg>
  `;

  const blob = new Blob([svg], {
    type: "image/svg+xml"
  });

  const url = URL.createObjectURL(blob);

  document.getElementById("finalImage").src = url;
}

// ---------- LEVEL DISPLAY ----------

function loadLevel() {
  const level = levels[currentLevel];

  completed = false;

  document.getElementById("levelLabel").textContent =
    `CHALLENGE ${currentLevel + 1}`;

  document.getElementById("progressLabel").textContent =
    `${currentLevel + 1} / ${levels.length}`;

  document.getElementById("progressBar").style.width =
    `${((currentLevel + 1) / levels.length) * 100}%`;

  document.getElementById("levelTitle").textContent =
    level.title;

  document.getElementById("encryptedMessage").textContent =
    encryptMessage(level);

  document.getElementById("answerInput").value = "";
  document.getElementById("answerInput").disabled = false;

  document.getElementById("submitButton").disabled = false;
  document.getElementById("submitButton").textContent =
    "UNLOCK THE CLUE";

  document.getElementById("feedback").textContent = "";

  document.getElementById("imageArea").classList.toggle(
    "hidden",
    !level.finalImage
  );

  createReferenceKey();

  if (level.finalImage) {
    createFinalImage();
  }

  document.getElementById("answerInput").focus();
}

// ---------- ANSWER CHECKING ----------

document.getElementById("answerForm").addEventListener(
  "submit",
  function(event) {
    event.preventDefault();

    if (completed) {
      advanceLevel();
      return;
    }

    const answer = normalizeAnswer(
      document.getElementById("answerInput").value
    );

    const correctAnswer = normalizeAnswer(
      levels[currentLevel].message
    );

    const feedback = document.getElementById("feedback");

    if (answer === correctAnswer) {
      completed = true;

      feedback.textContent =
        "🎄 CORRECT! YOU'VE SAVED CHRISTMAS!";

      feedback.style.color = "#f5d58b";

      document.getElementById("answerInput").disabled = true;

      document.getElementById("submitButton").textContent =
        currentLevel === levels.length - 1
          ? "CLAIM YOUR CHRISTMAS VICTORY"
          : "UNLOCK NEXT CHALLENGE";
    } else {
      feedback.textContent =
        "❄ NOT QUITE! THE NORTH POLE NEEDS YOU.";

      feedback.style.color = "#ff7777";
    }
  }
);

// ---------- PROGRESSION AND VICTORY ----------

function advanceLevel() {
  if (!completed) return;

  if (currentLevel < levels.length - 1) {
    currentLevel++;
    loadLevel();
  } else {
    showVictoryScreen();
  }
}

function showVictoryScreen() {
  document.querySelector(".game").innerHTML = `
    <header class="header">
      <p class="eyebrow">A MESSAGE FROM THE NORTH POLE</p>
      <h1>CHRISTMAS SAVED 🎄</h1>
      <p class="subtitle">
        You successfully solved all five Christmas challenges!
      </p>
    </header>

    <section class="puzzle">
      <h2>MASTER CODEBREAKER</h2>

      <p>
        You've decoded Santa's secret message, uncovered the elves'
        alphabet, translated the binary transmission, and cracked
        the ancient North Pole symbols.
      </p>

      <p>
        Thanks to you, Christmas magic is safe!
      </p>

      <p>
        Bring Mr. Pinto-Shaw your Chromebook, still on this page,
        to claim your Christmas prize!
      </p>

      <h1>🎁 ❄ 🎄</h1>
    </section>
  `;
}

// Begin!
loadLevel();
