(function () {
  "use strict";

  // Apply the app URL from assets/config.js to every app link.
  var config = window.RCTOC_CONFIG || {};
  var appUrl = typeof config.appUrl === "string" ? config.appUrl.replace(/\/+$/, "") : "";
  if (appUrl) {
    document.querySelectorAll("[data-app-path]").forEach(function (link) {
      var path = link.getAttribute("data-app-path") || "";
      link.setAttribute("href", appUrl + path);
    });
  }

  // Mobile navigation.
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  function setMenu(open) {
    if (!toggle || !nav) return;
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.querySelector(".sr-only").textContent = open ? "Close menu" : "Open menu";
  }
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      setMenu(!nav.classList.contains("is-open"));
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setMenu(false);
      });
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        setMenu(false);
        toggle.focus();
      }
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 920) setMenu(false);
    });
  }
})();
