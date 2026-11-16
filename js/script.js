/* Vishal Kumar portfolio: behaviour */

// Edit this value after you upload the Banking Management System to GitHub.
// Example: "https://github.com/vishalCITS/banking-management-system"
// Leave it empty and the "View code" button stays hidden.
const CONFIG = {
  projectRepo: ""
};

(function () {
  "use strict";
  var root = document.documentElement;
  root.classList.add("js");

  /* Theme toggle */
  var themeBtn = document.getElementById("theme-toggle");
  function syncThemeLabel() {
    var dark = root.getAttribute("data-theme") === "dark";
    themeBtn.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
  }
  themeBtn.addEventListener("click", function () {
    var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) {}
    syncThemeLabel();
  });
  syncThemeLabel();

  /* Mobile menu */
  var menuBtn = document.getElementById("menu-toggle");
  var links = document.getElementById("nav-links");
  function setMenu(open) {
    links.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }
  menuBtn.addEventListener("click", function () { setMenu(!links.classList.contains("open")); });
  links.addEventListener("click", function (e) { if (e.target.tagName === "A") setMenu(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });

  /* Highlight the current section in the nav */
  var navLinks = links.querySelectorAll("a");
  var sections = document.querySelectorAll("main section[id]");
  if ("IntersectionObserver" in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (a) {
          var on = a.getAttribute("href") === "#" + entry.target.id;
          a.classList.toggle("active", on);
          if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    sections.forEach(function (s) { spy.observe(s); });

    /* Reveal timeline and project on scroll */
    var reveal = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add("in"); obs.unobserve(entry.target); }
      });
    }, { threshold: 0.15 });
    document.querySelectorAll(".reveal").forEach(function (el) { reveal.observe(el); });
  } else {
    document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("in"); });
  }

  /* Back to top button */
  var toTop = document.getElementById("to-top");
  function onScroll() { toTop.hidden = window.scrollY < 600; }
  window.addEventListener("scroll", onScroll, { passive: true });
  toTop.addEventListener("click", function () { window.scrollTo({ top: 0 }); });
  onScroll();

  /* Project repository link */
  var repo = document.getElementById("project-repo");
  if (CONFIG.projectRepo) {
    repo.href = CONFIG.projectRepo;
    repo.hidden = false;
  }

  /* Footer year */
  document.getElementById("year").textContent = new Date().getFullYear();
})();
