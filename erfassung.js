/* erfassung.js – Funnel-Erfassung (PROJ-30), Version 1.1.0 (2026-12-10)
   1.1.0: Karriereseite (Ebene über dem Funnel, karriere-ebene.js ab 1.1): neue Ereignisart „karriere“ für geöffnet,
          zurück, weiter, Scrolltiefe, gesehene Abschnitte, aufgeklappte häufige Fragen, Klicks und die aktive Lesezeit.
          Solange die Ebene offen ist, steht die Uhr der Frage dahinter still (vorher zählte die Lesezeit zur Frage).
          Messpunkte der Karriereseite werden bis zu 5 Sekunden gesammelt, damit eine gelesene Seite wenige Sendungen
          kostet. Ohne Karriereseite ändert sich nichts. Die Annahmestelle muss die Art „karriere“ kennen (sonst weist
          sie die ganze Sendung ab): erst die Annahmestelle ausrollen, dann dieses Skript.
   1.0.4: Nach einer Absage geht derselbe Besuch weiter (EC-16): Zurück-Knopf aus dem Zwischenspeicher des Browsers
          (pageshow persisted) oder Absage in neuem Tab (mittlere Maustaste, Strg-/Cmd-/Umschalt-/Alt-Klick). Vorher
          blieb die Erfassung nach jeder Absage stumm. Die mittlere Maustaste meldet jetzt auch eine Absage.
   1.0.3: Großer Funnel (AC-30, AC-31): Einstiegsseiten als Schritte _intro_start/_intro_benefits/_intro_aufgaben vor den
          Fragen, Antwort auf „Kommst Du aus …?“, Block „einstieg“ in der Definition. Ohne Großen Funnel unverändert.
   1.0.2: startet erst bei DOMContentLoaded, damit die Reihenfolge der Skripte im Footer egal ist (Webflow hängt
          registrierte Skripte ohne defer an; funnel.js und Formly sind bis DOMContentLoaded immer gelaufen).
   1.0.1: KA-Nummer auch aus #gj-ka (Feld-Bindung im Footer der Vorlage); Schritte zählen erst, wenn sie wirklich
          auf dem Bildschirm sind (Großer Funnel: Einstiegsseiten verdecken die Fragen, ohne sie selbst auszublenden).
   Beobachtet die von funnel.js vorbereitete Bewerbungsseite und meldet jeden Klickweg sofort an die eigene
   Annahmestelle https://erfassung.glanzjobs.de (von dort weiter an Tinybird, Frankfurt):
   Besuch, Definition der Fragen (mit Prüfsumme), Schritt sichtbar, Antwort (beim Weitergehen), Herkunft
   („Woher kommst Du?“), Direkte Absage, Bewerbung, aktive Zeit je Schritt.
   Grenzen (verbindlich, spec.md AC-14 bis AC-18):
   - liest nur; schreibt keine Cookies, keinen lokalen oder Sitzungs-Speicher, nichts in den dataLayer,
     keine Formularfelder; ruft keine Funktion von funnel.js auf. Meta-Weg und Bewerbung bleiben unberührt.
   - sendet keine Namen, Telefon, E-Mail, Freitexte (nur „beantwortet“) und keine Browserkennung.
   - Sitzungs-Kennung lebt nur im Arbeitsspeicher, neu bei jedem Seitenaufruf.
   - Senden wartet nie auf eine Antwort; scheitert es, ist die Sendung verloren. Fehler bleiben folgenlos.
   Laden: als registriertes Skript an der Vorlage (Webflow "FunnelErfassung"); Position im Footer egal, siehe 1.0.2. */
(function () {
  "use strict";
  function start() {
  try {
    var VERSION = "1.1.0";
    var LIVE = "bewerbung.glanzjobs.de", TESTADRESSE = "timurs-cool-site-da5d3f.webflow.io";
    var host = location.hostname, lokal = host === "127.0.0.1" || host === "localhost";
    if (host !== LIVE && host !== TESTADRESSE && !lokal) return;
    /* Lokal (Probe gegen eine gespeicherte Stellenseite) geht alles an den Probe-Server derselben Herkunft. */
    var ZIEL = lokal ? location.origin + "/v1/ereignisse" : "https://erfassung.glanzjobs.de/v1/ereignisse";

    /* ---------- Kopfdaten, beim Laden festgehalten (EC-7, EC-8) ---------- */
    var cfgEl = document.getElementById("gj-config");
    function cfg(name) { var e = cfgEl && cfgEl.querySelector('[data-k="' + name + '"]'); return e ? (e.textContent || "").trim() : ""; }
    var kaEl = document.getElementById("gj-ka");   /* Feld-Bindung im Footer der Vorlage */
    var KA = (cfg("ka") || (kaEl ? (kaEl.textContent || "").trim() : "")).slice(0, 20);
    var SLUG = (cfg("slug") || location.pathname.split("/").pop() || "").toLowerCase();
    function param(n) { try { return new URLSearchParams(location.search).get(n) || ""; } catch (e) { return ""; } }
    function gemerkt(n) { try { return sessionStorage.getItem("gj_p_" + n) || ""; } catch (e) { return ""; } }   /* nur lesen: setzt funnel.js */
    var UTM = {};
    ["source", "medium", "campaign", "content"].forEach(function (k) { UTM[k] = (param("utm_" + k) || gemerkt("utm_" + k)).slice(0, 250); });
    var TEST = param("gj_test") === "1" || UTM.source === "e2etest" || host === TESTADRESSE || lokal;
    function neueSitzung() {
      if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function (c) {
        var r = crypto.getRandomValues(new Uint8Array(1))[0] & 15; return (c === "x" ? r : (r & 3 | 8)).toString(16);
      });
    }
    var SITZUNG = neueSitzung();
    function geraet() {
      var ua = navigator.userAgent || "", touch = (navigator.maxTouchPoints || 0) > 1;
      if (/iPad|Tablet|PlayBook|Silk|Kindle/i.test(ua) || (/Android/i.test(ua) && !/Mobile/i.test(ua)) || (/Macintosh/i.test(ua) && touch)) return "tablet";
      if ((navigator.userAgentData && navigator.userAgentData.mobile) || /Mobi|iPhone|iPod|Windows Phone|BlackBerry/i.test(ua)) return "handy";
      if (/Windows NT|Macintosh|X11|CrOS|Linux/i.test(ua)) return "computer";
      return "unbekannt";
    }
    var GERAET = geraet();

    /* ---------- Schritte und Definition (AC-5, AC-6) ---------- */
    var schritte = Array.prototype.slice.call(document.querySelectorAll('[data-form="step"]'));
    if (!schritte.length) return;
    /* Großer Funnel (AC-30): Einstiegsseiten vor den Fragen. Ansicht i: 0 .. N_INTRO-1 = Einstiegsseiten, danach die Schritte. */
    var seite = document.querySelector('[data-gj="page"]');
    var intro = document.querySelector('[data-gj="intro"]');
    var introSeiten = intro ? Array.prototype.slice.call(intro.querySelectorAll('[data-gj-i="seite"]')) : [];
    var N_INTRO = introSeiten.length;
    function schrittId(i) {
      if (i < N_INTRO) return "_intro_" + (introSeiten[i].getAttribute("data-seite") || String(i + 1));
      var s = schritte[i - N_INTRO]; if (!s) return "";
      var q = s.getAttribute("data-question-id"); if (q) return q;
      var gj = s.getAttribute("data-gj");
      if (gj === "ort-step") return "_ort";
      if (gj === "contact") return "_name";
      if (gj === "contact2") return "_kontakt";
      return "_schritt_" + (i + 1);
    }
    function text(el) { return el ? (el.textContent || "").replace(/\s+/g, " ").trim() : ""; }
    var fragen = [];
    schritte.forEach(function (s, i) {
      if (!s.hasAttribute("data-question-id")) return;
      var art = s.querySelector("textarea") ? "freitext" : (s.querySelector("input[data-gj-multi]") ? "mehrfach" : "einfach");
      var antworten = [];
      Array.prototype.forEach.call(s.querySelectorAll('input[type="radio"], input[data-gj-multi]'), function (inp) {
        var lab = inp.closest("label");
        antworten.push({ text: (inp.value || "").trim(), absage: false, sprung: (lab && lab.getAttribute("data-go-to")) || "" });
      });
      Array.prototype.forEach.call(s.querySelectorAll('a[href*="/absage"]'), function (a) {
        antworten.push({ text: text(a.querySelector('[data-gj="ko-text"]') || a), absage: true, sprung: "" });
      });
      fragen.push({ id: schrittId(N_INTRO + i), pos: N_INTRO + i + 1, text: text(s.querySelector('[data-gj="q"]')), art: art, antworten: antworten });
    });
    var def = { v: 1, fragen: fragen, feste: ["_ort", "_name", "_kontakt"] };   /* ohne Großen Funnel genau wie 1.0.2 (EC-15) */
    if (N_INTRO) def = { v: 1, einstieg: { seiten: introSeiten.map(function (x, k) { return schrittId(k); }),
                         frage: { id: "_intro_start", text: text(intro.querySelector('[data-gj-i="frage"]')),
                                  antworten: [{ text: "Ja", absage: false, sprung: "" }, { text: "Nein", absage: false, sprung: "" }] } },
                         fragen: fragen, feste: ["_ort", "_name", "_kontakt"] };
    var DEFINITION = JSON.stringify(def);
    function pruefsumme(str) {   /* zwei 32-Bit-FNV-1a-Läufe mit verschiedenen Startwerten = 16 Hex-Zeichen */
      var a = 0x811c9dc5, b = 0x5bd1e995;
      for (var i = 0; i < str.length; i++) { var c = str.charCodeAt(i); a = Math.imul(a ^ c, 16777619); b = Math.imul(b ^ c, 2246822519); }
      return ("0000000" + (a >>> 0).toString(16)).slice(-8) + ("0000000" + (b >>> 0).toString(16)).slice(-8);
    }
    var DEF = pruefsumme(DEFINITION);

    /* ---------- Senden: sofort, gebündelt je Augenblick (AC-29) ---------- */
    var nr = 0, warteschlange = [], uhr = null, uhrSpaet = false;
    /* spaet (nur Messpunkte der Karriereseite): bis zu 5 Sekunden sammeln. Kommt vorher eine gewöhnliche Meldung,
       geht alles zusammen nach 250 ms raus; beim Verbergen oder Verlassen der Seite sofort (siehe unten). */
    function melde(art, felder, spaet) {
      var e = { nr: nr++, art: art, t: Date.now() };
      if (felder) Object.keys(felder).forEach(function (k) { e[k] = felder[k]; });
      warteschlange.push(e);
      if (uhr && uhrSpaet && !spaet) { clearTimeout(uhr); uhr = null; }
      if (!uhr) { uhrSpaet = !!spaet; uhr = setTimeout(function () { senden(false); }, spaet ? 5000 : 250); }
    }
    function senden(beimVerlassen) {
      if (uhr) { clearTimeout(uhr); uhr = null; }
      while (warteschlange.length) {
        var teil = warteschlange.splice(0, 50);
        var body = JSON.stringify({ v: 1, ka: KA, slug: SLUG, sitzung: SITZUNG, def: DEF, geraet: GERAET, test: TEST,
                                    utm: UTM, ev: VERSION, gesendet: Date.now(), e: teil });
        try {
          if (beimVerlassen && navigator.sendBeacon && navigator.sendBeacon(ZIEL, new Blob([body], { type: "text/plain" }))) continue;
          fetch(ZIEL, { method: "POST", body: body, mode: "no-cors", credentials: "omit", keepalive: true,
                        headers: { "Content-Type": "text/plain" } }).catch(function () {});
        } catch (x) { /* verworfen (AC-18) */ }
      }
    }

    /* ---------- Aktive Zeit je Schritt (AC-13): zählt nur, solange die Seite sichtbar ist ---------- */
    /* fertig: Bewerbung abgeschickt, danach kommt nichts mehr. verlaesst: Absage im selben Tab, die Seite geht gleich weg. */
    /* kOffen: Die Karriereseite liegt als Ebene über dem Funnel; so lange steht die Uhr des Schritts still (1.1.0). */
    var aktuell = -1, sekunden = {}, seit = null, fertig = false, verlaesst = false, kOffen = false;
    function zeitStoppen() { if (seit !== null && aktuell >= 0) sekunden[aktuell] = (sekunden[aktuell] || 0) + (performance.now() - seit) / 1000; seit = null; }
    function zeitStarten() { if (!kOffen && document.visibilityState === "visible" && seit === null) seit = performance.now(); }
    function meldeZeit(i) {
      if (i < 0) return;
      zeitStoppen();
      melde("zeit", { schritt: schrittId(i), pos: i + 1, sekunden: Math.round((sekunden[i] || 0) * 10) / 10 });
    }

    /* ---------- Antwortstand eines verlassenen Schritts (AC-8, AC-9, EC-4) ---------- */
    function meldeAntwort(i) {
      if (i < N_INTRO) {   /* AC-31: Antwort auf „Kommst Du aus …?“ liest das Einstiegs-Skript in window.__gjIntro (nur lesen) */
        var o = window.__gjIntro && window.__gjIntro.standort_einstieg;
        if (schrittId(i) === "_intro_start" && o) melde("antwort", { schritt: "_intro_start", pos: i + 1, antworten: [String(o).slice(0, 300)] });
        return;
      }
      var s = schritte[i - N_INTRO], id = schrittId(i);
      if (s.hasAttribute("data-question-id")) {
        var ta = s.querySelector("textarea");
        if (ta) { if ((ta.value || "").trim()) melde("antwort", { schritt: id, pos: i + 1, freitext: true }); return; }
        var gewaehlt = Array.prototype.map.call(s.querySelectorAll('input[type="radio"]:checked, input[data-gj-multi]:checked'),
          function (x) { return (x.value || "").trim(); }).filter(Boolean);
        if (gewaehlt.length) melde("antwort", { schritt: id, pos: i + 1, antworten: gewaehlt });
      } else if (id === "_ort") {
        var f = document.getElementById("f-plz-ort"), v = f && f.value ? String(f.value).trim().slice(0, 100) : "";
        if (v) melde("antwort", { schritt: id, pos: i + 1, herkunft: v });
      }
    }

    /* ---------- Schrittwechsel (AC-7): erster sichtbarer Schritt wie in funnel.js ---------- */
    /* Erster Schritt, der wirklich auf dem Bildschirm ist: selbst nicht ausgeblendet UND kein Vorfahr ausgeblendet
       (beim Großen Funnel verdecken die Einstiegsseiten die Fragenkarte, die Schritte selbst bleiben "block"). */
    function sichtbar() {
      if (N_INTRO && seite && seite.hasAttribute("data-gj-intro")) {   /* Einstiegsseiten zu sehen */
        for (var k = 0; k < N_INTRO; k++) if (!introSeiten[k].hidden) return k;
        return -1;
      }
      for (var i = 0; i < schritte.length; i++) if (getComputedStyle(schritte[i]).display !== "none" && schritte[i].getClientRects().length > 0) return N_INTRO + i;
      return -1;
    }
    function wechsel() {
      try {
        if (fertig) return;
        var i = sichtbar(); if (i < 0 || i === aktuell) return;
        var alt = aktuell;
        verlaesst = false;   /* die Seite ist noch da */
        if (alt >= 0) { meldeZeit(alt); if (i > alt) meldeAntwort(alt); }   /* rückwärts: nichts melden (EC-4) */
        aktuell = i; zeitStarten();
        melde("schritt", { schritt: schrittId(i), pos: i + 1 });
      } catch (x) {}
    }

    /* ---------- Start (AC-4, AC-5) ---------- */
    melde("besuch");
    melde("definition", { definition: DEFINITION });
    wechsel();   /* erster sichtbarer Schritt; beim Großen Funnel erst, wenn die Fragen erscheinen */
    var beobachter = new MutationObserver(wechsel);
    schritte.forEach(function (s) { beobachter.observe(s, { attributes: true, attributeFilter: ["style", "class"] }); });
    if (seite) beobachter.observe(seite, { attributes: true });   /* Großer Funnel: Wechsel Einstiegsseiten -> Fragen */
    if (intro) beobachter.observe(intro, { attributes: true, subtree: true, attributeFilter: ["hidden"] });   /* Wechsel zwischen Einstiegsseiten */

    /* ---------- Direkte Absage (AC-11): vor dem Seitenwechsel raus; danach geht derselbe Besuch weiter (EC-16) ---------- */
    function absage(ev) {
      try {
        if (ev.type === "auxclick" && ev.button !== 1) return;   /* nur mittlere Maustaste (öffnet einen neuen Tab) */
        var a = ev.target && ev.target.closest && ev.target.closest('a[href*="/absage"]'); if (!a || fertig) return;
        var j = schritte.indexOf(a.closest('[data-form="step"]')); if (j < 0) return;
        var i = N_INTRO + j;
        var knopf = text(a.querySelector('[data-gj="ko-text"]') || a);
        meldeZeit(i);
        melde("absage", { schritt: schrittId(i), pos: i + 1, antworten: knopf ? [knopf] : [] });
        var neuerTab = ev.type === "auxclick" || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey || (a.target && a.target !== "_self");
        if (neuerTab) zeitStarten(); else verlaesst = true;   /* neuer Tab: diese Seite bleibt, die Zeit läuft weiter */
        senden(true);
      } catch (x) {}
    }
    document.addEventListener("click", absage, true);
    document.addEventListener("auxclick", absage, true);
    /* Zurück-Knopf: Die Seite kommt aus dem Zwischenspeicher des Browsers zurück, Sitzung und Nummer laufen weiter (EC-16).
       Lädt der Browser sie dagegen neu, startet erfassung.js von vorn (neuer Besuch, EC-5). */
    window.addEventListener("pageshow", function (ev) { try { if (ev.persisted) { verlaesst = false; zeitStarten(); } } catch (x) {} });

    /* ---------- Bewerbung (AC-12): Erfolgsmeldung sichtbar ---------- */
    var erfolg = document.getElementById("bewerbung-erfolgreich");
    function pruefeErfolg() {
      try {
        if (fertig || !erfolg || getComputedStyle(erfolg).display === "none") return;
        meldeZeit(aktuell);
        melde("bewerbung");
        fertig = true; senden(true);
      } catch (x) {}
    }
    if (erfolg) new MutationObserver(pruefeErfolg).observe(erfolg, { attributes: true, attributeFilter: ["style", "class"] });

    /* ---------- Karriereseite (1.1.0): Ebene über dem Funnel, gemeldet von karriere-ebene.js ab 1.1 ---------- */
    /* Ereignisart „karriere“: schritt = was geschah (offen, zurueck, weiter, scroll, abschnitt, faq, klick, zeit),
       antworten = Einzelheit (Name eines Abschnitts, Text einer häufigen Frage, Name eines Knopfs, Scroll-Marke: alles
       Inhalt der Seite, nie eine Eingabe), sekunden = aktive Lesezeit dieser Öffnung, pos = Position der Frage dahinter.
       Gehört zum selben Besuch (gleiche Sitzung, gleiche laufende Nummer). Liest nur das Fenster-Ereignis „gj-karriere“. */
    var K_ENDE = { zurueck: 1, weiter: 1 }, K_MESS = { scroll: 1, abschnitt: 1, faq: 1, klick: 1 };
    var kSeit = null, kSek = 0, kZahl = 0;
    function kStoppen() { if (kSeit !== null) { kSek += (performance.now() - kSeit) / 1000; kSeit = null; } }
    function kStarten() { if (kOffen && document.visibilityState === "visible" && kSeit === null) kSeit = performance.now(); }
    function kPos() { return Math.min(Math.max(aktuell + 1, 0), 99); }
    function kZeit() { return Math.round(kSek * 10) / 10; }
    window.addEventListener("gj-karriere", function (ev) {
      try {
        var dt = ev && ev.detail; if (!dt || fertig || aktuell < 0) return;
        var was = String(dt.was || ""), wert = String(dt.wert === undefined || dt.wert === null ? "" : dt.wert).slice(0, 300);
        if (was === "offen") {
          if (kOffen) return;
          zeitStoppen(); kOffen = true; kSek = 0; kZahl = 0; kStarten();
          melde("karriere", { schritt: "offen", pos: kPos() });
        } else if (K_ENDE[was]) {
          if (!kOffen) return;
          kStoppen(); kOffen = false;
          melde("karriere", { schritt: was, pos: kPos(), antworten: wert ? [wert] : [], sekunden: kZeit() });
          zeitStarten();
        } else if (K_MESS[was]) {
          if (!kOffen || !wert || ++kZahl > 60) return;   /* Obergrenze je Öffnung, falls eine Seite Unsinn meldet */
          melde("karriere", { schritt: was, pos: kPos(), antworten: [wert] }, true);
        }
      } catch (x) {}
    });

    /* ---------- Verbergen und Verlassen (EC-2): Zeitstand und Rest sofort senden ---------- */
    document.addEventListener("visibilitychange", function () {
      try {
        if (document.visibilityState === "hidden") {
          if (!fertig && !verlaesst) meldeZeit(aktuell);
          /* Zeitstand der offenen Karriereseite: wer hier aussteigt, schickt keine Meldung „zurueck“ oder „weiter“ mehr */
          if (kOffen && !fertig) { kStoppen(); melde("karriere", { schritt: "zeit", pos: kPos(), sekunden: kZeit() }); }
          senden(true);
        }
        else { verlaesst = false; zeitStarten(); kStarten(); }
      } catch (x) {}
    });
    window.addEventListener("pagehide", function () { try { senden(true); } catch (x) {} });
  } catch (fehler) { /* Erfassung darf den Funnel nie stören (AC-18) */ }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
