/* ============================================================
   EMANUELE BIANCHI — PORTFOLIO v3.0
   Tema, menu mobile, animazioni, filtri, contatti
   ============================================================ */

const PORTFOLIO_VERSION = "Portfolio v3.0";
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Tema chiaro / scuro ---------- */
const themeButton = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("theme");
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

function applyTheme(dark) {
  document.body.classList.toggle("dark-mode", dark);
  if (themeButton) {
    themeButton.innerHTML = dark
      ? '<i class="fa-solid fa-sun" aria-hidden="true"></i>'
      : '<i class="fa-solid fa-moon" aria-hidden="true"></i>';
    themeButton.setAttribute("aria-label", dark ? "Passa al tema chiaro" : "Passa al tema scuro");
    themeButton.title = dark ? "Tema chiaro" : "Tema scuro";
  }
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", dark ? "#040b18" : "#071426");
}

applyTheme(savedTheme ? savedTheme === "dark" : prefersDark);

if (themeButton) {
  themeButton.addEventListener("click", () => {
    const dark = !document.body.classList.contains("dark-mode");
    applyTheme(dark);
    localStorage.setItem("theme", dark ? "dark" : "light");
  });
}

/* ---------- Menu mobile ---------- */
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {
  const closeMenu = () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.innerHTML = '<i class="fa-solid fa-bars" aria-hidden="true"></i>';
  };
  menuToggle.addEventListener("click", () => {
    const open = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.innerHTML = open
      ? '<i class="fa-solid fa-xmark" aria-hidden="true"></i>'
      : '<i class="fa-solid fa-bars" aria-hidden="true"></i>';
  });
  mainNav.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
  document.addEventListener("click", (event) => {
    if (mainNav.classList.contains("open") &&
        !mainNav.contains(event.target) &&
        !menuToggle.contains(event.target)) {
      closeMenu();
    }
  });
}

/* ---------- Link attivo nella navigazione ---------- */
const currentPage = window.location.pathname.split("/").pop() || "index.html";
document.querySelectorAll(".main-nav a, .project-menu a").forEach((link) => {
  const target = (link.getAttribute("href") || "").split("/").pop();
  const isHome = currentPage === "" && target === "index.html";
  if (target === currentPage || isHome) {
    link.classList.add("active");
    link.setAttribute("aria-current", "page");
  }
});

/* ---------- Header, progresso scroll, torna su ---------- */
const header = document.querySelector(".site-header");
const progress = document.querySelector(".scroll-progress");

const topButton = document.createElement("button");
topButton.className = "top-button";
topButton.setAttribute("aria-label", "Torna all'inizio della pagina");
topButton.innerHTML = '<i class="fa-solid fa-arrow-up" aria-hidden="true"></i>';
document.body.appendChild(topButton);
topButton.addEventListener("click", () =>
  window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" })
);

function onScroll() {
  const y = window.scrollY;
  if (header) header.classList.toggle("scrolled", y > 12);
  topButton.classList.toggle("visible", y > 500);
  if (progress) {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = (max > 0 ? (y / max) * 100 : 0) + "%";
  }
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* ---------- Animazioni all'ingresso ---------- */
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !reducedMotion) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          observer.unobserve(entry.target);
          setTimeout(() => entry.target.style.removeProperty("--d"), 1400);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  revealItems.forEach((item, index) => {
    item.style.setProperty("--d", `${(index % 4) * 0.09}s`);
    observer.observe(item);
  });
} else {
  revealItems.forEach((item) => item.classList.add("in"));
}

/* ---------- Effetto macchina da scrivere (hero) ---------- */
const typedEl = document.querySelector(".typed");
if (typedEl) {
  const words = [
    "siti web moderni",
    "strumenti digitali utili",
    "giochi interattivi",
    "soluzioni per l'oratorio",
    "programmi in C e Python"
  ];
  if (reducedMotion) {
    typedEl.textContent = words[0];
  } else {
    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;
    const tick = () => {
      const word = words[wordIndex];
      charIndex += deleting ? -1 : 1;
      typedEl.textContent = word.slice(0, charIndex);
      let delay = deleting ? 42 : 82;
      if (!deleting && charIndex === word.length) {
        delay = 2100;
        deleting = true;
      } else if (deleting && charIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        delay = 380;
      }
      setTimeout(tick, delay);
    };
    tick();
  }
}

/* ---------- Contatori statistiche ---------- */
const counters = document.querySelectorAll("[data-count]");
if (counters.length) {
  const animateCounter = (el) => {
    const target = Number(el.dataset.count);
    if (reducedMotion) {
      el.textContent = target;
      return;
    }
    const start = performance.now();
    const duration = 1300;
    const step = (now) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = Math.round(target * eased);
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );
  counters.forEach((el) => counterObserver.observe(el));
}

/* ---------- Tilt 3D sulla finestra di codice ---------- */
const tiltEl = document.querySelector("[data-tilt]");
if (tiltEl && !reducedMotion && window.matchMedia("(pointer: fine)").matches) {
  const parent = tiltEl.parentElement;
  parent.addEventListener("mousemove", (event) => {
    const rect = parent.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    tiltEl.style.transform = `rotateY(${x * 9}deg) rotateX(${-y * 9}deg)`;
  });
  parent.addEventListener("mouseleave", () => {
    tiltEl.style.transform = "";
  });
}

/* ---------- Filtro progetti ---------- */
const filterButtons = document.querySelectorAll(".filter-btn");
const filterCards = document.querySelectorAll("[data-category]");
if (filterButtons.length && filterCards.length) {
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filterButtons.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-pressed", "false");
      });
      button.classList.add("active");
      button.setAttribute("aria-pressed", "true");
      const filter = button.dataset.filter;
      filterCards.forEach((card) => {
        const show = filter === "tutti" || card.dataset.category === filter;
        card.classList.toggle("hide", !show);
        if (show) card.classList.add("in");
      });
    });
  });
}

/* ---------- Copia email ---------- */
document.querySelectorAll("[data-copy]").forEach((button) => {
  button.addEventListener("click", async () => {
    const original = button.innerHTML;
    try {
      await navigator.clipboard.writeText(button.dataset.copy);
      button.innerHTML = '<i class="fa-solid fa-check" aria-hidden="true"></i> Copiata!';
    } catch {
      button.innerHTML = '<i class="fa-solid fa-envelope" aria-hidden="true"></i> ' + button.dataset.copy;
    }
    setTimeout(() => { button.innerHTML = original; }, 2200);
  });
});

/* ---------- Form contatti: apre l'app email ---------- */
const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.getElementById("cf-name").value.trim();
    const subject = document.getElementById("cf-subject").value.trim() || "Contatto dal portfolio";
    const message = document.getElementById("cf-message").value.trim();
    const body = `Ciao Emanuele,\n\n${message}\n\n— ${name}`;
    window.location.href =
      "mailto:emanuele.bianchi.dev@gmail.com" +
      `?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
}

/* ---------- Versione e anno automatici ---------- */
document.querySelectorAll(".versione").forEach((el) => {
  el.textContent = PORTFOLIO_VERSION;
});
document.querySelectorAll(".year").forEach((el) => {
  el.textContent = new Date().getFullYear();
});

console.log(`Portfolio Emanuele Bianchi ${PORTFOLIO_VERSION.replace("Portfolio ", "")} caricato correttamente`);
