/* stars */
const starContainer = document.querySelector(".stars");
for (let i = 0; i < 80; i++) {
  const star = document.createElement("div");
  star.className = "star";
  star.style.top = Math.random() * 60 + "%";
  star.style.left = Math.random() * 100 + "%";
  star.style.animationDuration = (2 + Math.random() * 4) + "s";
  star.style.animationDelay = (Math.random() * 5) + "s";
  starContainer.appendChild(star);
}

/* windows */
document.querySelectorAll(".building").forEach(b => {
  const count = 3 + Math.floor(Math.random() * 4);
  for (let i = 0; i < count; i++) {
    const w = document.createElement("div");
    w.className = "window";
    w.style.top = (10 + Math.random() * 60) + "%";
    w.style.left = (Math.random() * 80) + "%";
    if (Math.random() > 0.5) {
      w.style.animation = `windowFlicker ${3 + Math.random()*5}s ease-in-out infinite`;
    }
    b.appendChild(w);
  }
});

/* navigation */
const buttons = document.querySelectorAll(".nav button");
const scenes = document.querySelectorAll(".scene");

function showScene(name) {
  scenes.forEach(s => {
    s.classList.toggle("active", s.classList.contains(name));
  });
}

buttons.forEach(btn => {
  btn.onclick = () => showScene(btn.dataset.scene);
});

showScene("night");