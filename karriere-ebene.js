/* GlanzJobs Karriere-Ebene, Version 1.1 (2026-12-10)
   1.1: Sagt der Funnel-Erfassung (erfassung.js ab 1.1.0), was auf der Karriereseite passiert: geoeffnet, zurueck, weiter und
        die Messpunkte aus karriere.js ab 1.1 (Scrolltiefe, gesehene Abschnitte, haeufige Fragen, Klicks). Die Meldung ist ein
        Fenster-Ereignis "gj-karriere" mit detail {was, wert}. Hoert niemand zu, passiert nichts. Diese Datei sendet selbst
        nichts ins Netz, und am Verhalten der Ebene aendert sich nichts.
   Verbindet eine Stelle mit ihrer Karriereseite. Greift nur, wenn die Stelle die Frage mit der Frage-ID "weitermachen" hat;
   auf allen anderen Stellen endet das Skript sofort. Klick auf "... mehr ueber den Job ..." oeffnet /karriere/<slug> als Ebene
   ueber dem Funnel, "fortsetzen" schliesst sie und waehlt die Antwort, dadurch geht der Funnel normal weiter.
   Slug der Karriereseite = Slug der Stelle ohne "-test" am Ende, oder "karriereseite" im JSON des Felds Grosser Funnel.
   Gibt es die Karriereseite nicht (404, kein Netz), bleibt die Antwort ein normaler Knopf und der Funnel laeuft weiter.
   Die Zurueck-Taste am Handy schliesst nur die Ebene. */
(function () {
  "use strict";
  var d = document, ebene, rahmen, leiste, knopf, bereit = false, offen = false, weiter = false, schlucken = false, ort = "";
  function sag(was, wert) { try { window.dispatchEvent(new CustomEvent("gj-karriere", { detail: { was: was, wert: wert || "" } })); } catch (e) {} }

  var frage = Array.prototype.filter.call(d.querySelectorAll('[data-gj="qid"]'), function (e) { return e.textContent.trim() === "weitermachen"; })[0];
  var schritt = frage && frage.closest('[data-gj="step"]');
  if (!schritt) return;

  var slug = location.pathname.replace(/\/+$/, "").split("/").pop().replace(/-test$/, "");
  try { slug = JSON.parse(d.getElementById("gj-intro-data").textContent).karriereseite || slug; } catch (e) {}
  var adresse = "/karriere/" + encodeURIComponent(slug);

  function start() {
    var f = schritt.querySelector('[data-gj="q"]'), h = schritt.querySelector('[data-gj="hint"]');
    if (f && /^[^!]+! \S/.test(f.textContent)) { f.style.whiteSpace = "pre-line"; f.textContent = f.textContent.replace("! ", "!\n"); }
    if (h) h.style.fontWeight = "400";
    knopf = Array.prototype.filter.call(schritt.querySelectorAll("label"), function (l) { return /mehr über den job/i.test(l.textContent); })[0];
    if (knopf) fetch(adresse).then(function (r) { bereit = r.ok; }).catch(function () {});
  }

  function bauen() {
    ebene = d.createElement("div");
    ebene.setAttribute("role", "dialog"); ebene.setAttribute("aria-modal", "true"); ebene.setAttribute("aria-label", "Mehr über den Job");
    ebene.style.cssText = "position:fixed;inset:0;z-index:2147483000;background:#fff;display:flex;flex-direction:column";
    /* Ersatzleiste, bis die Karriereseite ihren eigenen Zurueck-Knopf zeigt */
    leiste = d.createElement("button"); leiste.type = "button"; leiste.textContent = "← Zurück zur Bewerbung";
    leiste.style.cssText = "flex:none;border:0;border-bottom:1px solid #e3e5e7;background:#fff;color:#111827;font:600 16px/1.2 sans-serif;padding:20px 18px;text-align:left;cursor:pointer";
    leiste.onclick = function () { zurueck("leiste"); };
    rahmen = d.createElement("iframe"); rahmen.src = adresse; rahmen.title = "Mehr über den Job";
    rahmen.style.cssText = "flex:1;width:100%;border:0";
    ebene.append(leiste, rahmen); d.body.append(ebene);
  }
  function oeffnen() {
    if (!ebene) bauen();
    ebene.style.display = "flex"; d.documentElement.style.overflow = "hidden"; offen = true; sag("offen");
    try { history.pushState(Object.assign({}, history.state, { gjKarriere: 1 }), ""); } catch (e) {}
    rahmen.focus();
  }
  /* wie: "weiter" (Bewerbung fortsetzen, wert = Ort des Knopfs) oder der Weg zurueck (knopf, leiste, esc, taste) */
  function schliessen(wie) {
    offen = false; ebene.style.display = "none"; d.documentElement.style.overflow = "";
    if (wie === "weiter") sag("weiter", ort); else sag("zurueck", wie);
  }
  /* Schliessen per Knopf: den eigenen Verlaufseintrag wieder entfernen */
  function zurueck(wie) {
    if (!offen) return;
    schliessen(wie || "knopf");
    if (history.state && history.state.gjKarriere) { schlucken = true; history.back(); }
  }

  /* capture: vor dem popstate der Einstiegsseiten, sonst springt der Funnel nach oben */
  window.addEventListener("popstate", function (e) {
    if (schlucken) { schlucken = false; e.stopImmediatePropagation(); return; }
    if (offen) { e.stopImmediatePropagation(); schliessen("taste"); return; }
    if (e.state && e.state.gjKarriere) { e.stopImmediatePropagation(); history.back(); schlucken = true; } /* Vorwaerts-Taste */
  }, true);
  /* window statt document: vor allen Klick-Pruefungen von funnel.js */
  window.addEventListener("click", function (e) {
    if (weiter || !bereit || !knopf || !knopf.contains(e.target)) return;
    e.preventDefault(); e.stopImmediatePropagation(); oeffnen();
  }, true);
  window.addEventListener("message", function (e) {
    if (!rahmen || e.source !== rahmen.contentWindow || e.origin !== location.origin || !e.data) return;
    if (e.data.gj === "karriere-bereit") leiste.style.display = "none";
    if (e.data.gj === "karriere-zurueck") zurueck(e.data.ort === "esc" ? "esc" : "knopf");
    if (e.data.gj === "karriere-weiter" && offen) { ort = typeof e.data.ort === "string" ? e.data.ort : ""; zurueck("weiter"); weiter = true; try { knopf.click(); } finally { weiter = false; } }
    if (e.data.gj === "karriere-mess" && offen && typeof e.data.was === "string") sag(e.data.was, e.data.wert);
  });
  window.addEventListener("keydown", function (e) { if (offen) { e.stopImmediatePropagation(); if (e.key === "Escape") zurueck("esc"); } }, true);

  if (d.readyState === "complete") start(); else window.addEventListener("load", start);
})();
