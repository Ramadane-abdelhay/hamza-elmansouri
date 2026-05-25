const navEl = document.querySelector(".nav");
const menu = document.querySelector(".menu-toggle");
const links = document.querySelector(".nav-links");
const dot = document.querySelector(".active-dot");

function updateNav() {
  if (!navEl) return;
  navEl.classList.toggle("scrolled", window.scrollY > 20);

  const active = document.querySelector(".nav-links a.active");
  if (active && dot && links) {
    const r = active.getBoundingClientRect();
    const nr = links.getBoundingClientRect();
    dot.style.left = `${r.left - nr.left + r.width / 2}px`;
    dot.style.top = "0px";
  }
}

window.addEventListener("scroll", updateNav, { passive: true });
window.addEventListener("resize", updateNav);
menu?.addEventListener("click", () => links?.classList.toggle("open"));

document.querySelectorAll(".back-top").forEach((button) => {
  button.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
});

document.querySelectorAll(".form").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const button = form.querySelector("button");
    if (button) button.textContent = "Message sent";
  });
});

const io = new IntersectionObserver(
  (entries) => entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add("in");
  }),
  { threshold: 0.14 }
);

document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
updateNav();
