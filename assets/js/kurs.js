/* ==========================================================================
   Bygger en kurssida utifrån datafilen i assets/js/kurser/.
   Du behöver normalt inte ändra i den här filen – redigera datafilerna.
   ========================================================================== */
(function () {
  "use strict";

  // Delrubrikerna som varje modul har, i den ordning de visas.
  // "nyckel" är namnet som används i datafilerna.
  var KATEGORIER = [
    { nyckel: "teori",             namn: "Teori",                  ikon: "bok" },
    { nyckel: "powerpoints",       namn: "PowerPoints",            ikon: "bildspel" },
    { nyckel: "videor",            namn: "Videor",                 ikon: "video" },
    { nyckel: "referenser",        namn: "Referenser",             ikon: "referens" },
    { nyckel: "ovningsuppgifter",  namn: "Övningsuppgifter",       ikon: "penna" },
    { nyckel: "traningsuppgifter", namn: "Träningsuppgifter",      ikon: "mal" },
    { nyckel: "examinerande",      namn: "Examinerande uppgifter", ikon: "exam", exam: true }
  ];

  var IKONER = {
    bok: '<path d="M3 5.5A1.5 1.5 0 0 1 4.5 4H9a3 3 0 0 1 3 3v13a2.5 2.5 0 0 0-2.5-2.5h-5A1.5 1.5 0 0 1 3 16z"/><path d="M21 5.5A1.5 1.5 0 0 0 19.5 4H15a3 3 0 0 0-3 3v13a2.5 2.5 0 0 1 2.5-2.5h5A1.5 1.5 0 0 0 21 16z"/>',
    bildspel: '<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M12 16v4M8 20h8M8 12l2.5-3 2 2L15 8"/>',
    video: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M10 9.2v5.6l4.8-2.8z"/>',
    referens: '<path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1.2 1.2"/><path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1.2-1.2"/>',
    penna: '<path d="M4 20h4L19.5 8.5a2.1 2.1 0 0 0-3-3L5 17z"/><path d="M14.5 7.5l3 3"/>',
    mal: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/>',
    exam: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 2.8h6v3H9z"/><path d="M9 13.5l2 2 4-4.5"/>',
    lista: '<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1"/><circle cx="4.5" cy="12" r="1"/><circle cx="4.5" cy="18" r="1"/>',
    extern: '<path d="M14 4h6v6"/><path d="M20 4l-9 9"/><path d="M18 14v4.5a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 4 18.5v-11A1.5 1.5 0 0 1 5.5 6H10"/>',
    pil: '<path d="M9 6l6 6-6 6"/>',
    upp: '<path d="M12 19V5M6 11l6-6 6 6"/>',
    oppna: '<path d="M7 10l5 5 5-5"/>',
    stang: '<path d="M7 14l5-5 5 5"/>'
  };

  function ikon(namn, klass) {
    return '<svg class="icon' + (klass ? " " + klass : "") + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
      (IKONER[namn] || "") + "</svg>";
  }

  function esc(text) {
    return String(text == null ? "" : text)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function vardnamn(url) {
    try { return new URL(url, location.href).hostname.replace(/^www\./, ""); }
    catch (e) { return ""; }
  }

  function antalText(n) {
    return n === 0 ? "Tom" : n + (n === 1 ? " länk" : " länkar");
  }

  function lankarIModul(modul) {
    return KATEGORIER.reduce(function (sum, k) {
      return sum + ((modul[k.nyckel] || []).length);
    }, 0);
  }

  // ---- Rendering ---------------------------------------------------------

  function renderaLank(l) {
    var vard = vardnamn(l.url);
    return '<li><a href="' + esc(l.url) + '" target="_blank" rel="noopener noreferrer">' +
      '<span class="link-main">' +
        '<span class="link-title">' + esc(l.titel) + "</span>" +
        (l.beskrivning ? '<span class="link-desc">' + esc(l.beskrivning) + "</span>" : "") +
        (vard ? '<span class="link-host">' + esc(vard) + "</span>" : "") +
      "</span>" +
      ikon("extern", "ext") +
      '<span class="visually-hidden"> (öppnas i ny flik)</span>' +
    "</a></li>";
  }

  function renderaKategori(kat, lankar) {
    var n = lankar.length;
    var innehall = n
      ? '<ul class="links">' + lankar.map(renderaLank).join("") + "</ul>"
      : '<p class="fold-empty">Inget material upplagt ännu.</p>';

    return '<details class="fold' + (kat.exam ? " fold--exam" : "") + '">' +
      "<summary>" +
        '<span class="fold-icon">' + ikon(kat.ikon) + "</span>" +
        '<span class="fold-title">' + esc(kat.namn) + "</span>" +
        '<span class="fold-count' + (n ? "" : " is-empty") + '">' + antalText(n) + "</span>" +
        ikon("pil", "chev") +
      "</summary>" +
      '<div class="fold-body">' + innehall + "</div>" +
    "</details>";
  }

  function renderaModul(modul, i) {
    var nr = i + 1;
    var id = "modul-" + nr;
    return '<section class="panel module" id="' + id + '" aria-labelledby="' + id + '-rubrik">' +
      '<header class="module-head">' +
        '<span class="module-badge" aria-hidden="true">' + nr + "</span>" +
        "<div>" +
          '<p class="module-eyebrow">Modul ' + nr + "</p>" +
          '<h2 id="' + id + '-rubrik">' + esc(modul.titel) + "</h2>" +
          (modul.beskrivning ? '<p class="module-desc">' + esc(modul.beskrivning) + "</p>" : "") +
        "</div>" +
        '<a class="module-top" href="#innehall">Till innehåll ↑</a>' +
      "</header>" +
      '<div class="sections">' +
        KATEGORIER.map(function (k) { return renderaKategori(k, modul[k.nyckel] || []); }).join("") +
      "</div>" +
    "</section>";
  }

  function renderaInnehall(moduler) {
    return '<nav class="panel toc" id="innehall" aria-labelledby="innehall-rubrik" tabindex="-1">' +
      '<div class="toc-head">' +
        '<h2 id="innehall-rubrik">' + ikon("lista") + "Innehåll</h2>" +
        '<div class="btn-row">' +
          '<button type="button" class="btn" data-alla="oppna">' + ikon("oppna") + "Fäll ut allt</button>" +
          '<button type="button" class="btn" data-alla="stang">' + ikon("stang") + "Fäll ihop allt</button>" +
        "</div>" +
      "</div>" +
      '<ol class="toc-list">' +
        moduler.map(function (m, i) {
          var n = lankarIModul(m);
          return '<li><a href="#modul-' + (i + 1) + '">' +
            '<span class="toc-num" aria-hidden="true">' + (i + 1) + "</span>" +
            '<span class="toc-text">' +
              '<span class="visually-hidden">Modul ' + (i + 1) + ": </span>" +
              '<span class="toc-title">' + esc(m.titel) + "</span>" +
              '<span class="toc-count">' + (n ? n + (n === 1 ? " länk" : " länkar") : "Inget material ännu") + "</span>" +
            "</span>" +
          "</a></li>";
        }).join("") +
      "</ol>" +
    "</nav>";
  }

  function rendera() {
    var root = document.getElementById("kurs");
    if (!root) return;

    var id = document.body.getAttribute("data-kurs");
    var kurs = (window.KURSER || {})[id];
    if (!kurs) {
      root.innerHTML = '<div class="notice">Hittade ingen kursdata för <strong>' + esc(id) +
        "</strong>. Kontrollera att datafilen laddas på sidan.</div>";
      return;
    }

    var moduler = kurs.moduler || [];

    // Hero
    var lead = document.querySelector("[data-kurs-beskrivning]");
    if (lead && kurs.beskrivning) lead.textContent = kurs.beskrivning;
    var meta = document.querySelector("[data-kurs-meta]");
    if (meta) {
      var totalt = moduler.reduce(function (s, m) { return s + lankarIModul(m); }, 0);
      meta.innerHTML =
        (kurs.poang ? '<span class="pill">' + esc(kurs.poang) + "</span>" : "") +
        '<span class="pill">' + moduler.length + (moduler.length === 1 ? " modul" : " moduler") + "</span>" +
        '<span class="pill">' + totalt + (totalt === 1 ? " länk" : " länkar") + "</span>";
    }

    root.innerHTML = renderaInnehall(moduler) +
      '<div class="modules">' + moduler.map(renderaModul).join("") + "</div>";

    // Fäll ut / fäll ihop allt
    root.addEventListener("click", function (e) {
      var knapp = e.target.closest("[data-alla]");
      if (!knapp) return;
      var oppna = knapp.getAttribute("data-alla") === "oppna";
      root.querySelectorAll("details.fold").forEach(function (d) { d.open = oppna; });
    });

    // Visa allt innehåll vid utskrift
    window.addEventListener("beforeprint", function () {
      root.querySelectorAll("details.fold").forEach(function (d) {
        d.dataset.varOppen = d.open ? "1" : "";
        d.open = true;
      });
    });
    window.addEventListener("afterprint", function () {
      root.querySelectorAll("details.fold").forEach(function (d) { d.open = d.dataset.varOppen === "1"; });
    });

    // Hoppa till rätt modul om sidan öppnas med t.ex. #modul-3
    if (location.hash) {
      var mal = document.getElementById(location.hash.slice(1));
      if (mal) mal.scrollIntoView();
    }
  }

  // Startsidan: fyll i antal moduler på kurskorten
  function fyllKurskort() {
    document.querySelectorAll("[data-kurskort]").forEach(function (el) {
      var kurs = (window.KURSER || {})[el.getAttribute("data-kurskort")];
      if (!kurs) return;
      var n = (kurs.moduler || []).length;
      el.textContent = n + (n === 1 ? " modul" : " moduler");
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    rendera();
    fyllKurskort();
  });
})();
