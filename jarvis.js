// Cipher text: huruf acak lalu kebuka satu-satu
const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&<>/{}";
function decode(el) {
  const text = el.dataset.text;
  let step = 0;
  const timer = setInterval(() => {
    el.textContent = [...text].map((c, i) =>
      c === " " || i < step ? c : chars[Math.floor(Math.random() * chars.length)]).join("");
    step += 0.4;
    if (step >= text.length + 0.4) clearInterval(timer);
  }, 45);
}
const ciphers = document.querySelectorAll(".cipher");
ciphers.forEach(el => { el.dataset.text = el.textContent; });
const runCipher = () => ciphers.forEach(decode);
runCipher();
document.querySelector(".welcome").addEventListener("mouseenter", runCipher);

// Galeri orbit: ikut foto yang aktif (diatur cobascript.js)
const ring = document.querySelector(".slider-track");
const photos = [...ring.querySelectorAll("img")];
const globe = ring.querySelector(".globe");
let angle = 0;
photos.forEach((p, i) => p.style.setProperty("--i", i));
function turn() {
  const i = photos.findIndex(p => p.classList.contains("active"));
  const target = -i * 45;
  angle += ((target - angle) % 360 + 540) % 360 - 180;  // muter lewat jalan terdekat
  ring.style.transform = `translateZ(calc(var(--r) * -1)) rotateY(${angle}deg)`;
  globe.style.transform = `rotateY(${-angle}deg)`;
}
new MutationObserver(turn).observe(document.querySelector(".photo-counter"), { childList: true });
turn();