"use client";

import { useEffect } from "react";

export function SiteBehaviors() {
  useEffect(() => {
    const typingName = document.querySelector(".typing-name");
    const fullName = "Nabajyoti Majumdar";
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

    const scrollToId = (id: string) => {
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
      }
    };

    const onNavClick = (event: Event) => {
      const link = event.currentTarget;
      if (!(link instanceof HTMLAnchorElement)) {
        return;
      }
      const href = link.getAttribute("href");
      closeMenu();
      if (href === "#top") {
        event.preventDefault();
        window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
      }
    };

    const navAnchors = navLinks
      ? Array.from(navLinks.querySelectorAll("a"))
      : [];
    navAnchors.forEach((link) => link.addEventListener("click", onNavClick));
    menuToggle?.addEventListener("click", onMenuClick);

    const buttons = Array.from(
      document.querySelectorAll(".hero-buttons button"),
    );
    const onHeroClick = (event: Event) => {
      const button = event.currentTarget;
      if (!(button instanceof HTMLButtonElement)) {
        return;
      }
      scrollToId(button.id === "hero-button1" ? "projects" : "contact");
    };
    buttons.forEach((button) => button.addEventListener("click", onHeroClick));

    const revealNodes = Array.from(document.querySelectorAll(".reveal"));
    let observer: IntersectionObserver | null = null;
    if (reduceMotion || !("IntersectionObserver" in window)) {
      revealNodes.forEach((node) => node.classList.add("in"));
    } else {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("in");
              observer?.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08 },
      );
      revealNodes.forEach((node) => observer?.observe(node));
    }

    return () => {
      cancelled = true;
      window.clearTimeout(timeoutId);
      menuToggle?.removeEventListener("click", onMenuClick);
      navAnchors.forEach((link) =>
        link.removeEventListener("click", onNavClick),
      );
      buttons.forEach((button) =>
        button.removeEventListener("click", onHeroClick),
      );
      observer?.disconnect();
    };
  }, []);

  return null;
}
