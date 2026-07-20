// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Scroll reveal — add .revealed when element enters viewport, with stagger
const reveals = [...document.querySelectorAll(".reveal")];
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        const el = entry.target;
        // stagger siblings within same parent
        const siblings = [...el.parentElement.querySelectorAll(":scope > .reveal")];
        const idx = siblings.indexOf(el);
        el.style.setProperty("--delay", `${Math.max(0, idx) * 0.08}s`);
        el.classList.add("revealed");
        observer.unobserve(el);
      }
    });
  },
  { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
);
reveals.forEach((r) => observer.observe(r));

// Active nav highlight on scroll
const sections = [...document.querySelectorAll("main section[id]")];
const links = [...document.querySelectorAll(".nav__links a")];
const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        links.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === `#${id}`));
      }
    });
  },
  { rootMargin: "-45% 0px -50% 0px" }
);
sections.forEach((s) => navObserver.observe(s));
