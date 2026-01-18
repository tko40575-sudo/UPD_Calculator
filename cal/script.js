// ===== DISPLAY & MEMORY =====
let display = document.getElementById("display");
let memory = 0;

// ===== WEB AUDIO BEEP =====
let audioContext;
function playSound() {
  if (!audioContext) audioContext = new (window.AudioContext || window.webkitAudioContext)();

  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();

  oscillator.type = "triangle"; // sound type
  oscillator.frequency.value = 600; // pitch
  oscillator.connect(gain);
  gain.connect(audioContext.destination);
  gain.gain.setValueAtTime(0.05, audioContext.currentTime); // volume

  oscillator.start();
  oscillator.stop(audioContext.currentTime + 0.03); // 30ms beep
}

// ===== BUTTON ACTION =====
function action(val) {
  playSound();

  if (val === "clear") {
    display.innerText = "";
    return;
  }

  if (val === "del") {
    display.innerText = display.innerText.slice(0, -1);
    return;
  }

  let last = display.innerText.slice(-1);
  if ("+-*/.".includes(last) && "+-*/.".includes(val)) return;

  display.innerText += val;
}

// ===== CALCULATE =====
function calculate() {
  playSound();
  try {
    let result = eval(display.innerText);
    saveHistory(display.innerText + " = " + result);
    display.innerText = result;
  } catch {
    display.innerText = "❌ Error";
  }
}

// ===== PERCENTAGE =====
function percent() {
  playSound();
  try {
    display.innerText = eval(display.innerText) / 100;
  } catch {
    display.innerText = "❌ Error";
  }
}

// ===== MEMORY RECALL =====
function memoryRecall() {
  playSound();
  display.innerText = memory;
}

// ===== SAVE HISTORY =====
function saveHistory(text) {
  let history = JSON.parse(localStorage.getItem("history")) || [];
  history.push(text);
  localStorage.setItem("history", JSON.stringify(history));
}

// ===== GO TO HISTORY =====
function goHistory() {
  window.location.href = "history.html";
}

// ===== KEYBOARD SUPPORT =====
document.addEventListener("keydown", (e) => {
  if ("0123456789+-*/.".includes(e.key)) action(e.key);
  if (e.key === "Enter") calculate();
  if (e.key === "Backspace") action("del");
  if (e.key === "Escape") action("clear");
});

// ===== GREETING ANIMATION (~1 MINUTE) =====
const greetingMessage = "Hi!_I’m_Tinoko 👋, welcome_to_my_ calculator!.";
const greetElement = document.getElementById("greet-text");
let index = 0;

// Total time ~60 seconds → 60000 ms / number of characters
const delay = 60000 / greetingMessage.length;

function typeGreeting() {
  if (index < greetingMessage.length) {
    greetElement.innerText += greetingMessage[index];
    index++;
    setTimeout(typeGreeting, delay);
  }
}

// Start animation after first user interaction (needed for Web Audio API)
document.addEventListener("click", () => {
  if (index === 0) typeGreeting();
}, { once: true });
