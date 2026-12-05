// ConsentWerft — Bewegung und Tiefe.
// Alles ohne Bibliothek, alles abschaltbar: bei "Bewegung reduzieren"
// im System bleibt die Seite ruhig und vollständig lesbar.

(function () {
  "use strict";

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var header = document.querySelector(".site-header");

  /* ---------- Scroll-Fortschritt ---------- */

  var progress = null;
  if (!reduce) {
    progress = document.createElement("div");
    progress.className = "scroll-progress";
    progress.setAttribute("aria-hidden", "true");
    document.body.appendChild(progress);
  }

  /* ---------- Header schrumpft beim Scrollen ---------- */

  function syncHeader() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 24);
  }
  syncHeader();

  /* ---------- Einblenden beim Scrollen ---------- */

  var observer = null;
  if (!reduce && "IntersectionObserver" in window) {
    observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0 }
    );
  }

  function reveal(el, delay, dir) {
    if (!el || reduce || el.classList.contains("rv")) return;
    el.classList.add("rv");
    if (dir) el.classList.add("rv--" + dir);
    if (delay) el.style.setProperty("--rv-delay", delay + "ms");
    if (observer) observer.observe(el);
    else el.classList.add("is-in");
  }

  function staggerGroup(group, step) {
    if (!group) return;
    var kids = Array.prototype.slice.call(group.children);
    kids.forEach(function (kid, i) {
      reveal(kid, Math.min(i, 7) * (step || 70));
    });
  }

  // Kopfbereiche, Fließtextspalten und Kartenraster
  document.querySelectorAll(".section-head, .article-head, .article-author, .article-nav, .topic-end, .split > *, .cta-inner > *").forEach(function (el) {
    reveal(el);
  });

  document.querySelectorAll(".fact-grid, .steps, .fit-grid, .post-grid, .pillar, .packages, .brief-list, .promises").forEach(function (group) {
    staggerGroup(group, 70);
  });

  document.querySelectorAll(".stage").forEach(function (el) {
    reveal(el);
  });

  // Hero: Zeilen kommen nacheinander herein
  var heroCopy = document.querySelector(".hero-copy");
  if (heroCopy) {
    Array.prototype.slice.call(heroCopy.children).forEach(function (el, i) {
      reveal(el, i * 90);
    });
  }

  var blogHero = document.querySelector(".blog-hero .wrap");
  if (blogHero) {
    Array.prototype.slice.call(blogHero.children).forEach(function (el, i) {
      reveal(el, i * 80);
    });
  }

  // Explizit gesetzte Richtungen
  document.querySelectorAll("[data-reveal]").forEach(function (el) {
    var dir = el.getAttribute("data-reveal");
    reveal(el, 0, dir === "left" || dir === "right" ? dir : null);
  });

  /* ---------- Zahlen zählen hoch ---------- */

  function formatNumber(value, decimals) {
    return value.toLocaleString("de-DE", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    });
  }

  function countUp(el) {
    var to = parseFloat(el.getAttribute("data-count"));
    if (isNaN(to)) return;
    var decimals = parseInt(el.getAttribute("data-count-decimals") || "0", 10);
    var prefix = el.getAttribute("data-count-prefix") || "";
    var suffix = el.getAttribute("data-count-suffix") || "";

    if (reduce) {
      el.textContent = prefix + formatNumber(to, decimals) + suffix;
      return;
    }

    var start = 0;
    var duration = 1300;
    var began = null;

    function step(now) {
      if (began === null) began = now;
      var p = Math.min(1, (now - began) / duration);
      var eased = 1 - Math.pow(1 - p, 3);
      var value = start + (to - start) * eased;
      el.textContent = prefix + formatNumber(decimals ? value : Math.round(value), decimals) + suffix;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  var counters = document.querySelectorAll("[data-count]");
  if (counters.length) {
    if (reduce || !("IntersectionObserver" in window)) {
      counters.forEach(countUp);
    } else {
      var countObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            countUp(entry.target);
            countObserver.unobserve(entry.target);
          });
        },
        { threshold: 0.4 }
      );
      counters.forEach(function (el) {
        countObserver.observe(el);
      });
    }
  }

  /* ---------- Parallax in der Tiefe ---------- */

  var layers = Array.prototype.slice
    .call(document.querySelectorAll("[data-parallax]"))
    .map(function (el) {
      return { el: el, dist: parseFloat(el.getAttribute("data-parallax")) || 24 };
    });

  /* ---------- Ein Scroll-Takt für alles ---------- */

  var target = 0;
  var current = 0;
  var running = false;

  function draw() {
    current += (target - current) * 0.18;
    if (Math.abs(target - current) < 0.0005) {
      current = target;
      running = false;
    }
    if (progress) progress.style.transform = "scaleX(" + current.toFixed(4) + ")";
    if (running) requestAnimationFrame(draw);
  }

  function onScroll() {
    syncHeader();

    var max = document.documentElement.scrollHeight - window.innerHeight;
    target = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;

    if (!reduce && layers.length) {
      var vh = window.innerHeight;
      layers.forEach(function (layer) {
        var box = layer.el.getBoundingClientRect();
        if (box.bottom < -160 || box.top > vh + 160) return;
        var center = box.top + box.height / 2 - vh / 2;
        var offset = -(center / vh) * layer.dist;
        layer.el.style.transform = "translate3d(0," + offset.toFixed(2) + "px,0)";
      });
    }

    if (!running) {
      running = true;
      requestAnimationFrame(draw);
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();
})();
