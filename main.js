// ========================================
// PORTFOLIO — INTERACTIONS
// ========================================

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// ---- Scroll-progress bar ----
const scrollBar = document.querySelector(".scroll-progress__bar");
if (scrollBar) {
  window.addEventListener("scroll", () => {
    const h = document.documentElement;
    const pct = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
    scrollBar.style.width = pct + "%";
  }, { passive: true });
}

// ---- Hero parallax (eyebrow + name) ----
const heroEyebrow = document.querySelector(".hero__eyebrow");
const heroName = document.querySelector(".hero__name");
if (heroEyebrow && heroName) {
  window.addEventListener("scroll", () => {
    const y = Math.min(window.scrollY, 600);
    heroEyebrow.style.transform = `translateY(${y * 0.15}px)`;
    heroName.style.transform = `translateY(${y * 0.08}px)`;
  }, { passive: true });
}

// ---- Capabilities progress fill on scroll-in ----
const capItems = document.querySelectorAll(".cap__item");
const capObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        capObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.3 }
);
capItems.forEach((item) => {
  const bar = document.createElement("div");
  bar.className = "cap__progress";
  item.appendChild(bar);
  capObserver.observe(item);
});

// ---- Text-mask reveal for section titles ----
const sectionTitles = document.querySelectorAll(".section__title");
sectionTitles.forEach((t) => t.classList.add("text-mask"));
const maskObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        maskObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.2 }
);
sectionTitles.forEach((t) => maskObserver.observe(t));

// ---- Custom cursor ----
const cursor = document.querySelector(".cursor");
if (cursor && window.matchMedia("(pointer: fine)").matches) {
  const dot = cursor.querySelector(".cursor__dot");
  let mx = 0, my = 0;
  let cx = 0, cy = 0;

  document.addEventListener("mousemove", (e) => {
    mx = e.clientX;
    my = e.clientY;
  });

  // Smooth follow with lerp
  function animateCursor() {
    cx += (mx - cx) * 0.15;
    cy += (my - cy) * 0.15;
    dot.style.transform = `translate(${cx - 6}px, ${cy - 6}px)`;
    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  // Hover state on interactive elements
  const hoverTargets = document.querySelectorAll("a, button, .magnetic, .cap__item, .contact__item");
  hoverTargets.forEach((el) => {
    el.addEventListener("mouseenter", () => cursor.classList.add("is-hover"));
    el.addEventListener("mouseleave", () => cursor.classList.remove("is-hover"));
  });
}

// ---- Magnetic buttons ----
const magneticEls = document.querySelectorAll(".magnetic");
magneticEls.forEach((el) => {
  el.addEventListener("mousemove", (e) => {
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    el.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
  });

  el.addEventListener("mouseleave", () => {
    el.style.transform = "translate(0, 0)";
    el.style.transition = "transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)";
    setTimeout(() => { el.style.transition = ""; }, 500);
  });
});

// ---- Scroll reveal with stagger ----
const reveals = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const siblings = [...el.parentElement.querySelectorAll(":scope > .reveal")];
        const idx = siblings.indexOf(el);
        el.style.setProperty("--delay", `${idx * 0.1}s`);
        el.classList.add("revealed");
        revealObserver.unobserve(el);
      }
    });
  },
  { threshold: 0.1, rootMargin: "0px 0px -60px 0px" }
);
reveals.forEach((r) => revealObserver.observe(r));

// ---- Active nav on scroll ----
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav__links a");
const nav = document.getElementById("nav");

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach((l) =>
          l.classList.toggle("active", l.getAttribute("href") === `#${id}`)
        );
      }
    });
  },
  { rootMargin: "-40% 0px -55% 0px" }
);
sections.forEach((s) => sectionObserver.observe(s));

// ---- Nav scroll style ----
let lastScroll = 0;
window.addEventListener("scroll", () => {
  const y = window.scrollY;
  nav.classList.toggle("is-scrolled", y > 60);
  lastScroll = y;
}, { passive: true });

// ---- Mobile menu toggle ----
const menuBtn = document.getElementById("menuBtn");
const navLinksContainer = document.querySelector(".nav__links");

if (menuBtn) {
  menuBtn.addEventListener("click", () => {
    menuBtn.classList.toggle("is-open");
    navLinksContainer.classList.toggle("is-open");
    document.body.style.overflow = navLinksContainer.classList.contains("is-open") ? "hidden" : "";
  });

  navLinksContainer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuBtn.classList.remove("is-open");
      navLinksContainer.classList.remove("is-open");
      document.body.style.overflow = "";
    });
  });
}

// ---- Smooth scroll for anchor links ----
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", (e) => {
    const target = document.querySelector(anchor.getAttribute("href"));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});
