// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Active nav highlight on scroll
const sections = [...document.querySelectorAll("main section[id]")];
const links = [...document.querySelectorAll(".nav__links a")];

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        links.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === `#${id}`));
      }
    });
  },
  { rootMargin: "-40% 0px -55% 0px" }
);

sections.forEach((s) => observer.observe(s));
