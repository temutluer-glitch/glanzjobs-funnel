/* GlanzJobs Karriereseite, Version 1.1.0 (2026-12-10)
   1.1.0: Messpunkte fuer die Funnel-Erfassung, nur im Funnel (iframe): Scrolltiefe 25/50/75/100, gesehene Abschnitte,
          aufgeklappte haeufige Fragen, Klicks auf Knoepfe und Links, Ort des Knopfs "fortsetzen". Die Seite gibt sie per
          postMessage an karriere-ebene.js (ab 1.1); gesendet wird von hier nichts. Gemeldet wird nur Inhalt der Seite
          (Abschnittsname, Fragetext, Knopfname), nie eine Eingabe. Direkt geoeffnet misst die Seite nichts.
   Baut die Seite /karriere/<slug> aus den Feldern der Webflow-Sammlung "Karriereseiten".
   Die Vorlage liefert die Felder als verstecktes #ks-daten mit [data-f=<feld>], formatierte Texte als versteckte
   Rich-Text-Elemente mit demselben Attribut im Seiteninhalt (Webflow gibt Rich Text im Custom Code leer aus). Dieses Skript laeuft direkt dahinter.
   Aufbau fuer alle gleich, Optik je Eintrag: Farben, Formensprache, Ecken, Schrift, Hintergrundmotiv, Bilder, eigenes CSS.
   Im Funnel (iframe, siehe karriere-ebene.js) heissen die Knoepfe "fortsetzen" und geben an den Funnel zurueck;
   direkt geoeffnet fuehren sie zur Stelle und nehmen Werbeparameter aus der Adresse mit. Keine Kundendaten in dieser Datei. */
(function () {
  "use strict";
  var box = document.getElementById("ks-daten");
  if (!box) return;

  /* ---------- Felder lesen ---------- */
  function el(f) { var s = '[data-f="' + f + '"]'; return box.querySelector(s) || document.querySelector(s); }
  function t(f) { var e = el(f); return e ? (e.textContent || "").trim() : ""; }
  function bild(f) { var u = t(f); return /^https:\/\//i.test(u) ? u : ""; }
  function link(f) { var u = t(f); return /^https?:\/\//i.test(u) ? u : ""; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  /* Abschnitt: H4/H5/H6 = kleine Zeile, H1 bis H3 = Titel, Absatz = Text, Liste = Punkte ("a | b | c" wird geteilt) */
  function abschnitt(f) {
    var e = el(f), a = { klein: "", titel: "", text: [], punkte: [] };
    if (!e) return null;
    Array.prototype.forEach.call(e.querySelectorAll("h1,h2,h3,h4,h5,h6,p,li"), function (n) {
      var s = (n.textContent || "").replace(/[\u200b\u200d\ufeff]/g, "").replace(/\s+/g, " ").trim();
      if (!s || (n.tagName === "P" && n.closest("li"))) return;
      if (n.tagName === "LI") a.punkte.push(s.split("|").map(function (x) { return x.trim(); }));
      else if (n.tagName === "P") a.text.push(s);
      else if (/[456]/.test(n.tagName)) a.klein = s;
      else a.titel = s;
    });
    return a.titel || a.text.length || a.punkte.length ? a : null;
  }

  /* ---------- Farben ---------- */
  function hex(s, sonst) { s = (s || "").trim(); if (/^[0-9a-f]{6}$/i.test(s)) s = "#" + s; return /^#[0-9a-f]{6}$/i.test(s) ? s : sonst; }
  function rgb(h) { return [1, 3, 5].map(function (i) { return parseInt(h.substr(i, 2), 16); }); }
  function mix(a, b, n) { a = rgb(a); b = rgb(b); return "#" + a.map(function (x, i) { return ("0" + Math.round(x + (b[i] - x) * n).toString(16)).slice(-2); }).join(""); }
  function lum(h) { var c = rgb(h).map(function (x) { x /= 255; return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4); }); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; }
  function kontrast(a, b) { a = lum(a); b = lum(b); return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05); }
  function bisLesbar(h, ziel) { for (var i = 0; i < 40 && kontrast(h, "#ffffff") < ziel; i++) h = mix(h, "#000000", 0.08); return h; }
  var haupt = hex(t("hauptfarbe"), "#335e7b");
  var dunkel = bisLesbar(hex(t("dunkelfarbe"), bisLesbar(haupt, 9)), 7);
  var hell = hex(t("hellfarbe"), mix(haupt, "#ffffff", 0.93));
  var verlauf = dunkel, n;
  for (n = 0.6; n > 0; n -= 0.05) { verlauf = mix(dunkel, haupt, n); if (kontrast(verlauf, "#ffffff") >= 4.5) break; }
  if (kontrast(haupt, "#ffffff") < 2.5) verlauf = mix(dunkel, "#ffffff", 0.08); /* sehr helle Farben (Gelb) wuerden im Verlauf schmutzig */
  var auf = kontrast(haupt, "#ffffff") >= 2.5 ? "#ffffff" : "#111827"; /* gleiche Regel wie funnel.js 14.3 */
  /* Knopf auf der dunklen Flaeche: hebt sich die Hauptfarbe nicht ab (z. B. Blau auf Dunkelblau), wird er weiss */
  var sichtbar = kontrast(haupt, verlauf) >= 1.6;
  var form = t("formensprache").toLowerCase(); if (["keil", "welle", "bogen", "karte"].indexOf(form) < 0) form = "schlicht";
  var radius = { eckig: "0px", weich: "8px", rund: "22px" }[t("ecken").toLowerCase()] || "8px";
  var knopf = { eckig: "0px", weich: "8px", rund: "99px" }[t("ecken").toLowerCase()] || "8px";
  var schrift = t("schrift").replace(/[^A-Za-z0-9 ]/g, "").trim();
  if (schrift && schrift !== "Inter") {
    var l = document.createElement("link"); l.rel = "stylesheet";
    l.href = "https://fonts.googleapis.com/css2?family=" + schrift.replace(/ /g, "+") + ":wght@400;500;600;700;800&display=swap";
    document.head.appendChild(l);
  }
  var fokus = {};
  t("bildausschnitte").split(/[;\n]/).forEach(function (z) {
    var m = z.trim().match(/^([a-z0-9-]+)\s+(\d{1,3}%\s+\d{1,3}%)$/i); if (m) fokus[m[1].toLowerCase()] = m[2];
  });

  /* ---------- Bausteine ---------- */
  var I = {
    auto: '<path d="M3 16v-3l2-5a2 2 0 0 1 2-1h10a2 2 0 0 1 2 1l2 5v3z"/><path d="M3 13h18"/><circle cx="7.5" cy="16.5" r="1.8"/><circle cx="16.5" cy="16.5" r="1.8"/>',
    uhr: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    team: '<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.3"/><path d="M3.5 19a5.5 5.5 0 0 1 11 0M14.5 14.5a4.5 4.5 0 0 1 6 4.5"/>',
    geld: '<rect x="2.5" y="6" width="19" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 9v.01M18 15v.01"/>',
    geschenk: '<rect x="3.5" y="9" width="17" height="11" rx="1"/><path d="M2.5 9h19M12 9v11M12 9c-1-3-5-4-5-1.5S10 9 12 9c2 0 5 0 5-1.5S13 6 12 9"/>',
    urlaub: '<path d="M12 21V11M4 11a8 8 0 0 1 16 0z"/><path d="M8 21h8"/>',
    schule: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5M22 9v6"/>',
    werkzeug: '<path d="M14.5 5.5a4 4 0 0 0-5 5L3 17l4 4 6.5-6.5a4 4 0 0 0 5-5l-2.5 2.5-2.5-.5-.5-2.5z"/>',
    haus: '<path d="M3 11l9-7 9 7"/><path d="M5 9.5V20h14V9.5"/><path d="M10 20v-6h4v6"/>',
    herz: '<path d="M12 20s-7-4.4-8.5-9A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8.5 4c-1.5 4.6-8.5 9-8.5 9z"/>',
    ort: '<path d="M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>',
    schild: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
    kalender: '<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    haken: '<path d="M5 13l4 4L19 7"/>',
    zurueck: '<path d="M15 5l-7 7 7 7"/>'
  };
  function icon(x) { return '<svg class="ks-i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (I[x] || I.haken) + "</svg>"; }
  function img(feld, schluessel, alt, sofort) {
    var u = bild(feld); if (!u) return "";
    return '<img src="' + esc(u) + '" alt="' + esc(alt || "") + '"' + (fokus[schluessel] ? ' style="object-position:' + fokus[schluessel] + '"' : "") + (sofort ? ' fetchpriority="high"' : ' loading="lazy"') + ">";
  }
  function kopf(a) {
    return (a.klein ? '<p class="ks-klein">' + esc(a.klein) + "</p>" : "") + (a.titel ? "<h2>" + esc(a.titel) + "</h2>" : "");
  }
  function absaetze(a) { return a.text.map(function (x) { return '<p class="ks-text">' + esc(x) + "</p>"; }).join(""); }
  function liste(cls, p, fn) { return p.length ? '<ul class="' + cls + '">' + p.map(function (x, i) { return "<li>" + fn(x, i) + "</li>"; }).join("") + "</ul>" : ""; }
  function paar(x) { return "<h3>" + esc(x[0]) + "</h3>" + (x[1] ? "<p>" + esc(x.slice(1).join(" | ")) + "</p>" : ""); }
  function mitStrich(x) { return x.length > 1; }
  function ohneStrich(x) { return x.length === 1; }

  var imFunnel = window.parent !== window;
  var ziel = "/job/" + encodeURIComponent(t("funnel-kennung")) + location.search;
  function cta(direkt, funnel, cls) { return '<a class="ks-btn ' + (cls || "") + '" href="' + esc(ziel) + '" data-ks="weiter">' + (imFunnel ? funnel : direkt) + "</a>"; }

  /* Kante der farbigen Flaeche: Computer = senkrecht neben dem Foto, Handy = waagerecht unter dem Foto */
  var K = {
    keil: ["M0 0H58L44 100H0Z", "M58 0H59.2L45.2 100H44Z", "M0 100L100 0V100Z"],
    welle: ["M0 0H49C59 22 43 42 50 62C55 78 47 88 49 100H0Z", "M49 0H50.2C60.2 22 44.2 42 51.2 62C56.2 78 48.2 88 50.2 100H49C47 88 55 78 50 62C43 42 59 22 49 0Z", "M0 60C20 0 38 10 55 50C70 85 88 60 100 20V100H0Z"],
    bogen: ["M0 0H45C57 28 57 72 45 100H0Z", "M45 0H46.2C58.2 28 58.2 72 46.2 100H45C57 72 57 28 45 0Z", "M0 100C25 -20 75 -20 100 100Z"],
    schlicht: ["M0 0H50V100H0Z", "", ""],
    karte: ["", "", ""]
  }[form];
  function svg(cls, d, d2) { return d ? '<svg class="' + cls + '" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="' + cls + '-v" x1="0" y1="0" x2="' + (cls === "ks-kante" ? "0.6" : "1") + '" y2="1"><stop offset="0" stop-color="' + dunkel + '"/><stop offset="1" stop-color="' + verlauf + '"/></linearGradient></defs><path fill="' + (cls === "ks-kante" ? "url(#ks-kante-v)" : dunkel) + '" d="' + d + '"/>' + (d2 ? '<path fill="' + haupt + '" d="' + d2 + '"/>' : "") + "</svg>" : ""; }

  /* ---------- Seite ---------- */
  var firma = t("firma"), logoU = bild("logo");
  var logo = logoU ? '<img class="ks-logo" src="' + esc(logoU) + '" alt="' + esc(firma) + '">' : '<b class="ks-logo">' + esc(firma) + "</b>";
  var a, teile = [], band = 0;
  function sektion(name, inhalt, id) {
    var soft = band++ % 2 === 1;
    teile.push('<section class="ks-band' + (soft ? " ks-soft" : "") + '" data-ks-a="' + name + '"' + (id ? ' id="' + id + '"' : "") + ">" +
      (soft && form === "welle" ? '<svg class="ks-wo" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 100V60C25 0 45 10 60 50C75 85 90 60 100 30V100Z"/></svg>' : "") +
      '<div class="ks-wrap">' + inhalt + "</div></section>");
  }

  var html = '<header class="ks-top"><div class="ks-wrap">' +
    (imFunnel ? '<button type="button" class="ks-zurueck" data-ks="zurueck">' + icon("zurueck") + "Zurück</button>" : "") + logo +
    cta("Jetzt bewerben", "Weiter", "ks-btn-s") + "</div></header><main>";

  html += '<section class="ks-hero" data-ks-a="titel"><div class="ks-foto">' + img("bild-titel", "titel", t("stelle") + " bei " + firma, true) + "</div>" + svg("ks-kante", K[0], K[1]) +
    '<div class="ks-panel">' + svg("ks-kante-h", K[2]) + '<div class="ks-wrap"><div class="ks-inhalt">' +
    (t("eckzeile") ? '<p class="ks-ort">' + icon("ort") + "<span>" + esc(t("eckzeile")) + "</span></p>" : "") +
    "<h1>" + esc(t("stelle")) + (t("zusatzzeile") ? "<small>" + esc(t("zusatzzeile")) + "</small>" : "") + "</h1>" +
    (t("einleitung") ? '<p class="ks-lead">' + esc(t("einleitung")) + "</p>" : "") +
    '<div class="ks-cta">' + cta("In 60 Sekunden bewerben", "Bewerbung fortsetzen") + '<button type="button" class="ks-btn ks-geist" data-ks="mehr">Mehr zur Stelle</button></div>' +
    "</div></div></div></section>";

  if ((a = abschnitt("eckdaten"))) html += '<section class="ks-eck" id="ks-mehr" data-ks-a="eckdaten"><div class="ks-wrap">' + liste("ks-eckdaten", a.punkte, function (x) { return icon(x[0]) + "<div><b>" + esc(x[1] || x[0]) + "</b>" + (x[2] ? "<p>" + esc(x[2]) + "</p>" : "") + "</div>"; }) + "</div></section>";
  if ((a = abschnitt("unternehmen"))) sektion("unternehmen", kopf(a) + absaetze(a) + liste("ks-zahlen", a.punkte, function (x) { return "<b>" + esc(x[0]) + "</b><p>" + esc(x[1] || "") + "</p>"; }));
  if ((a = abschnitt("rolle"))) sektion("rolle", '<div class="ks-split"><div>' + kopf(a) + absaetze(a) + liste("ks-punkte", a.punkte, function (x) { return "<span>" + esc(x.join(" | ")) + "</span>"; }) + "</div>" + (bild("bild-rolle") ? '<div class="ks-bild ks-r">' + img("bild-rolle", "rolle", "Team " + firma) + "</div>" : "") + "</div>", "ks-rolle");
  if ((a = abschnitt("vorteile"))) sektion("vorteile", '<div class="ks-split ks-umg">' + (bild("bild-vorteile") ? '<div class="ks-bild ks-l">' + img("bild-vorteile", "vorteile", "Arbeiten bei " + firma) + "</div>" : "") + "<div>" + kopf(a) + absaetze(a) +
    liste("ks-top3", a.punkte.filter(mitStrich), function (x) { return icon(x[0]) + "<b>" + esc(x[1]) + "</b>"; }) +
    liste("ks-haken", a.punkte.filter(ohneStrich), function (x) { return icon("haken") + "<span>" + esc(x[0]) + "</span>"; }) + "</div></div>");
  if ((a = abschnitt("profil"))) sektion("profil", kopf(a) + absaetze(a) + liste("ks-profil", a.punkte, paar));
  if ((a = abschnitt("alltag"))) sektion("alltag", kopf(a) + liste("ks-worte", a.text.join("|").split("|").map(function (x) { return x.trim(); }).filter(Boolean), esc) +
    liste("ks-karten", a.punkte.filter(mitStrich), function (x, i) { return img("bild-alltag-" + (i + 1), "alltag" + (i + 1), x[0]) + "<div>" + paar(x) + "</div>"; }) +
    liste("ks-punkte ks-zwei", a.punkte.filter(ohneStrich), function (x) { return "<span>" + esc(x[0]) + "</span>"; }));
  if ((a = abschnitt("ablauf"))) sektion("ablauf", kopf(a) + absaetze(a) + liste("ks-schritte", a.punkte, function (x, i) { return '<i aria-hidden="true">' + (i + 1) + "</i>" + paar(x); }));
  if ((a = abschnitt("antworten"))) sektion("antworten", kopf(a) + absaetze(a) + '<div class="ks-faq">' + a.punkte.map(function (x) { return "<details><summary>" + esc(x[0]) + "</summary><p>" + esc(x.slice(1).join(" | ")) + "</p></details>"; }).join("") + "</div>");
  html += teile.join("");
  if ((a = abschnitt("abschluss"))) html += '<section class="ks-ende" data-ks-a="abschluss"><div class="ks-wrap"><div>' + kopf(a) + absaetze(a) + "</div>" + cta("Jetzt bewerben", "Bewerbung fortsetzen") + "</div></section>";
  var imp = link("impressum-link"), ds = link("datenschutz-link");
  html += '</main><footer class="ks-fuss"><div class="ks-wrap">' + logo + "<span>" + esc(firma) + "</span><nav>" +
    (imp ? '<a href="' + esc(imp) + '" target="_blank" rel="noopener">Impressum</a>' : "") + (ds ? '<a href="' + esc(ds) + '" target="_blank" rel="noopener">Datenschutz</a>' : "") + "</nav></div></footer>";

  var ks = document.createElement("div");
  ks.className = "ks ks-f-" + form + (imFunnel ? " ks-im-funnel" : "");
  var S = { "--h": haupt, "--auf": auf, "--d": dunkel, "--v": verlauf, "--s": hell, "--k": bisLesbar(haupt, 4.8), "--z": mix(haupt, "#ffffff", 0.75), "--bh": sichtbar ? haupt : "#ffffff", "--ba": sichtbar ? auf : dunkel, "--r": radius, "--kr": knopf };
  Object.keys(S).forEach(function (x) { ks.style.setProperty(x, S[x]); });
  if (schrift) ks.style.setProperty("--f", '"' + schrift + '"');
  if (bild("hintergrundmotiv")) { ks.style.setProperty("--motiv", 'url("' + bild("hintergrundmotiv").replace(/["\\]/g, "") + '")'); ks.classList.add("ks-mit-motiv"); }
  ks.innerHTML = html;
  box.parentNode.insertBefore(ks, box);
  if (t("eigenes-css")) { var st = document.createElement("style"); st.textContent = t("eigenes-css"); document.head.appendChild(st); }

  /* ---------- Bedienung ---------- */
  function melden(was, ort) { window.parent.postMessage({ gj: was, ort: ort || "" }, location.origin); }
  /* Messpunkt an die Ebene (nur im Funnel). Fehler bleiben folgenlos, die Seite darf davon nie abhaengen. */
  function mess(was, wert) { if (!imFunnel) return; try { window.parent.postMessage({ gj: "karriere-mess", was: was, wert: String(wert).slice(0, 300) }, location.origin); } catch (e) {} }
  ks.addEventListener("click", function (e) {
    var l = e.target.closest && e.target.closest(".ks-fuss nav a");
    if (l) { mess("klick", /impressum/i.test(l.textContent) ? "impressum" : "datenschutz"); return; }
    var b = e.target.closest && e.target.closest("[data-ks]"); if (!b) return;
    var was = b.getAttribute("data-ks");
    /* kein Sprung per #anker: das gaebe im Funnel einen zusaetzlichen Zurueck-Schritt am Handy */
    if (was === "mehr") { mess("klick", "mehr"); var m = document.getElementById("ks-mehr") || document.getElementById("ks-rolle"); if (m) m.scrollIntoView({ behavior: "smooth" }); return; }
    if (imFunnel) {
      e.preventDefault();
      if (was === "weiter") melden("karriere-weiter", b.closest(".ks-top") ? "oben" : b.closest(".ks-ende") ? "ende" : "titel");
      else melden("karriere-zurueck");
    }
  });
  if (imFunnel) {
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") melden("karriere-zurueck", "esc"); });
    melden("karriere-bereit");
    try { messen(); } catch (e) {}
  }

  /* ---------- Messpunkte (1.1.0): jeder hoechstens einmal je Seitenaufruf ---------- */
  function messen() {
    /* Die Ebene ist zu, wenn das Fenster keine Hoehe hat: dann nichts messen. */
    function sichtbar() { return (window.innerHeight || 0) > 0; }
    var marken = [25, 50, 75, 100], takt = 0;
    function scrollen() {
      var de = document.documentElement, hoch = Math.max(de.scrollHeight, document.body ? document.body.scrollHeight : 0);
      if (!sichtbar() || !hoch) return;
      var p = ((window.pageYOffset || de.scrollTop || 0) + window.innerHeight) / hoch * 100;
      while (marken.length && p >= marken[0] - 1) mess("scroll", marken.shift());   /* 1 Prozent Spiel: Rundung am Seitenende */
    }
    window.addEventListener("scroll", function () { if (!takt) takt = setTimeout(function () { takt = 0; scrollen(); }, 200); }, { passive: true });
    setTimeout(scrollen, 1000);   /* was ohne Scrollen schon zu sehen ist */

    /* Abschnitt gilt als gesehen, wenn er eine Sekunde lang zur Haelfte im Bild ist (oder das halbe Bild fuellt) */
    if ("IntersectionObserver" in window) {
      var warten = {}, stufen = [], i;
      for (i = 0; i <= 20; i++) stufen.push(i / 20);
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (x) {
          var n = x.target.getAttribute("data-ks-a");
          var drin = x.isIntersecting && (x.intersectionRatio >= 0.5 || x.intersectionRect.height >= window.innerHeight * 0.5);
          if (drin && !warten[n]) warten[n] = setTimeout(function () {
            warten[n] = 0;
            if (!sichtbar()) return;   /* Ebene inzwischen zu: beim naechsten Mal neu zaehlen */
            mess("abschnitt", n); io.unobserve(x.target);
          }, 1000);
          if (!drin && warten[n]) { clearTimeout(warten[n]); warten[n] = 0; }
        });
      }, { threshold: stufen });
      Array.prototype.forEach.call(ks.querySelectorAll("[data-ks-a]"), function (s) { io.observe(s); });
    }

    Array.prototype.forEach.call(ks.querySelectorAll(".ks-faq details"), function (dt) {
      var gemeldet = false;
      dt.addEventListener("toggle", function () {
        if (!dt.open || gemeldet) return;
        gemeldet = true; var su = dt.querySelector("summary"); mess("faq", su ? (su.textContent || "").replace(/\s+/g, " ").trim() : "");
      });
    });
  }
})();
