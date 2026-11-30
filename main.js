/* Theme toggle. The saved choice is applied in <head> before first paint;
   this file only wires up the button. Everything else on the page works
   without JavaScript. */
(function () {
  "use strict";

  var root = document.documentElement;
  var button = document.getElementById("theme-toggle");
  if (!button) return;

  var systemDark = window.matchMedia("(prefers-color-scheme: dark)");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  function currentTheme() {
    var set = root.getAttribute("data-theme");
    if (set === "light" || set === "dark") return set;
    return systemDark.matches ? "dark" : "light";
  }

  function syncButton() {
    var next = currentTheme() === "dark" ? "light" : "dark";
    button.setAttribute("aria-label", "Switch to " + next + " theme");
  }

  /* Keep the browser chrome colour in step with a manual choice. */
  function syncThemeColor(theme) {
    var metas = document.querySelectorAll('meta[name="theme-color"]');
    for (var i = 0; i < metas.length; i++) {
      metas[i].setAttribute("content", theme === "dark" ? "#121110" : "#faf9f6");
    }
  }

  function setTheme(theme) {
    root.setAttribute("data-theme", theme);
    syncThemeColor(theme);
    try { localStorage.setItem("theme", theme); } catch (e) {}
    syncButton();
  }

  button.addEventListener("click", function () {
    var next = currentTheme() === "dark" ? "light" : "dark";
    if (document.startViewTransition && !reduceMotion.matches) {
      document.startViewTransition(function () { setTheme(next); });
    } else {
      setTheme(next);
    }
  });

  if (systemDark.addEventListener) systemDark.addEventListener("change", syncButton);
  if (root.hasAttribute("data-theme")) syncThemeColor(currentTheme());
  syncButton();
})();
