const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const themeToggle = document.getElementById("themeToggle");
const printCv = document.getElementById("printCv");
const copyEmail = document.getElementById("copyEmail");
const copyFeedback = document.getElementById("copyFeedback");
const email = "gent4tech.academy@outlook.com";

menuToggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
});
navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  themeToggle.textContent = document.body.classList.contains("dark") ? "☀" : "◐";
  localStorage.setItem("eze-theme", document.body.classList.contains("dark") ? "dark" : "light");
});
if (localStorage.getItem("eze-theme") === "dark") {
  document.body.classList.add("dark");
  themeToggle.textContent = "☀";
}
printCv.addEventListener("click", () => window.print());

copyEmail.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(email);
    copyFeedback.textContent = "Email address copied.";
  } catch {
    copyFeedback.textContent = "Please copy: " + email;
  }
  window.setTimeout(() => copyFeedback.textContent = "", 3000);
});

document.getElementById("year").textContent = new Date().getFullYear();

const progress = document.getElementById("scrollProgress");
window.addEventListener("scroll", () => {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = (scrollable > 0 ? window.scrollY / scrollable * 100 : 0) + "%";
}, { passive: true });

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
