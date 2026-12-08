/* GlanzJobs Karriere-Ebene, Version 1.0 (2026-12-08)
   Verbindet eine Stelle mit ihrer Karriereseite. Greift nur, wenn die Stelle die Frage mit der Frage-ID "weitermachen" hat;
   auf allen anderen Stellen endet das Skript sofort. Klick auf "... mehr ueber den Job ..." oeffnet /karriere/<slug> als Ebene
   ueber dem Funnel, "fortsetzen" schliesst sie und waehlt die Antwort, dadurch geht der Funnel normal weiter.
   Slug der Karriereseite = Slug der Stelle ohne "-test" am Ende, oder "karriereseite" im JSON des Felds Grosser Funnel.
   Gibt es die Karriereseite nicht (404, kein Netz), bleibt die Antwort ein normaler Knopf und der Funnel laeuft weiter.
   Die Zurueck-Taste am Handy schliesst nur die Ebene. */
(function () {
  "use strict";
  var d = document, ebene, rahmen, leiste, knopf, bereit = false, offen = false, weiter = false, schlucken = false;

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
    leiste.onclick = zurueck;
    rahmen = d.createElement("iframe"); rahmen.src = adresse; rahmen.title = "Mehr über den Job";
    rahmen.style.cssText = "flex:1;width:100%;border:0";
    ebene.append(leiste, rahmen); d.body.append(ebene);
  }
  function oeffnen() {
    if (!ebene) bauen();
    ebene.style.display = "flex"; d.documentElement.style.overflow = "hidden"; offen = true;
    try { history.pushState(Object.assign({}, history.state, { gjKarriere: 1 }), ""); } catch (e) {}
    rahmen.focus();
  }
  function schliessen() { offen = false; ebene.style.display = "none"; d.documentElement.style.overflow = ""; }
  /* Schliessen per Knopf: den eigenen Verlaufseintrag wieder entfernen */
  function zurueck() {
    if (!offen) return;
    schliessen();
    if (history.state && history.state.gjKarriere) { schlucken = true; history.back(); }
  }

  /* capture: vor dem popstate der Einstiegsseiten, sonst springt der Funnel nach oben */
  window.addEventListener("popstate", function (e) {
    if (schlucken) { schlucken = false; e.stopImmediatePropagation(); return; }
    if (offen) { e.stopImmediatePropagation(); schliessen(); return; }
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
    if (e.data.gj === "karriere-zurueck") zurueck();
    if (e.data.gj === "karriere-weiter" && offen) { zurueck(); weiter = true; try { knopf.click(); } finally { weiter = false; } }
  });
  window.addEventListener("keydown", function (e) { if (offen) { e.stopImmediatePropagation(); if (e.key === "Escape") zurueck(); } }, true);

  if (d.readyState === "complete") start(); else window.addEventListener("load", start);
})();
