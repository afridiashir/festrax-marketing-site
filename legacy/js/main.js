(function () {
  "use strict";

  var root = document.documentElement;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Theme toggle ---------- */
  var themeBtn = document.querySelector(".theme-toggle");
  var systemDark = window.matchMedia("(prefers-color-scheme: dark)");

  function currentTheme() {
    var set = root.getAttribute("data-theme");
    if (set) return set;
    return systemDark.matches ? "dark" : "light";
  }
  function syncThemeLabel() {
    var next = currentTheme() === "dark" ? "light" : "dark";
    themeBtn.setAttribute("aria-label", "Switch to " + next + " theme");
  }
  if (themeBtn) {
    syncThemeLabel();
    themeBtn.addEventListener("click", function () {
      var next = currentTheme() === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("festrax-theme", next); } catch (e) {}
      syncThemeLabel();
    });
    systemDark.addEventListener && systemDark.addEventListener("change", syncThemeLabel);
  }

  /* ---------- Sticky nav border ---------- */
  var nav = document.getElementById("nav");
  var progress = document.querySelector(".scroll-progress");
  function onScroll() {
    nav.classList.toggle("is-scrolled", window.scrollY > 8);
    if (progress) {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.setProperty("--p", max > 0 ? (window.scrollY / max).toFixed(4) : 0);
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile menu ---------- */
  var menuBtn = document.querySelector(".menu-toggle");
  var menu = document.getElementById("mobile-menu");

  function setMenu(open) {
    menu.hidden = !open;
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    menuBtn.querySelector("use").setAttribute("href", open ? "#i-x" : "#i-menu");
    document.body.classList.toggle("menu-open", open);
  }
  menuBtn.addEventListener("click", function () { setMenu(menu.hidden); });
  menu.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !menu.hidden) { setMenu(false); menuBtn.focus(); } });
  window.addEventListener("resize", function () { if (window.innerWidth > 1024 && !menu.hidden) setMenu(false); });

  /* ---------- Falling petals in the hero ---------- */
  var hero = document.querySelector(".hero");
  if (hero && !reduceMotion) {
    var layer = document.createElement("div");
    layer.className = "petals";
    layer.setAttribute("aria-hidden", "true");
    var colours = ["#F2C9D3", "#E8AEBD", "#F7EBD3", "#F2C9D3", "#F3E6C0", "#E8BE4F"];
    var count = window.innerWidth < 768 ? 9 : 18;
    for (var p = 0; p < count; p++) {
      var petal = document.createElement("span");
      var dur = 11 + Math.random() * 9;
      petal.className = "petal";
      petal.style.setProperty("--x", (Math.random() * 100).toFixed(1) + "%");
      petal.style.setProperty("--s", (9 + Math.random() * 9).toFixed(0) + "px");
      petal.style.setProperty("--c", colours[p % colours.length]);
      petal.style.setProperty("--dur", dur.toFixed(1) + "s");
      petal.style.setProperty("--delay", (-Math.random() * dur).toFixed(1) + "s");
      petal.style.setProperty("--drift", ((Math.random() - 0.5) * 160).toFixed(0) + "px");
      layer.appendChild(petal);
    }
    hero.insertBefore(layer, hero.firstChild);
  }

  /* ---------- Scrolling hall names ---------- */
  var trust = document.querySelector(".trust");
  if (trust && !reduceMotion) {
    var logos = trust.querySelector(".trust-logos");
    Array.prototype.slice.call(logos.children).forEach(function (li) {
      var copy = li.cloneNode(true);
      copy.setAttribute("aria-hidden", "true");
      logos.appendChild(copy);
    });
    trust.classList.add("is-marquee");
  }

  /* ---------- Calendar cell indexes (for the pop-in stagger) ---------- */
  document.querySelectorAll(".cal-grid i").forEach(function (cell, n) { cell.style.setProperty("--i", n); });

  /* ---------- Scroll reveal ---------- */
  if (!reduceMotion && "IntersectionObserver" in window) {
    var groups = [
      [".s-head", ""],
      [".ba-side", ""],
      [".team-left .member", "from-left"],
      [".team-right .member", "from-right"],
      [".team-hub", "zoom"],
      ["#payments .split > div:first-child", "from-left"],
      [".rules-wrap", "from-right"],
      [".check-list li", ""],
      [".arches", ""],
      [".arch", ""],
      [".records", "from-left"],
      [".showcase-copy", "from-right"],
      [".highlights li", ""],
      [".price-card", "zoom"],
      [".site-copy", "from-left"],
      [".site-stage", "from-right"],
      [".faq", ""],
      [".invite", "zoom"],
      [".footer-grid > div", ""]
    ];
    var revealObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          revealObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });

    groups.forEach(function (g) {
      document.querySelectorAll(g[0]).forEach(function (el) {
        var siblings = Array.prototype.indexOf.call(el.parentNode.children, el);
        el.classList.add("reveal");
        if (g[1]) el.classList.add(g[1]);
        el.style.setProperty("--d", (Math.min(siblings, 5) * 0.1).toFixed(2) + "s");
        revealObs.observe(el);
      });
    });
  }

  /* ---------- Count-up numbers ---------- */
  function formatNum(n) { return Math.round(n).toLocaleString("en-US"); }
  var counters = document.querySelectorAll("[data-count]");
  if (!reduceMotion && "IntersectionObserver" in window) {
    var countObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        countObs.unobserve(el);
        var target = parseFloat(el.dataset.count);
        var prefix = el.dataset.prefix !== undefined ? el.dataset.prefix : "Rs ";
        var start = null;
        var duration = 1600;
        function step(ts) {
          if (!start) start = ts;
          var t = Math.min((ts - start) / duration, 1);
          var eased = 1 - Math.pow(1 - t, 3);
          el.textContent = prefix + formatNum(target * eased);
          if (t < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
      });
    }, { threshold: 0.6 });
    counters.forEach(function (el) { countObs.observe(el); });
  }

  /* ---------- Demo form ---------- */
  var form = document.getElementById("demo-form");
  var errorEl = document.getElementById("form-error");
  var success = document.getElementById("form-success");

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var fields = Array.prototype.slice.call(form.querySelectorAll("input, select"));
    var firstBad = null;
    fields.forEach(function (f) {
      var bad = !f.value.trim();
      if (f.type === "tel" && !bad) bad = f.value.replace(/\D/g, "").length < 10;
      f.setAttribute("aria-invalid", bad ? "true" : "false");
      if (bad && !firstBad) firstBad = f;
    });
    if (firstBad) {
      errorEl.hidden = false;
      firstBad.focus();
      return;
    }
    errorEl.hidden = true;

    // TODO: send the lead to your backend or CRM here, e.g.
    // fetch("/api/demo-requests", { method: "POST", body: new FormData(form) });

    var name = form.elements.name.value.trim().split(" ")[0];
    success.innerHTML = "<h3></h3><p></p>";
    success.querySelector("h3").textContent = "Shukriya, " + name + ".";
    success.querySelector("p").textContent =
      "We'll WhatsApp you within one working day to set up a demo for " + form.elements.hall.value.trim() + ".";
    form.hidden = true;
    success.hidden = false;
    success.setAttribute("tabindex", "-1");
    success.focus();
  });

  form.addEventListener("input", function (e) {
    if (e.target.getAttribute("aria-invalid") === "true" && e.target.value.trim()) {
      e.target.setAttribute("aria-invalid", "false");
    }
  });
})();
