(() => {
  const menuToggle = document.getElementById("menuToggle");
  const primaryNav = document.getElementById("primaryNav");

  if (menuToggle && primaryNav) {
    const setMenuOpen = (open) => {
      primaryNav.classList.toggle("open", open);
      menuToggle.setAttribute("aria-expanded", String(open));
      menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    };

    menuToggle.addEventListener("click", () => {
      setMenuOpen(!primaryNav.classList.contains("open"));
    });

    primaryNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && primaryNav.classList.contains("open")) {
        setMenuOpen(false);
        menuToggle.focus();
      }
    });

    document.addEventListener("click", (event) => {
      if (!primaryNav.classList.contains("open")) return;
      if (!primaryNav.contains(event.target) && !menuToggle.contains(event.target)) {
        setMenuOpen(false);
      }
    });

    const desktopQuery = window.matchMedia("(min-width: 961px)");
    const handleDesktopChange = (event) => {
      if (event.matches) setMenuOpen(false);
    };

    if (desktopQuery.addEventListener) {
      desktopQuery.addEventListener("change", handleDesktopChange);
    } else if (desktopQuery.addListener) {
      desktopQuery.addListener(handleDesktopChange);
    }
  }

  const whatsappForm = document.getElementById("whatsappForm");

  if (whatsappForm) {
    whatsappForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const name = document.getElementById("contactName").value.trim();
      const interest = document.getElementById("contactInterest").value.trim();
      const messageText = document.getElementById("contactMessage").value.trim();
      const feedback = document.getElementById("formFeedback");

      const message = [
        `Hello GenT4Tech, my name is ${name}.`,
        `I am interested in: ${interest}.`,
        messageText ? `Message: ${messageText}` : "",
      ]
        .filter(Boolean)
        .join("\n");

      const whatsappUrl = `https://wa.me/2348155246010?text=${encodeURIComponent(message)}`;
      window.open(whatsappUrl, "_blank", "noopener,noreferrer");

      if (feedback) {
        feedback.textContent = "Opening WhatsApp with your message ready to send.";
      }
    });
  }

  const filterButtons = Array.from(document.querySelectorAll("[data-filter]"));
  const courseCards = Array.from(document.querySelectorAll("[data-category]"));
  const categoryBlocks = Array.from(document.querySelectorAll("[data-category-group]"));
  const courseCount = document.getElementById("courseCount");

  if (filterButtons.length && courseCards.length) {
    const applyFilter = (filter) => {
      filterButtons.forEach((button) => {
        const isActive = button.dataset.filter === filter;
        button.classList.toggle("active", isActive);
        button.setAttribute("aria-pressed", String(isActive));
      });

      let visibleCount = 0;

      courseCards.forEach((card) => {
        const show = filter === "all" || card.dataset.category === filter;
        card.hidden = !show;
        if (show) visibleCount += 1;
      });

      categoryBlocks.forEach((block) => {
        const hasVisibleCards = Array.from(block.querySelectorAll("[data-category]")).some(
          (card) => !card.hidden
        );
        block.hidden = !hasVisibleCards;
      });

      if (courseCount) {
        courseCount.textContent = `${visibleCount} ${visibleCount === 1 ? "course" : "courses"} shown`;
      }
    };

    filterButtons.forEach((button) => {
      button.addEventListener("click", () => applyFilter(button.dataset.filter));
    });
  }

  document.querySelectorAll("#year").forEach((year) => {
    year.textContent = String(new Date().getFullYear());
  });
})();
