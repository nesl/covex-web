// COVEX project page: results filter, detail view, figure zoom, theme, section highlighting.
(function () {
  "use strict";

  // ---- theme toggle (per-viewer convenience only) ----
  var root = document.documentElement;
  var toggle = document.getElementById("theme-toggle");
  function setTheme(t) {
    if (t) { root.setAttribute("data-theme", t); } else { root.removeAttribute("data-theme"); }
    if (toggle) { toggle.textContent = (t || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")) === "dark" ? "Light" : "Dark"; }
  }
  try { setTheme(localStorage.getItem("covex-theme")); } catch (e) { setTheme(null); }
  if (toggle) {
    toggle.addEventListener("click", function () {
      var cur = root.getAttribute("data-theme") || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
      var next = cur === "dark" ? "light" : "dark";
      setTheme(next);
      try { localStorage.setItem("covex-theme", next); } catch (e) {}
    });
  }

  // ---- results filters ----
  // a half-width card left alone in its row spans the whole row (two-column layout only)
  function markLoneCards(grid) {
    var open = null;
    grid.querySelectorAll(".card").forEach(function (card) {
      card.classList.remove("lone");
      if (card.hidden) { return; }
      if (card.classList.contains("span2")) {
        if (open) { open.classList.add("lone"); }
        open = null;
      } else {
        open = open ? null : card;
      }
    });
    if (open) { open.classList.add("lone"); }
  }
  document.querySelectorAll(".cards").forEach(markLoneCards);

  document.querySelectorAll(".filters").forEach(function (bar) {
    var grid = document.getElementById(bar.getAttribute("data-target"));
    bar.querySelectorAll(".chip").forEach(function (chip) {
      chip.addEventListener("click", function () {
        bar.querySelectorAll(".chip").forEach(function (c) { c.setAttribute("aria-pressed", "false"); });
        chip.setAttribute("aria-pressed", "true");
        var f = chip.getAttribute("data-filter");
        grid.querySelectorAll(".card").forEach(function (card) {
          var cats = (card.getAttribute("data-cat") || "").split(" ");
          card.hidden = !(f === "all" || cats.indexOf(f) !== -1);
        });
        markLoneCards(grid);
      });
    });
  });

  // ---- lightbox ----
  var lb = document.getElementById("lightbox");
  var lbContent = document.getElementById("lightbox-content");
  function openBox(html) {
    lbContent.innerHTML = html;
    lb.classList.add("open");
    lb.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    lb.querySelector(".close").focus();
  }
  function closeBox() {
    lb.classList.remove("open");
    lb.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }
  lb.addEventListener("click", function (e) { if (e.target === lb || e.target.closest(".close")) { closeBox(); } });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") { closeBox(); } });

  document.querySelectorAll(".card .more").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var card = btn.closest(".card");
      var plot = card.querySelector(".plot").innerHTML;
      var title = card.querySelector("h3").innerHTML;
      var setting = card.querySelector(".setting") ? card.querySelector(".setting").outerHTML : "";
      var detail = card.querySelector(".detail").innerHTML;
      var caption = card.querySelector(".caption") ? card.querySelector(".caption").outerHTML : "";
      openBox('<h3>' + title + '</h3>' + setting + '<div class="imgs">' + plot + '</div>' + caption + detail);
    });
  });

  document.querySelectorAll("img.zoomable").forEach(function (img) {
    img.addEventListener("click", function () {
      var fig = img.closest("figure");
      var cap = fig && fig.querySelector("figcaption") ? "<p class='muted'>" + fig.querySelector("figcaption").innerHTML + "</p>" : "";
      var card = img.closest(".card");
      var title = card ? "<h3>" + card.querySelector("h3").innerHTML + "</h3>" : "";
      var legend = card && card.querySelector(".plot .legend") ? card.querySelector(".plot .legend").outerHTML : "";
      if (card && card.querySelector(".caption")) { cap = card.querySelector(".caption").outerHTML; }
      var cls = img.classList.contains("wide") ? "zoomed wide" : "zoomed";
      openBox(title + '<div class="imgs">' + legend + '<img class="' + cls + '" src="' + img.getAttribute("src") + '" alt="' + (img.getAttribute("alt") || "") + '"></div>' + cap);
    });
  });

  // ---- copy BibTeX ----
  var copyBtn = document.getElementById("copy-bib");
  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      var text = document.getElementById("bibtex").innerText;
      try {
        navigator.clipboard.writeText(text).then(function () {
          copyBtn.textContent = "Copied";
          setTimeout(function () { copyBtn.textContent = "Copy"; }, 1500);
        });
      } catch (e) {}
    });
  }

  // ---- highlight the current section in the nav ----
  var links = Array.prototype.slice.call(document.querySelectorAll(".nav a[href^='#']"));
  var targets = links.map(function (a) { return document.querySelector(a.getAttribute("href")); });
  if ("IntersectionObserver" in window) {
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          links.forEach(function (a) { a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id); });
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    targets.forEach(function (t) { if (t) { obs.observe(t); } });
  }
})();
