const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const progress = document.getElementById("scrollProgress");

function setMenuOpen(open) {
  navLinks.classList.toggle("open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
}

menuToggle.addEventListener("click", () => {
  setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true");
});

document.querySelectorAll(".site-header a").forEach((link) => {
  link.addEventListener("click", () => setMenuOpen(false));
});

document.addEventListener("click", (event) => {
  if (!navLinks.classList.contains("open")) return;
  if (navLinks.contains(event.target) || menuToggle.contains(event.target)) return;
  setMenuOpen(false);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setMenuOpen(false);
});

const updateScrollProgress = () => {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = `${scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0}%`;
};
window.addEventListener("scroll", updateScrollProgress, { passive: true });
updateScrollProgress();

document.getElementById("year").textContent = new Date().getFullYear();

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
} else {
  document.querySelectorAll(".reveal").forEach((element) => element.classList.add("visible"));
}

const cvDialog = document.getElementById("cvDialog");
const cvOpeners = document.querySelectorAll("[data-cv-open]");

if (cvDialog && typeof cvDialog.showModal === "function") {
  let lastTrigger = null;

  cvOpeners.forEach((trigger) => {
    trigger.addEventListener("click", (event) => {
      event.preventDefault();
      lastTrigger = trigger;
      setMenuOpen(false);
      cvDialog.showModal();
      document.body.classList.add("cv-open");
      cvDialog.querySelector(".cv-scroll")?.focus({ preventScroll: true });
    });
  });

  cvDialog.querySelectorAll("[data-cv-close]").forEach((button) => {
    button.addEventListener("click", () => cvDialog.close());
  });

  cvDialog.addEventListener("click", (event) => {
    if (event.target === cvDialog) cvDialog.close();
  });

  cvDialog.addEventListener("close", () => {
    document.body.classList.remove("cv-open");
    const target = lastTrigger?.offsetParent ? lastTrigger : menuToggle;
    if (target?.offsetParent) target.focus({ preventScroll: true });
  });
}
