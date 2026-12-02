/**
 * Motion Design Engine:
 * - Brief entrance transition
 * - Subtle glowing cyan background particle field
 * - Scroll-triggered staggered reveals (IntersectionObserver)
 * - Subtle scroll parallax
 * - Interactive hero pipeline stage inspector
 * - 3D card tilt + cursor spotlight for Projects
 */
var revealObserver = null;

function prefersReducedMotion() {
  return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function observeReveals(root) {
  var scope = root || document;
  var nodes = scope.querySelectorAll(".reveal");
  if (!nodes.length) return;

  if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
    Array.prototype.forEach.call(nodes, function (node) {
      node.classList.add("is-visible");
    });
    return;
  }

  if (!revealObserver) {
    revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -4% 0px" });
  }

  Array.prototype.forEach.call(nodes, function (node) {
    if (node.classList.contains("is-visible")) return;
    var rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.96 && rect.bottom > 0) {
      node.classList.add("is-visible");
    } else {
      revealObserver.observe(node);
    }
  });
}

function bindProjectTilt(root) {
  if (prefersReducedMotion()) return;
  if (window.matchMedia && window.matchMedia("(pointer: coarse)").matches) return;

  var scope = root || document;
  var cards = scope.querySelectorAll(".project-card");
  Array.prototype.forEach.call(cards, function (card) {
    if (card.dataset.tiltBound === "true") return;
    card.dataset.tiltBound = "true";

    var maxTilt = card.classList.contains("project-card--featured") ? 3.2 : 5.5;
    var rafId = null;
    var pendingEvent = null;

    function updateTilt() {
      rafId = null;
      if (!pendingEvent) return;
      var rect = card.getBoundingClientRect();
      var px = (pendingEvent.clientX - rect.left) / rect.width;
      var py = (pendingEvent.clientY - rect.top) / rect.height;
      var clampedX = Math.max(0, Math.min(1, px));
      var clampedY = Math.max(0, Math.min(1, py));
      var rotateY = (clampedX - 0.5) * (maxTilt * 2);
      var rotateX = (0.5 - clampedY) * (maxTilt * 2);

      card.style.setProperty("--mx", (clampedX * 100).toFixed(1) + "%");
      card.style.setProperty("--my", (clampedY * 100).toFixed(1) + "%");
      card.style.transform =
        "perspective(1000px) rotateX(" + rotateX.toFixed(2) + "deg) rotateY(" + rotateY.toFixed(2) + "deg) translateY(-4px)";
    }

    card.addEventListener("pointerenter", function () {
      card.classList.add("is-tilting");
    });

    card.addEventListener("pointermove", function (event) {
      pendingEvent = event;
      if (!rafId) rafId = window.requestAnimationFrame(updateTilt);
    });

    card.addEventListener("pointerleave", function () {
      pendingEvent = null;
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      card.classList.remove("is-tilting");
      card.style.transform = "";
    });
  });
}

function initHeroPipelineInteraction() {
  var container = document.getElementById("hero-pipeline");
  var statusEl = document.getElementById("pipeline-status");
  if (!container || !statusEl) return;

  var stageInfo = {
    sources: {
      label: "01 · Sources",
      text: "Ingesting relational SQL tables, synthetic event streams, and raw CSV/log files."
    },
    processing: {
      label: "02 · Processing",
      text: "Real-time event streaming with Apache Kafka and distributed transformations in PySpark."
    },
    etl: {
      label: "03 · ETL Pipelines",
      text: "Automated DAG scheduling with Apache Airflow and structured integration with SSIS."
    },
    warehouse: {
      label: "04 · Warehouse",
      text: "Persisting clean, structured analytical records in PostgreSQL and SQL Server."
    },
    analytics: {
      label: "05 · Analytics",
      text: "Delivering interactive Streamlit dashboards orchestrated cleanly via Docker Compose."
    }
  };
  var defaultInfo = {
    label: "Workflow",
    text: "Data Sources → Data Processing → ETL Pipelines → Data Warehouse → Analytics"
  };

  var labelNode = statusEl.querySelector(".pipeline-footer__label");
  var textNode = statusEl.querySelector(".pipeline-footer__text");
  var nodes = container.querySelectorAll(".hp-node");

  function setStage(key) {
    var info = stageInfo[key] || defaultInfo;
    if (labelNode) labelNode.textContent = info.label;
    if (textNode) textNode.textContent = info.text;
    Array.prototype.forEach.call(nodes, function (node) {
      node.classList.toggle("is-active", node.getAttribute("data-stage") === key);
    });
  }

  Array.prototype.forEach.call(nodes, function (node) {
    var stage = node.getAttribute("data-stage");
    node.addEventListener("mouseenter", function () { setStage(stage); });
    node.addEventListener("focus", function () { setStage(stage); });
    node.addEventListener("click", function () { setStage(stage); });
  });

  container.addEventListener("mouseleave", function () {
    setStage("");
  });
}

function initBackgroundParticles() {
  if (prefersReducedMotion()) return;
  var canvas = document.getElementById("bg-particles");
  if (!canvas || !canvas.getContext) return;

  var ctx = canvas.getContext("2d");
  var width = 0;
  var height = 0;
  var dpr = Math.min(window.devicePixelRatio || 1, 2);
  var particles = [];
  var pointer = { x: -9999, y: -9999 };
  var rafId = null;

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    var targetCount = Math.max(18, Math.min(34, Math.floor((width * height) / 48000)));
    while (particles.length < targetCount) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        r: 1.1 + Math.random() * 1.5,
        phase: Math.random() * Math.PI * 2
      });
    }
    if (particles.length > targetCount) {
      particles.length = targetCount;
    }
  }

  function step(time) {
    ctx.clearRect(0, 0, width, height);
    var isLight = document.documentElement.getAttribute("data-theme") === "light";
    var baseRgb = isLight ? "11, 127, 148" : "72, 214, 232";
    var maxDist = 135;

    for (var i = 0; i < particles.length; i++) {
      var p = particles[i];
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < -10) p.x = width + 10;
      else if (p.x > width + 10) p.x = -10;
      if (p.y < -10) p.y = height + 10;
      else if (p.y > height + 10) p.y = -10;

      // Subtle pointer influence
      var dxp = p.x - pointer.x;
      var dyp = p.y - pointer.y;
      var distP = Math.sqrt(dxp * dxp + dyp * dyp);
      if (distP > 0 && distP < 120) {
        var push = (120 - distP) / 120 * 0.14;
        p.x += (dxp / distP) * push;
        p.y += (dyp / distP) * push;
      }

      // Faint connecting filaments
      for (var j = i + 1; j < particles.length; j++) {
        var q = particles[j];
        var dx = p.x - q.x;
        var dy = p.y - q.y;
        var dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < maxDist) {
          var alpha = (1 - dist / maxDist) * (isLight ? 0.1 : 0.14);
          ctx.strokeStyle = "rgba(" + baseRgb + ", " + alpha.toFixed(3) + ")";
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.stroke();
        }
      }

      var twinkle = 0.35 + 0.35 * Math.sin(time * 0.0014 + p.phase);
      ctx.fillStyle = "rgba(" + baseRgb + ", " + (twinkle * (isLight ? 0.45 : 0.72)).toFixed(3) + ")";
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }

    rafId = window.requestAnimationFrame(step);
  }

  function start() {
    if (!rafId) rafId = window.requestAnimationFrame(step);
  }

  function stop() {
    if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  resize();
  start();

  window.addEventListener("resize", resize, { passive: true });
  window.addEventListener("pointermove", function (event) {
    pointer.x = event.clientX;
    pointer.y = event.clientY;
  }, { passive: true });
  window.addEventListener("pointerleave", function () {
    pointer.x = -9999;
    pointer.y = -9999;
  }, { passive: true });
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) stop();
    else start();
  });
}

function initParallax() {
  if (prefersReducedMotion()) return;
  var targets = document.querySelectorAll("[data-parallax]");
  if (!targets.length) return;
  var ticking = false;

  function apply() {
    ticking = false;
    var y = window.scrollY;
    Array.prototype.forEach.call(targets, function (el) {
      var speed = parseFloat(el.getAttribute("data-parallax")) || 0;
      var offset = Math.max(-60, Math.min(60, y * speed));
      el.style.transform = "translate3d(0, " + offset.toFixed(1) + "px, 0)";
    });
  }

  window.addEventListener("scroll", function () {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(apply);
    }
  }, { passive: true });
}

function initAnimations() {
  var bootBar = document.getElementById("boot-bar");
  if (bootBar && !prefersReducedMotion()) {
    bootBar.classList.add("is-running");
  }

  // Trigger hero entrance immediately on next frame (zero artificial blocking)
  window.requestAnimationFrame(function () {
    document.documentElement.classList.add("is-ready");
  });

  observeReveals(document);
  bindProjectTilt(document);
  initHeroPipelineInteraction();
  initBackgroundParticles();
  initParallax();
}
