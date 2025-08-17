function showSection(sectionNumber) {
  let current = document.querySelector(".birthday-section:not(.hidden)");
  let next = document.getElementById("section" + sectionNumber);
  if (current) {
    current.classList.add("hidden");
  }
  if (next) {
    next.classList.remove("hidden");
    next.scrollIntoView({behavior: "smooth"});
  }
}

// ✅ Tombol WhatsApp sudah diperbaiki
document.getElementById("waButton").addEventListener("click", function(e) {
  e.preventDefault();
  let message = encodeURIComponent("Terima kasih atas ucapannya :)");
  let phone = "6283112473602"; // format internasional Indonesia
  window.open(`https://wa.me/${phone}?text=${message}`, "_blank");
});

// 🎊 Confetti Animation
const confettiCanvas = document.getElementById("confetti");
const ctx = confettiCanvas.getContext("2d");
let confettiPieces = [];

function resizeCanvas() {
  confettiCanvas.width = window.innerWidth;
  confettiCanvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

function createConfetti() {
  return {
    x: Math.random() * confettiCanvas.width,
    y: Math.random() * confettiCanvas.height - confettiCanvas.height,
    r: Math.random() * 6 + 4,
    d: Math.random() * 50,
    color: `hsl(${Math.random() * 360}, 100%, 50%)`,
    tilt: Math.random() * 10 - 10
  };
}

for (let i = 0; i < 150; i++) {
  confettiPieces.push(createConfetti());
}

function drawConfetti() {
  ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
  confettiPieces.forEach((p) => {
    ctx.beginPath();
    ctx.fillStyle = p.color;
    ctx.ellipse(p.x, p.y, p.r, p.r/2, p.tilt, 0, Math.PI * 2);
    ctx.fill();
  });
  updateConfetti();
  requestAnimationFrame(drawConfetti);
}

function updateConfetti() {
  confettiPieces.forEach((p) => {
    p.y += Math.cos(p.d) + 2 + p.r / 2;
    p.x += Math.sin(p.d);
    if (p.y > confettiCanvas.height) {
      p.x = Math.random() * confettiCanvas.width;
      p.y = -10;
    }
  });
}

drawConfetti();
