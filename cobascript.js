
// ==================================
// 1. DARK MODE / LIGHT MODE
// ==================================

const toggle = document.getElementById("theme-toggle");

toggle.addEventListener("click", () => {
    document.body.classList.toggle("light");

    toggle.textContent =
        document.body.classList.contains("light") ? "🌙" : "☀️";
});


// ==================================
// 2. ANIMATED STARFIELD
// ==================================

const canvas = document.getElementById("starfield");
const ctx = canvas.getContext("2d");

let stars = [];
let meteors = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    stars = [];

    const amount = Math.min(
        Math.floor((canvas.width * canvas.height) / 1800),
        450
    );

    for (let i = 0; i < amount; i++) {
        stars.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            radius: Math.random() * 1.5 + 0.3,
            opacity: Math.random(),
            speed: Math.random() * 0.008 + 0.002,
            direction: Math.random() > 0.5 ? 1 : -1
        });
    }
}

function createMeteor() {
    if (meteors.length < 2 && Math.random() < 0.008) {
        meteors.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height * 0.5,
            length: Math.random() * 100 + 70,
            speed: Math.random() * 8 + 6,
            opacity: 1
        });
    }
}

function animateStars() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const isLight = document.body.classList.contains("light");

    // Draw stars
    stars.forEach(star => {
        star.opacity += star.speed * star.direction;

        if (star.opacity >= 1 || star.opacity <= 0.15) {
            star.direction *= -1;
        }

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);

        ctx.fillStyle = isLight
            ? `rgba(50, 90, 130, ${star.opacity * 0.5})`
            : `rgba(255, 255, 255, ${star.opacity})`;

        ctx.fill();
    });

    // Draw occasional shooting stars
    createMeteor();

    meteors.forEach((meteor, index) => {
        ctx.beginPath();

        ctx.moveTo(meteor.x, meteor.y);

        ctx.lineTo(
            meteor.x - meteor.length,
            meteor.y - meteor.length * 0.4
        );

        const gradient = ctx.createLinearGradient(
            meteor.x - meteor.length,
            meteor.y - meteor.length * 0.4,
            meteor.x,
            meteor.y
        );

        gradient.addColorStop(0, "transparent");
        gradient.addColorStop(1, `rgba(255,255,255,${meteor.opacity})`);

        ctx.strokeStyle = gradient;
        ctx.lineWidth = 2;
        ctx.stroke();

        meteor.x += meteor.speed;
        meteor.y += meteor.speed * 0.4;
        meteor.opacity -= 0.012;

        if (meteor.opacity <= 0 || meteor.x > canvas.width + 100) {
            meteors.splice(index, 1);
        }
    });

    requestAnimationFrame(animateStars);
}

resizeCanvas();
animateStars();

window.addEventListener("resize", resizeCanvas);


// ==================================
// 3. SCROLL REVEAL
// ==================================

const reveals = document.querySelectorAll(".reveal");

function revealOnScroll() {
    reveals.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;

        if (elementTop < window.innerHeight - 100) {
            element.classList.add("active");
        }
    });
}

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();


// ==================================
// 4. INTERACTIVE 3D FLIP GALLERY
// ==================================

const track = document.querySelector(".slider-track");
const slides = document.querySelectorAll(".slider-track img");

const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");

const dotsContainer = document.querySelector(".slider-dots");
const counter = document.querySelector(".photo-counter");

let currentIndex = 0;
let totalSlides = slides.length;
let isAnimating = false;


// CREATE DOTS

slides.forEach((slide, index) => {
    const dot = document.createElement("button");

    dot.classList.add("dot");
    dot.setAttribute("aria-label", `Go to photo ${index + 1}`);

    dot.addEventListener("click", () => {
        goToSlide(index);
    });

    dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll(".dot");


// UPDATE GALLERY

function goToSlide(index) {
    if (isAnimating || index === currentIndex) return;

    isAnimating = true;

    const oldSlide = slides[currentIndex];

    oldSlide.classList.remove("active");
    oldSlide.classList.add("exit");

    currentIndex = (index + totalSlides) % totalSlides;

    const newSlide = slides[currentIndex];

    newSlide.classList.remove("exit");

    // Trigger browser layout before applying animation
    void newSlide.offsetWidth;

    newSlide.classList.add("active");

    dots.forEach((dot, i) => {
        dot.classList.toggle("active", i === currentIndex);
    });

    counter.textContent =
        `${String(currentIndex + 1).padStart(2, "0")} / ${String(totalSlides).padStart(2, "0")}`;

    setTimeout(() => {
        oldSlide.classList.remove("exit");
        isAnimating = false;
    }, 800);
}


// NEXT / PREVIOUS

nextBtn.addEventListener("click", () => {
    goToSlide(currentIndex + 1);
});

prevBtn.addEventListener("click", () => {
    goToSlide(currentIndex - 1);
});


// INITIALIZE

slides[0].classList.add("active");
dots[0].classList.add("active");

counter.textContent = "01 / 08";


// ==================================
// 5. PHOTO LIGHTBOX
// ==================================

const lightbox = document.getElementById("lightbox");

const lightboxImage = lightbox.querySelector("img");
const lightboxCounter = document.querySelector(".lightbox-counter");

const lightboxClose = document.querySelector(".lightbox-close");
const lightboxNext = document.querySelector(".lightbox-next");
const lightboxPrev = document.querySelector(".lightbox-prev");


function updateLightbox() {
    lightboxImage.src = slides[currentIndex].src;
    lightboxImage.alt = slides[currentIndex].alt;

    lightboxCounter.textContent =
        `${String(currentIndex + 1).padStart(2, "0")} / ${String(totalSlides).padStart(2, "0")}`;
}


// Open enlarged photo

slides.forEach(slide => {
    slide.addEventListener("click", () => {
        if (isAnimating) return;

        lightbox.classList.add("show");
        updateLightbox();
    });
});


// Close lightbox

function closeLightbox() {
    lightbox.classList.remove("show");
}

lightboxClose.addEventListener("click", closeLightbox);


// Next and previous inside lightbox

lightboxNext.addEventListener("click", () => {
    goToSlide(currentIndex + 1);

    setTimeout(updateLightbox, 820);
});

lightboxPrev.addEventListener("click", () => {
    goToSlide(currentIndex - 1);

    setTimeout(updateLightbox, 820);
});


// Close when clicking background

lightbox.addEventListener("click", event => {
    if (event.target === lightbox) {
        closeLightbox();
    }
});


// Keyboard navigation

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeLightbox();
    }

    if (lightbox.classList.contains("show")) {
        if (event.key === "ArrowRight") {
            goToSlide(currentIndex + 1);
            setTimeout(updateLightbox, 820);
        }

        if (event.key === "ArrowLeft") {
            goToSlide(currentIndex - 1);
            setTimeout(updateLightbox, 820);
        }
    }
});

