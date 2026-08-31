/* ============================================================
   Dhanush Aleti — site interactions
   Theme toggle · mobile drawer · scroll reveal · active nav
   ============================================================ */
(function () {
  "use strict";

  var root = document.documentElement;
  var body = document.body;

  /* ---------- Year ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- Theme ---------- */
  var THEME_KEY = "da-theme";
  var toggle = document.getElementById("themeToggle");

  function storedTheme() {
    try { return localStorage.getItem(THEME_KEY); } catch (e) { return null; }
  }
  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "light" ? "#faf9f6" : "#060609");
    if (toggle) toggle.setAttribute("aria-pressed", String(theme === "light"));
  }

  // Initial theme: stored preference wins, else honour system, else dark default.
  var initial = storedTheme();
  if (!initial) {
    initial = (window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches) ? "light" : "dark";
  }
  applyTheme(initial);

  if (toggle) {
    toggle.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
      applyTheme(next);
      try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
    });
  }

  /* ---------- Mobile drawer ---------- */
  var menuBtn = document.getElementById("menuBtn");
  var scrim = document.getElementById("scrim");

  function setNav(open) {
    body.classList.toggle("nav-open", open);
    if (menuBtn) menuBtn.setAttribute("aria-expanded", String(open));
    if (scrim) scrim.hidden = !open;
  }
  if (menuBtn) menuBtn.addEventListener("click", function () { setNav(!body.classList.contains("nav-open")); });
  if (scrim) scrim.addEventListener("click", function () { setNav(false); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && body.classList.contains("nav-open")) setNav(false);
  });

  // Close the drawer whenever a nav / in-page link is tapped.
  document.querySelectorAll('[data-nav], .side-cta').forEach(function (a) {
    a.addEventListener("click", function () {
      if (window.matchMedia("(max-width: 900px)").matches) setNav(false);
    });
  });

  /* ---------- Scroll reveal (with light stagger per group) ---------- */
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var reveals = Array.prototype.slice.call(document.querySelectorAll(".reveal"));

  if (reduce || !("IntersectionObserver" in window)) {
    reveals.forEach(function (el) { el.classList.add("is-visible"); });
  } else {
    // Stagger siblings that share a grid/flow container.
    reveals.forEach(function (el) {
      var parent = el.parentElement;
      var sibs = Array.prototype.filter.call(parent.children, function (c) { return c.classList.contains("reveal"); });
      var idx = sibs.indexOf(el);
      if (idx > 0) el.style.setProperty("--reveal-delay", Math.min(idx, 6) * 70 + "ms");
    });

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });

    reveals.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Active nav highlighting ---------- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav a[href^="#"]'));
  var byId = {};
  navLinks.forEach(function (a) { byId[a.getAttribute("href").slice(1)] = a; });

  var sections = navLinks
    .map(function (a) { return document.getElementById(a.getAttribute("href").slice(1)); })
    .filter(Boolean);

  // "top" hero maps to no nav item; include it so the first section can deactivate all.
  var hero = document.getElementById("top");
  if (hero && sections.indexOf(hero) === -1) sections.unshift(hero);

  if ("IntersectionObserver" in window && sections.length) {
    var current = null;
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var id = entry.target.id;
        if (id === current) return;
        current = id;
        navLinks.forEach(function (a) { a.classList.remove("active"); });
        if (byId[id]) byId[id].classList.add("active");
      });
    }, { rootMargin: "-45% 0px -50% 0px", threshold: 0 });
    sections.forEach(function (s) { spy.observe(s); });
  }
})();
