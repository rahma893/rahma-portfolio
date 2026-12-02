function initNavigation() {
  var header = document.getElementById("site-header");
  var toggle = document.getElementById("nav-toggle");
  var menu = document.getElementById("nav-menu");
  var indicator = document.getElementById("nav-indicator");
  var themeButton = document.getElementById("theme-toggle");
  var progress = document.getElementById("scroll-progress");
  var topButton = document.getElementById("back-to-top");
  var links = Array.prototype.slice.call(menu.querySelectorAll('a[href^="#"]'));
  var sections = links.map(function (link) {
    return document.querySelector(link.getAttribute("href"));
  }).filter(Boolean);
  var ticking = false;
  var activeLink = links[0] || null;

  function moveIndicatorTo(link) {
    if (!indicator || !link || window.innerWidth <= 1160) return;
    var menuRect = menu.getBoundingClientRect();
    var linkRect = link.getBoundingClientRect();
    var inset = 8;
    var left = linkRect.left - menuRect.left + inset;
    var width = Math.max(12, linkRect.width - inset * 2);
    indicator.style.width = width + "px";
    indicator.style.transform = "translateX(" + left + "px)";
    indicator.style.opacity = "1";
  }

  function setTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("rahma-theme", theme);
    } catch (error) {}
    var dark = theme !== "light";
    themeButton.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
    var color = document.getElementById("theme-color");
    if (color) color.setAttribute("content", dark ? "#071322" : "#f2f6fb");
  }

  function closeMenu() {
    header.classList.remove("is-open");
    document.body.classList.remove("nav-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open menu");
  }

  function openMenu() {
    header.classList.add("is-open");
    document.body.classList.add("nav-open");
    toggle.setAttribute("aria-expanded", "true");
    toggle.setAttribute("aria-label", "Close menu");
    var first = menu.querySelector("a");
    if (first) first.focus();
  }

  setTheme(document.documentElement.getAttribute("data-theme") || "dark");

  themeButton.addEventListener("click", function () {
    var next = document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light";
    setTheme(next);
  });

  toggle.addEventListener("click", function () {
    if (header.classList.contains("is-open")) closeMenu();
    else openMenu();
  });

  menu.addEventListener("click", function (event) {
    if (event.target.closest("a")) closeMenu();
  });

  links.forEach(function (link) {
    link.addEventListener("mouseenter", function () {
      moveIndicatorTo(link);
    });
    link.addEventListener("focus", function () {
      moveIndicatorTo(link);
    });
  });

  menu.addEventListener("mouseleave", function () {
    if (activeLink) moveIndicatorTo(activeLink);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && header.classList.contains("is-open")) {
      closeMenu();
      toggle.focus();
    }
  });

  document.addEventListener("click", function (event) {
    if (!header.classList.contains("is-open")) return;
    if (event.target.closest("#nav-menu") || event.target.closest("#nav-toggle")) return;
    closeMenu();
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth > 1160) {
      closeMenu();
      if (activeLink) moveIndicatorTo(activeLink);
    }
  });

  function updateScrollState() {
    var scrolled = window.scrollY;
    var height = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = (height > 0 ? Math.min(100, (scrolled / height) * 100) : 0) + "%";
    header.classList.toggle("is-scrolled", scrolled > 12);
    topButton.hidden = scrolled < 480;

    var marker = scrolled + 160;
    var current = sections[0];
    sections.forEach(function (section) {
      var top = section.getBoundingClientRect().top + window.scrollY;
      if (top <= marker) current = section;
    });
    // Ensure Contact activates cleanly at very bottom of page
    if (height > 0 && scrolled >= height - 20 && sections.length) {
      current = sections[sections.length - 1];
    }

    links.forEach(function (link) {
      var active = current && link.getAttribute("href") === "#" + current.id;
      if (active) {
        link.setAttribute("aria-current", "true");
        if (activeLink !== link) {
          activeLink = link;
          moveIndicatorTo(link);
        }
      } else {
        link.removeAttribute("aria-current");
      }
    });
    ticking = false;
  }

  window.addEventListener("scroll", function () {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(updateScrollState);
    }
  }, { passive: true });

  topButton.addEventListener("click", function () {
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  });

  updateScrollState();
  window.setTimeout(function () {
    if (activeLink) moveIndicatorTo(activeLink);
  }, 120);
}
