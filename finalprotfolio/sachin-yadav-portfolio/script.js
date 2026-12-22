// Typing effect for the hero roles
const roles = ["CSE Student", "Full-Stack Developer", "AI Explorer", "Content Creator"];
const typed = document.getElementById("typed");
let roleIndex = 0, charIndex = roles[0].length, deleting = true;

function typeLoop() {
  const word = roles[roleIndex];
  if (deleting) {
    charIndex--;
    if (charIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  } else {
    charIndex++;
    if (charIndex === roles[roleIndex].length) {
      deleting = true;
      typed.textContent = roles[roleIndex];
      setTimeout(typeLoop, 1600);
      return;
    }
  }
  typed.textContent = roles[roleIndex].slice(0, charIndex);
  setTimeout(typeLoop, deleting ? 45 : 85);
}
setTimeout(typeLoop, 1600);

// Reveal sections on scroll
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add("visible");
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// Current year in footer
document.getElementById("year").textContent = new Date().getFullYear();

// Character action stage: plays 12 actions one by one, like a video
const actions = [
  ["01-waving.jpg", "Waving"], ["02-jumping.jpg", "Jumping"],
  ["03-studying.jpg", "Studying"], ["04-coding.jpg", "Coding"],
  ["05-playing.jpg", "Playing"], ["06-running.jpg", "Running"],
  ["07-dancing.jpg", "Dancing"], ["08-thinking.jpg", "Thinking"],
  ["09-sleeping.jpg", "Sleeping"], ["10-celebrating.jpg", "Celebrating"],
  ["11-thumbs-up.jpg", "Thumbs Up"], ["12-meditating.jpg", "Meditating"]
];
const stageImg = document.getElementById("stageImg");
const stageName = document.getElementById("stageName");
const stageCount = document.getElementById("stageCount");
const stageProgress = document.getElementById("stageProgress");
const stageDots = document.getElementById("stageDots");
const playPauseBtn = document.getElementById("playPause");
let actionIndex = 0, playing = true, actionTimer = null;
const ACTION_TIME = 1400;

actions.forEach((_, i) => {
  const dot = document.createElement("button");
  dot.type = "button";
  dot.setAttribute("aria-label", "Show action " + (i + 1));
  dot.addEventListener("click", () => { showAction(i); restartTimer(); });
  stageDots.appendChild(dot);
});
const dots = stageDots.querySelectorAll("button");

function showAction(i) {
  actionIndex = (i + actions.length) % actions.length;
  stageImg.src = "assets/actions/" + actions[actionIndex][0];
  stageImg.alt = "Cartoon character " + actions[actionIndex][1].toLowerCase();
  stageName.textContent = actions[actionIndex][1];
  stageCount.textContent = (actionIndex + 1) + " / " + actions.length;
  dots.forEach((d, j) => d.classList.toggle("active", j === actionIndex));
  stageImg.classList.remove("pop");
  void stageImg.offsetWidth;
  stageImg.classList.add("pop");
  stageProgress.classList.remove("run");
  void stageProgress.offsetWidth;
  if (playing) stageProgress.classList.add("run");
}
function restartTimer() {
  clearInterval(actionTimer);
  if (playing) actionTimer = setInterval(() => showAction(actionIndex + 1), ACTION_TIME);
}
document.getElementById("nextAction").addEventListener("click", () => { showAction(actionIndex + 1); restartTimer(); });
document.getElementById("prevAction").addEventListener("click", () => { showAction(actionIndex - 1); restartTimer(); });
playPauseBtn.addEventListener("click", () => {
  playing = !playing;
  playPauseBtn.textContent = playing ? "Pause" : "Play";
  showAction(actionIndex);
  restartTimer();
});
// Preload all action images so the video-like play is smooth
actions.forEach(([file]) => { const img = new Image(); img.src = "assets/actions/" + file; });
showAction(0);
restartTimer();

// Dark / light mode toggle (saved in browser)
const themeToggle = document.getElementById("themeToggle");
function setTheme(light) {
  document.body.classList.toggle("light", light);
  themeToggle.textContent = light ? "🌙 Dark" : "☀️ Light";
  try { localStorage.setItem("sachin-theme", light ? "light" : "dark"); } catch (e) {}
}
let savedTheme = null;
try { savedTheme = localStorage.getItem("sachin-theme"); } catch (e) {}
setTheme(savedTheme === "light");
themeToggle.addEventListener("click", () => setTheme(!document.body.classList.contains("light")));
