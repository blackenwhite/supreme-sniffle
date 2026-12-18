"use client";

import { useEffect } from "react";

const SECTION_IDS = ["projects", "personal", "experience", "contact"];

export function SiteBehaviors() {
  useEffect(() => {
    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");

    const closeMenu = () => {
      navLinks?.classList.remove("open");
      menuToggle?.classList.remove("open");
      menuToggle?.setAttribute("aria-expanded", "false");
    };

    const onMenuClick = () => {
      if (!navLinks || !menuToggle) {
        return;
      }
      const isOpen = navLinks.classList.toggle("open");
      menuToggle.classList.toggle("open", isOpen);
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    };

    const onNavClick = () => {
      closeMenu();
    };

    const navAnchors = navLinks
      ? Array.from(navLinks.querySelectorAll("a"))
      : [];
    navAnchors.forEach((link) => link.addEventListener("click", onNavClick));
    menuToggle?.addEventListener("click", onMenuClick);

    const sections = SECTION_IDS.flatMap((id) => {
      const section = document.getElementById(id);
      return section ? [section] : [];
    });

    const markCurrent = () => {
      const marker = window.scrollY + 140;
      let current = "";
      sections.forEach((section) => {
        const top = section.getBoundingClientRect().top + window.scrollY;
        if (top <= marker) {
          current = section.id;
        }
      });
      navAnchors.forEach((link) => {
        const href = link.getAttribute("href");
        if (current && href === `#${current}`) {
          link.setAttribute("aria-current", "true");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    };

    markCurrent();
    window.addEventListener("scroll", markCurrent, { passive: true });

    return () => {
      menuToggle?.removeEventListener("click", onMenuClick);
      navAnchors.forEach((link) =>
        link.removeEventListener("click", onNavClick),
      );
      window.removeEventListener("scroll", markCurrent);
    };
  }, []);

  return null;
}
