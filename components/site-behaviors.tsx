"use client";

import { useEffect } from "react";

const SECTION_IDS = ["projects", "personal", "experience", "contact"];

export function SiteBehaviors() {
  useEffect(() => {
    const typingName = document.querySelector(".typing-name");
    const fullName = "Nabajyoti";
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let timeoutId = 0;
    let cancelled = false;

    if (typingName instanceof HTMLElement) {
      if (reduceMotion) {
        typingName.textContent = fullName;
      } else {
        let index = 0;
        const typeNext = () => {
          if (cancelled || index >= fullName.length) {
            return;
          }
          typingName.textContent = fullName.slice(0, index + 1);
          index += 1;
          timeoutId = window.setTimeout(typeNext, 90 + Math.random() * 30);
        };
        typingName.textContent = "";
        typeNext();
      }
    }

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
      cancelled = true;
      window.clearTimeout(timeoutId);
      menuToggle?.removeEventListener("click", onMenuClick);
      navAnchors.forEach((link) =>
        link.removeEventListener("click", onNavClick),
      );
      window.removeEventListener("scroll", markCurrent);
    };
  }, []);

  return null;
}
