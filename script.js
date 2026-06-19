/* =========================
   1. TYPING ANIMATION (IMPROVED)
========================= */

const texts = [
    "Software Developer",
    "Web Developer",
    "Problem Solver",
    "Computer Science Engineer"
];

let count = 0;
let index = 0;
let currentText = "";
let letter = "";

(function type(){

    if(count === texts.length){
        count = 0;
    }

    currentText = texts[count];
    letter = currentText.slice(0, ++index);

    document.getElementById("typing").textContent = letter;

    if(letter.length === currentText.length){

        count++;

        index = 0;

        setTimeout(type, 1500);
    }
    else{

        setTimeout(type, 100);
    }

})();


/* =========================
   2. SMOOTH SCROLL (ENHANCED)
========================= */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();

    const target = document.querySelector(this.getAttribute("href"));

    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
  });
});


/* =========================
   3. MOBILE MENU TOGGLE (SAFE)
========================= */

const toggleBtn = document.getElementById("toggle");
const menu = document.getElementById("menu");

if (toggleBtn && menu) {
  toggleBtn.addEventListener("click", () => {
    menu.classList.toggle("active");
  });
}


/* =========================
   4. SCROLL REVEAL (INTERSECTION OBSERVER)
========================= */

const revealElements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("active");
    }
  });
}, {
  threshold: 0.15
});

revealElements.forEach(el => observer.observe(el));


/* =========================
   5. NAVBAR ACTIVE LINK (SCROLL SPY)
========================= */

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
  let currentSection = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    if (window.scrollY >= sectionTop) {
      currentSection = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === "#" + currentSection) {
      link.classList.add("active");
    }
  });
});


/* =========================
   6. SCROLL PROGRESS BAR
========================= */

const progressBar = document.getElementById("progress-bar");

window.addEventListener("scroll", () => {
  if (!progressBar) return;

  const scrollTop = document.documentElement.scrollTop;
  const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;

  const progress = (scrollTop / scrollHeight) * 100;
  progressBar.style.width = progress + "%";
});


/* =========================
   7. SCROLL TO TOP BUTTON
========================= */

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {
  if (!topBtn) return;

  topBtn.style.display = window.scrollY > 400 ? "block" : "none";
});

if (topBtn) {
  topBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}


/* =========================
   8. GSAP HERO ANIMATION (IF LOADED)
========================= */

if (typeof gsap !== "undefined") {
  gsap.from(".hero-text", {
    duration: 1.2,
    y: 60,
    opacity: 0,
    ease: "power4.out"
  });

  gsap.from(".navbar", {
    duration: 1,
    y: -50,
    opacity: 0,
    delay: 0.2
  });
}


/* =========================
   9. PERFORMANCE: REDUCE REPETITIVE WORK
========================= */

// throttle scroll events (simple optimization)
let ticking = false;

window.addEventListener("scroll", () => {
  if (!ticking) {
    window.requestAnimationFrame(() => {
      ticking = false;
    });
    ticking = true;
  }
});