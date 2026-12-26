// Milky Way hitam-putih
const mw = document.getElementById("milkyway");
const m = mw.getContext("2d");
function drawMilkyWay() {
  const w = mw.width = innerWidth, h = mw.height = innerHeight;
  const len = Math.hypot(w, h);
  m.translate(w / 2, h / 2);
  m.rotate(-Math.atan2(h, w));
  const spread = () => (Math.random() + Math.random() + Math.random() - 1.5) * Math.min(w, h) * 0.22;
  for (let i = 0; i < 70; i++) {            // kabut
    const x = (Math.random() - .5) * len, y = spread(), r = 40 + Math.random() * 100;
    const g = m.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, "rgba(220,225,235,.055)");
    g.addColorStop(1, "transparent");
    m.fillStyle = g;
    m.fillRect(x - r, y - r, r * 2, r * 2);
  }
  for (let i = 0; i < 2200; i++) {          // debu bintang
    m.fillStyle = `rgba(255,255,255,${Math.random() * .7})`;
    m.fillRect((Math.random() - .5) * len, spread(), 1, 1);
  }
}
drawMilkyWay();
addEventListener("resize", drawMilkyWay);

// Judul animasi tiap kali masuk layar
const io = new IntersectionObserver(list =>
  list.forEach(e => e.target.classList.toggle("show", e.isIntersecting)));
document.querySelectorAll(".section h2").forEach(h => io.observe(h));