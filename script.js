document.addEventListener("DOMContentLoaded", () => {
  const typingName = document.querySelector(".typing-name");
  const fullName = "Nabajyoti Majumdar";
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (typingName) {
    if (reduceMotion) {
      typingName.textContent = fullName;
    } else {
      let index = 0;
      const typeNext = () => {
        if (index < fullName.length) {
          typingName.textContent = fullName.slice(0, index + 1);
          index += 1;
          window.setTimeout(typeNext, 90 + Math.random() * 30);
        }
      };
      typeNext();
    }
  }

  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");

  const closeMenu = () => {
    navLinks.classList.remove("open");
    menuToggle.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  };

  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.classList.toggle("open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  const scrollToId = (id) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
    }
  };

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", (event) => {
      const href = link.getAttribute("href");
      closeMenu();
      if (href === "#top") {
        event.preventDefault();
        window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
      }
    });
  });

  document.querySelectorAll(".hero-buttons button").forEach((button) => {
    button.addEventListener("click", () => {
      scrollToId(button.id === "hero-button1" ? "projects" : "contact");
    });
  });

  const revealNodes = document.querySelectorAll(".reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealNodes.forEach((node) => node.classList.add("in"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 },
  );

  revealNodes.forEach((node) => observer.observe(node));
});
