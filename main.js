/* ==========================================================================
   NEER — main.js
   Field instrument gauge, hand-built SVG charts, filters, demo forms.
   No libraries. Everything seeks to a final state for reduced motion.
   ========================================================================== */
(function () {
  "use strict";

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var SVGNS = "http://www.w3.org/2000/svg";

  /* ---------- mobile navigation ---------- */
  var toggle = document.querySelector("[data-nav-toggle]");
  var nav = document.querySelector("[data-nav]");

  function closeNav() {
    if (!nav || !toggle) return;
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    document.body.classList.remove("nav-open");
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", open ? "false" : "true");
      nav.classList.toggle("open", !open);
      document.body.classList.toggle("nav-open", !open);
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) closeNav();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeNav();
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 1020) closeNav();
    });
  }

  /* ---------- current page in nav ---------- */
  var here = window.location.pathname.split("/").pop() || "index.html";
  if (here === "") here = "index.html";
  document.querySelectorAll("[data-nav] a").forEach(function (a) {
    var href = (a.getAttribute("href") || "").split("#")[0];
    if (href === here) a.setAttribute("aria-current", "page");
  });

  /* ---------- reveal on scroll ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if (revealEls.length) {
    if (reduce || !("IntersectionObserver" in window)) {
      revealEls.forEach(function (el) { el.classList.add("in"); });
    } else {
      var revealObs = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("in");
          revealObs.unobserve(entry.target);
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
      revealEls.forEach(function (el) { revealObs.observe(el); });
    }
  }

  /* ---------- live groups (meters, budget bars) ---------- */
  var liveGroups = document.querySelectorAll("[data-live]");
  if (liveGroups.length) {
    if (reduce || !("IntersectionObserver" in window)) {
      liveGroups.forEach(function (el) { el.classList.add("is-live"); });
    } else {
      var liveObs = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-live");
          liveObs.unobserve(entry.target);
        });
      }, { threshold: 0.25 });
      liveGroups.forEach(function (el) { liveObs.observe(el); });
    }
  }

  /* ---------- health gauge ---------- */
  var gauge = document.querySelector("[data-gauge]");
  if (gauge) {
    var score = parseFloat(gauge.getAttribute("data-gauge") || "0");
    var arc = gauge.querySelector("[data-gauge-arc]");
    var needle = gauge.querySelector("[data-needle]");
    var num = gauge.querySelector("[data-gauge-num]");
    var ticks = gauge.querySelector("[data-gauge-ticks]");
    var cx = 140, cy = 148;

    if (ticks) {
      for (var i = 0; i <= 20; i++) {
        var angle = (150 + i * 12) * Math.PI / 180;
        var major = i % 5 === 0;
        var r1 = major ? 84 : 89;
        var r2 = 100;
        var ln = document.createElementNS(SVGNS, "line");
        ln.setAttribute("x1", (cx + Math.cos(angle) * r1).toFixed(2));
        ln.setAttribute("y1", (cy + Math.sin(angle) * r1).toFixed(2));
        ln.setAttribute("x2", (cx + Math.cos(angle) * r2).toFixed(2));
        ln.setAttribute("y2", (cy + Math.sin(angle) * r2).toFixed(2));
        if (major) ln.setAttribute("class", "major");
        ticks.appendChild(ln);
        if (i === 0 || i === 10 || i === 20) {
          var tx = document.createElementNS(SVGNS, "text");
          tx.setAttribute("x", (cx + Math.cos(angle) * 71).toFixed(2));
          tx.setAttribute("y", (cy + Math.sin(angle) * 71 + 3).toFixed(2));
          tx.setAttribute("text-anchor", "middle");
          tx.textContent = i === 0 ? "0" : i === 20 ? "100" : "50";
          ticks.appendChild(tx);
        }
      }
    }

    var arcLength = 0;
    if (arc) {
      arcLength = arc.getTotalLength();
      arc.style.strokeDasharray = arcLength;
      arc.style.strokeDashoffset = reduce ? String(arcLength * (1 - score / 100)) : String(arcLength);
    }
    if (needle) needle.style.setProperty("--needle", "-120deg");

    function settleGauge() {
      if (arc) arc.style.strokeDashoffset = String(arcLength * (1 - score / 100));
      if (needle) needle.style.setProperty("--needle", (-120 + (240 * score / 100)).toFixed(2) + "deg");
      if (num) countTo(num, score, 1500);
      gauge.classList.add("is-live");
    }

    function countTo(el, target, duration) {
      if (reduce) { el.textContent = String(Math.round(target)); return; }
      var start = performance.now();
      function frame(now) {
        var p = Math.min((now - start) / duration, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = String(Math.round(target * eased));
        if (p < 1) requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    }

    if (reduce || !("IntersectionObserver" in window)) {
      settleGauge();
    } else {
      var gaugeObs = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          settleGauge();
          gaugeObs.disconnect();
        });
      }, { threshold: 0.4 });
      gaugeObs.observe(gauge);
    }
  }

  /* ---------- charts ---------- */
  var CHARTS = {
    do: {
      type: "line",
      color: "line-do",
      labels: ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],
      values: [4.2, 4.6, 3.9, 4.4, 5.0, 4.7, 4.2, 4.8, 5.2, 5.5, 5.4, 5.8],
      ticks: [0, 2, 4, 6, 8],
      unit: "mg/L",
      valueFmt: function (v) { return v.toFixed(1); }
    },
    birds: {
      type: "bar",
      color: "line-do",
      labels: ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],
      values: [24, 28, 31, 35, 38, 34, 29, 27, 33, 41, 44, 46],
      ticks: [0, 10, 20, 30, 40, 50],
      unit: "species",
      valueFmt: function (v) { return String(v); }
    },
    turbidity: {
      type: "line",
      color: "line-turbidity",
      labels: ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],
      values: [39, 36, 34, 31, 29, 35, 43, 40, 30, 24, 21, 18],
      ticks: [0, 10, 20, 30, 40, 50],
      unit: "NTU",
      valueFmt: function (v) { return String(v); }
    }
  };

  function num(n) { return Number(n).toFixed(2).replace(/\.?0+$/, ""); }

  function buildChart(host) {
    var cfg = CHARTS[host.getAttribute("data-chart")];
    if (!cfg) return;
    var W = 740, H = 286;
    var pad = { l: 38, r: 16, t: 22, b: 36 };
    var iw = W - pad.l - pad.r;
    var ih = H - pad.t - pad.b;
    var max = cfg.ticks[cfg.ticks.length - 1];
    var n = cfg.values.length;
    var step = iw / n;
    var baseline = pad.t + ih;
    var parts = [];

    // grid + y labels
    cfg.ticks.forEach(function (t) {
      var y = pad.t + ih - (t / max) * ih;
      parts.push('<line class="grid-line" x1="' + pad.l + '" y1="' + num(y) + '" x2="' + (W - pad.r) + '" y2="' + num(y) + '"/>');
      parts.push('<text class="axis-label" x="' + (pad.l - 9) + '" y="' + num(y + 3) + '" text-anchor="end">' + t + "</text>");
    });

    // x labels
    cfg.labels.forEach(function (label, i) {
      var x = cfg.type === "bar" ? pad.l + step * i + step / 2 : pad.l + step * (i + 0.5);
      parts.push('<text class="axis-label" x="' + num(x) + '" y="' + (H - 12) + '" text-anchor="middle">' + label + "</text>");
    });

    // baseline
    parts.push('<line class="grid-line" x1="' + pad.l + '" y1="' + baseline + '" x2="' + (W - pad.r) + '" y2="' + baseline + '"/>');
    parts.push('<text class="axis-title" x="' + pad.l + '" y="' + (pad.t - 8) + '">' + cfg.unit.toUpperCase() + "</text>");

    if (cfg.type === "bar") {
      var bw = step * 0.5;
      cfg.values.forEach(function (v, i) {
        var h = (v / max) * ih;
        var x = pad.l + step * i + (step - bw) / 2;
        var isNow = i === n - 1;
        parts.push('<rect class="chart-bar' + (isNow ? " is-now" : "") + '" x="' + num(x) + '" y="' + num(baseline - h) + '" width="' + num(bw) + '" height="' + num(h) + '" style="--d:' + (i * 26) + 'ms"/>');
      });
      var last = cfg.values[n - 1];
      var lastH = (last / max) * ih;
      var lastX = pad.l + step * (n - 1) + step / 2;
      parts.push('<text class="chart-bar-label" x="' + num(lastX) + '" y="' + num(baseline - lastH - 8) + '" text-anchor="middle">' + last + "</text>");
    } else {
      var pts = cfg.values.map(function (v, i) {
        var x = pad.l + step * (i + 0.5);
        var y = pad.t + ih - (v / max) * ih;
        return [x, y];
      });
      var lineD = pts.map(function (p, i) { return (i ? "L" : "M") + num(p[0]) + " " + num(p[1]); }).join(" ");
      var areaD = lineD + " L" + num(pts[n - 1][0]) + " " + baseline + " L" + num(pts[0][0]) + " " + baseline + " Z";
      parts.push('<path class="chart-area" d="' + areaD + '" fill="' + (cfg.color === "line-turbidity" ? "var(--glacier)" : "var(--acid)") + '" opacity=".07"/>');
      parts.push('<path class="chart-line ' + cfg.color + ' chart-draw" d="' + lineD + '"/>');
      pts.forEach(function (p, i) {
        parts.push('<circle class="chart-dot ' + cfg.color + '" cx="' + num(p[0]) + '" cy="' + num(p[1]) + '" r="' + (i === n - 1 ? 4 : 2.6) + '"/>');
      });
      var lastP = pts[n - 1];
      parts.push('<text class="chart-bar-label" x="' + num(lastP[0]) + '" y="' + num(lastP[1] - 10) + '" text-anchor="end">' + cfg.valueFmt(cfg.values[n - 1]) + "</text>");
    }

    host.innerHTML = '<svg viewBox="0 0 ' + W + " " + H + '" role="presentation" focusable="false" aria-hidden="true">' + parts.join("") + "</svg>";

    var line = host.querySelector(".chart-draw");
    if (line) {
      var len = line.getTotalLength();
      line.style.strokeDasharray = len;
      line.style.strokeDashoffset = reduce ? "0" : String(len);
      line.style.transition = reduce ? "none" : "stroke-dashoffset 1.5s cubic-bezier(.22,.78,.24,1) .15s";
    }

    if (reduce || !("IntersectionObserver" in window)) {
      host.classList.add("in");
      if (line) line.style.strokeDashoffset = "0";
    } else {
      var obs = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          host.classList.add("in");
          if (line) line.style.strokeDashoffset = "0";
          obs.disconnect();
        });
      }, { threshold: 0.25 });
      obs.observe(host);
    }
  }

  document.querySelectorAll("[data-chart]").forEach(buildChart);

  /* ---------- contour drawing ---------- */
  document.querySelectorAll("[data-draw]").forEach(function (svg) {
    var paths = svg.querySelectorAll(".draw");
    if (!paths.length) return;
    paths.forEach(function (p, i) {
      var len = 0;
      try { len = p.getTotalLength(); } catch (err) { len = 0; }
      if (!len) return;
      p.style.strokeDasharray = len;
      p.style.strokeDashoffset = reduce ? "0" : String(len);
      p.style.transition = reduce ? "none" : "stroke-dashoffset 2s cubic-bezier(.22,.78,.24,1) " + (i * 0.09) + "s";
    });
    if (reduce || !("IntersectionObserver" in window)) return;
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        paths.forEach(function (p) { p.style.strokeDashoffset = "0"; });
        obs.disconnect();
      });
    }, { threshold: 0.2 });
    obs.observe(svg);
  });

  /* ---------- field-note filters ---------- */
  var filterButtons = document.querySelectorAll("[data-filter]");
  var notes = document.querySelectorAll("[data-note]");
  var noteCount = document.querySelector("[data-note-count]");
  if (filterButtons.length && notes.length) {
    filterButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var filter = btn.getAttribute("data-filter");
        var shown = 0;
        filterButtons.forEach(function (b) { b.setAttribute("aria-pressed", String(b === btn)); });
        notes.forEach(function (card) {
          var match = filter === "all" || card.getAttribute("data-tag") === filter;
          card.hidden = !match;
          if (match) shown++;
        });
        if (noteCount) {
          noteCount.textContent = shown + (shown === 1 ? " note" : " notes");
        }
      });
    });
  }

  /* ---------- demo forms ---------- */
  document.querySelectorAll("form[data-demo]").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var note = form.querySelector("[data-form-note]");
      if (note) {
        note.hidden = false;
        note.setAttribute("role", "status");
      }
      form.reset();
    });
  });

  /* ---------- current year in footer ---------- */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });
})();
