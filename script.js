const chatEl = document.getElementById("chat");
const inputEl = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");
const typingIndicator = document.getElementById("typingIndicator");

// MESSAGE UI
function addMessage(text, role) {
  const div = document.createElement("div");
  div.className = `msg ${role}`;
  div.textContent = text;
  chatEl.appendChild(div);
  chatEl.scrollTop = chatEl.scrollHeight;
}

// TYPING
function showTyping() { typingIndicator.classList.remove("hidden"); }
function hideTyping() { typingIndicator.classList.add("hidden"); }

// SEND MESSAGE
async function sendMessage() {
  const text = inputEl.value.trim();
  if (!text) return;

  addMessage(text, "user");
  inputEl.value = "";

  showTyping();

  try {
    const res = await fetch("/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ user_message: text }),
    });

    const data = await res.json();
    setTimeout(() => {
      hideTyping();
      addMessage(data.reply || "I’m here with you.", "bot");
    }, 700);
  } catch {
    hideTyping();
    addMessage("Network error… but I'm right here.", "bot");
  }
}

sendBtn.onclick = sendMessage;
inputEl.addEventListener("keydown", (e) => {
  if (e.key === "Enter") sendMessage();
});

// MOOD TRACKING
const moodButtons = document.querySelectorAll(".mood");
const moodNote = document.getElementById("moodNote");
const saveMoodBtn = document.getElementById("saveMoodBtn");
const moodStatus = document.getElementById("moodStatus");

let selectedMood = null;

moodButtons.forEach((btn) => {
  btn.onclick = () => {
    selectedMood = btn.dataset.mood;
    moodButtons.forEach((b) => (b.style.outline = "none"));
    btn.style.outline = "2px solid #60a5fa";
  };
});

saveMoodBtn.onclick = async () => {
  if (!selectedMood) {
    moodStatus.textContent = "Pick a mood first!";
    return;
  }

  const res = await fetch("/mood", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      mood: selectedMood,
      note: moodNote.value || null,
    }),
  });

  const data = await res.json();
  moodStatus.textContent = "Mood saved ✔️";
  moodNote.value = "";
};

// BREATHING
const breathCircle = document.getElementById("breathCircle");
const breathInstruction = document.getElementById("breathInstruction");

let breathTimer = null;

const steps = [
  { action: "Inhale", seconds: 4, scale: 1.25 },
  { action: "Hold", seconds: 4, scale: 1 },
  { action: "Exhale", seconds: 4, scale: 0.85 },
];

function runBreathing() {
  let i = 0;

  function next() {
    const step = steps[i];

    breathInstruction.textContent = `${step.action} • ${step.seconds}s`;
    breathCircle.style.transform = `scale(${step.scale})`;

    let timeLeft = step.seconds;

    clearInterval(breathTimer);
    breathTimer = setInterval(() => {
      timeLeft--;
      breathInstruction.textContent = `${step.action} • ${timeLeft}s`;

      if (timeLeft <= 0) {
        clearInterval(breathTimer);
        i = (i + 1) % steps.length;
        next();
      }
    }, 1000);
  }

  next();
}

document.getElementById("startBreathBtn").onclick = runBreathing;
document.getElementById("stopBreathBtn").onclick = () => {
  clearInterval(breathTimer);
  breathInstruction.textContent = "Paused";
  breathCircle.style.transform = "scale(1)";
};
