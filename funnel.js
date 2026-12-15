/* GlanzJobs Bewerbungsfunnel: Laufzeit-Logik der Webflow-Vorlage "Stellen Template".
   Laedt VOR Formly (multi-step.js). Liest alles aus dem versteckten #gj-config (CMS-gebunden).
   Keine IP-Abfrage im Browser (Datenschutz). Praefix gj_.
   Version 17.1 (2026-12-15): In der Fusszeile entfallen die Zeile "(c) Jahr Firma" und der Link "Datenschutz" (Wunsch Timur
   15.12.2026: die Hinweiszeile darueber fuehrt bereits auf die Datenschutzhinweise fuer Bewerber). Es bleibt allein der Link
   "Impressum"; er zeigt jetzt auf jeder Stelle fest auf das Impressum von BewerberWerk (Konstante IMP_URL,
   https://bewerber-werk.de/impressum, Diensteanbieter InnoSolv GmbH) statt auf das Impressum des Kunden. Die Hinweiszeile
   [data-gj=ds-hinweis] steht unveraendert an derselben Stelle. Die CMS-Felder impressum-link (data-k="imp") und datenschutz-link
   (data-k="ds") werden im Funnel nicht mehr verwendet. Sonst alles wie Version 17.
   Version 17 (2026-12-10): Datenschutz-Links zeigen fest auf die Datenschutzhinweise fuer Bewerber der InnoSolv GmbH (Konstante DS_URL,
   https://bewerber-werk.de/datenschutz-bewerbung): der Link "Datenschutz" in der Fusszeile und der Link in der Hinweiszeile
   [data-gj=ds-hinweis]. Das CMS-Feld datenschutz-link (data-k="ds") wird dafuer nicht mehr verwendet. Impressum (weiter aus dem
   CMS-Feld der Stelle), Copyright, Talentpool, Formularfelder und lead_json unveraendert.
   Neuer Wortlaut der Hinweiszeile (weiter in der Fusszeile ueber dem Copyright, auf jedem Schritt): "Deine Bewerbung laeuft ueber
   GlanzJobs.de. Mehr dazu in den Datenschutzhinweisen." "GlanzJobs.de" verlinkt auf https://www.glanzjobs.de/ (Konstante GJ_URL),
   "Datenschutzhinweisen" auf DS_URL. Im Formular-Kasten steht dazu nichts (nur die SSL-Zeile wie bisher).
   Dazu funnel.css: Hinweiszeile bricht ausgewogen um, mehr Abstand ueber der Zeile "Recruiting Umsetzung durch BewerberWerk".
   Version 16.2 (2026-11-26): Traegt die Adresse gj_test=1, bleibt die Pixel-Nummer leer: Meta bekommt von diesem Besuch nichts (kein
   Browser-Pixel, kein Stape/CAPI, kein Formularfeld pixel_id). Sonst alles wie Version 16.1. (Hub PROJ-4 AC-106)
   Version 16.1 (2026-11-24): "Details" am Talentpool-Haken oeffnet zuerst ein Fenster [data-gj=tp-modal] mit dem Abschnitt "Worum es geht"
   der Details-Seite; erst "Weitere Informationen" darin fuehrt auf bewerber-werk.de/datenschutz-talentpool (nur dieser Link schaltet die
   Verlassen-Warnung ab). Sonst alles wie Version 16.
   Version 16 (2026-11-23): Talentpool. Der Pflicht-Haken "Datenschutzbestimmungen gelesen und akzeptiert" entfaellt: Kaestchen
   f-datenschutz bleibt verborgen im Formular (nicht Pflicht, nie angehakt); die Hinweiszeile [data-gj=ds-hinweis] mit Link auf die
   Datenschutzerklaerung der Stelle steht in der Fusszeile ueber dem Copyright. Direkt unter dem Feld E-Mail der freiwillige Talentpool-Haken
   #f-talentpool (nie vorab gesetzt, nie Pflicht, jede Stelle) mit Link "Details" auf bewerber-werk.de/datenschutz-talentpool. Antwort nur als Formularfelder talentpool ("ja"/"nein") und
   talentpool_text (Textfassung, z. B. v1-2026-11) fuer das Partnerportal; lead_json (LeadTable) ohne talentpool und ohne datenschutz.
   Version 15.1 (2026-11-07): KA-Nummer der Kampagne als verstecktes Formularfeld "ka" (wie erfassung.js aus #gj-config data-k="ka",
   sonst #gj-ka), damit das Partnerportal die Bewerbung der Kampagne zuordnet (Agency Hub PROJ-33). "ka" gehoert nicht in lead_json
   (LEAD_SKIP), das Paket an LeadTable bleibt unveraendert. Sonst alles wie Version 15.
   Version 15 (2026-11-07): Qualitaetsfilter. Neues CMS-Feld top-kriterien (in #gj-config als data-k="top"), Muster je Kriterium
   "frage-id: Antwort | Antwort", getrennt durch Zeilenumbruch oder Semikolon. Ist es gefuellt, geht gj_lead (Meta "Lead") nur noch an Meta,
   wenn alle gueltigen Kriterien erfuellt sind; gj_submit_application (Meta "SubmitApplication") immer. meta_cd bekommt top_bewerber ja/nein.
   Feld leer, Kriterium ungueltig (Frage oder Antwort gibt es auf der Seite nicht) oder ein Fehler: alles wie bisher, Lead bei jeder Bewerbung.
   Formular, lead_json, Absage und Tag Manager unveraendert. window.__gjTopCheck() zeigt die Pruefung fuer den aktuellen Stand (Tests).
   Version 14.4 (2026-10-20): Zaehler bei Verzweigung "Frage k von n", n = beantwortete plus laengster moeglicher Rest. n waechst nie,
   ueberspringt eine Antwort Fragen, wird n kleiner (Wunsch Timur, aktiv-plus Arnsberg, auch ALBO). Springen alle Einfach-Antworten einer
   Frage, zaehlt der direkt folgende Schritt nicht als moeglicher Weg. Formular, Antworten und lead_json unveraendert.
   Version 14.5 (2026-10-20): mehrere Absage-Antworten je Frage. Antworttext im CMS mit Endung [>absage] wird ein weiterer Absage-Knopf
   (vor dem KO-Knopf aus dem Feld ko-antwort, gleiches Aussehen, gleiches quiz_ko-Ereignis). Anlass: Octeo KA-206.
   Version 14.3 (2026-10-19): Schriftfarbe auf Knoepfen in Kundenfarbe weiss, nur bei sehr hellen Farben (Kontrast unter 2,5) fast schwarz,
   dann auch Text auf Weiss abgedunkelt (--gj-on, --gj-text, --gj-check-on in funnel.css). Anlass: K&S Hausmeisterteam mit Gelb #FCCC0C.
   Version 14 (2026-10-18): (a) Formly-Scrollanimation abgeschaltet: Formly scrollte bei jedem Schritt 1 s per jQuery nach oben
   (data-scroll-top am Formular) und ueberschrieb dabei jedes Scrollen des Bewerbers (Ruckeln, kein Runterscrollen moeglich). Jetzt
   entfernt funnel.js das Attribut vor dem Start von Formly und scrollt selbst, nur wenn der Fragenkopf ausserhalb des Bildschirms liegt,
   nativ und durch den Bewerber unterbrechbar; laufende jQuery-Scrollanimationen stoppen bei Wischen, Mausrad oder Taste.
   (b) 14.1: Klick auf das Kundenlogo (oder den Firmennamen) startet den Funnel neu bei Frage 1. Der Rueckweg von der Absage-Seite zur
   Absage-Frage aus 14.0 ist auf Wunsch von Timur wieder entfernt (Zurueck verhaelt sich wie in Version 13).
   (c) Telefon und E-Mail werden vor dem Absenden geprueft (Format, deutsche Rufnummernbereiche, auslaendische Nummern mit +, bekannte
   Tippfehler-Domains mit Korrekturvorschlag); kurze Meldungen ohne Beispiel (14.1); +Laendervorwahl bleibt jetzt erhalten.
   Version 12: Verzweigung. Endet ein Antworttext im CMS auf [>frage-id] (oder [>kontakt]), springt der Funnel dorthin. Nur dann schaltet
   funnel.js Formly in den Logikmodus (Karten data-answer, data-go-to, data-skip-to), zaehlt "Frage k" (seit 14.4 "von n"), prueft Mehrfachauswahl
   (mindestens ein Haken), Telefon und Datenschutz selbst und sendet nur Antworten aus dem gegangenen Pfad. Stellen ohne Sprungziel: unveraendert.
   Version 11: lead_json enthaelt zusaetzlich die Werbe- und Technikfelder (utm_*, campaign_name, adset_name, ad_name, fbclid, fbp, fbc,
   external_id, user_agent, event_source_url, landing_url, page_referrer, time_on_funnel), weil LeadTable sie je Kampagne zuordnet.
   Weiterhin NICHT dabei: name (nur vorname/nachname), stelle, kunde, stellenbezeichnung, ort, pixel_id, ziel_webhook.
   Version 10: verstecktes Feld lead_json = Zielpaket fuer den LeadTable-Webhook (generischer Typ) mit NUR den Antworten des Bewerbers
   (Schluessel = Frage-ID) plus Kontaktdaten (vorname, nachname, telefon, email, plz_ort, datenschutz). Keine Stellen-, Technik- oder
   Werbefelder; die bleiben nur im Webflow-Formular fuer Make und Tag Manager. Make reicht lead_json unveraendert an den Ziel-Webhook weiter.
   Version 7 (Struktur nach Perspective-Vorlage): Platzhalter [Stelle]/[Beruf]/[Ort] in Fragen und Antworten, Freitext-Fragen (CMS-Feld Freitext-Platzhalter) als Textfeld mit Weiter-Knopf, fester Schritt 'Woher kommst Du?' (plz_ort), Kurzzeile unter Frage 1 mit Ort, Zeitmodell und Start.
   Version 6 (Design cf-jobs-Muster): kein Intro mehr, Frage 1 ist der erste Schritt; Kontaktdaten in zwei Schritten
   (Name, dann Telefon/E-Mail); ein sichtbares Namensfeld, das in die versteckten Felder vorname/nachname gespalten wird;
   Telefonnummer wird beim Absenden auf +49-Format gebracht (Haken am Klick/Enter, weil Formly per jQuery absendet); Fusszeile mit Impressum/Datenschutz/InnoSolv; Design in funnel.css.
   Version 13 (13.1: meta_event/meta_cd/quiz_step/answer werden je Meldung zurueckgesetzt; 13.2: meta_cd_json als JSON-Text fuer den Server-Tag; 13.3: user_data mit den vom Server-Tag erkannten Feldnamen email/phone/first_name/last_name/postal_code/address[].city): eigenes Meta-Ereignis je geklickter Antwort (gj_answer mit meta_event "Antwort: <frage> = <antwort>" und meta_cd),
   alle Antworten als custom_data (meta_cd) auf gj_lead, gj_submit_application und quiz_ko, window.__gjLast fuer den Tag Manager.
   Version 5: event_id auf jeder dataLayer-Meldung, gj_contact_view/gj_lead/gj_submit_application mit user_data, Pixel nur via Tag Manager. */
(function () {
  "use strict";
  var cfgEl = document.getElementById("gj-config");
  function k(name) { var e = cfgEl && cfgEl.querySelector('[data-k="' + name + '"]'); return e ? (e.textContent || "").trim() : ""; }
  function img(name) { var i = cfgEl && cfgEl.querySelector('[data-ff="' + name + '"]'); var s = i && i.getAttribute("src"); return s && !/placeholder/i.test(s) ? s : ""; }
  /* 16.2: Test-Kennzeichen gj_test=1 in der Adresse (Knopf "Funnel" im Partnerportal, Tests von Hand, e2e_funnel.sh) =
     keine Pixel-Nummer. Ohne gueltige pixel_id feuert im Tag Manager kein Trigger (weder Meta-Pixel noch Stape/CAPI), und
     setField legt kein Formularfeld pixel_id an (keine Status-Rueckmeldung an Meta aus dem Partnerportal). */
  var TEST = (function () { try { return new URLSearchParams(location.search).get("gj_test") === "1"; } catch (e) { return false; } })();
  var C = { firma: k("firma"), slug: k("slug") || location.pathname.split("/").pop(), stelle: k("stelle"), ort: k("ort"),
            farbe: k("farbe"), ap: k("ap"), ziel: k("webhook"), pixel: TEST ? "" : k("pixel").replace(/\D/g, ""), ds: k("ds"), imp: k("imp"),
            benefits: k("benefits"), zeitmodell: k("zeitmodell"), start: k("start"), logo: img("logo"), hero: img("hero"), apbild: img("apbild") };
  /* 15.1: KA-Nummer wie erfassung.js (Konfiguration, sonst Feld-Bindung #gj-ka im Footer der Vorlage), hoechstens 20 Zeichen. */
  C.ka = (k("ka") || ((document.getElementById("gj-ka") || {}).textContent || "").trim()).slice(0, 20);
  window.__gjConfig = C;
  var page = document.querySelector('[data-gj="page"]');
  /* 14: Formly liest data-scroll-top beim Start; ohne Attribut keine 1-Sekunden-jQuery-Animation pro Schritt. */
  var mform = document.getElementById("bewerbung-form") || document.querySelector('[data-form="multistep"]');
  if (mform) { mform.removeAttribute("data-scroll-top"); mform.removeAttribute("data-scroll-top-offset"); }
  function stopAutoScroll() { try { if (window.jQuery) window.jQuery("html, body").stop(true, false); } catch (e) {} }
  ["wheel", "touchstart", "keydown"].forEach(function (ev) { window.addEventListener(ev, stopAutoScroll, { passive: true, capture: true }); });
  function q(sel, root) { return (root || document).querySelector(sel); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function safeUrl(u) { return /^https?:\/\//i.test(u) ? u : ""; }
  /* Platzhalter in Fragen und Antworten: [Stelle] = Stellenbezeichnung, [Beruf] = ohne (m/w/d), [Ort] = Einsatzort. */
  var beruf = C.stelle.replace(/\s*\((m\/w\/d|w\/m\/d|m\/w\/x|d\/m\/w|m\/f\/d)\)/i, "").trim();
  function fill(t) { return String(t || "").replace(/\[Stelle\]/g, C.stelle).replace(/\[Beruf\]/g, beruf).replace(/\[Ort\]/g, C.ort); }
  function fillEl(el) { if (el && el.textContent && /\[(Stelle|Beruf|Ort)\]/.test(el.textContent)) el.textContent = fill(el.textContent); }
  /* 15: Qualitaetsfilter. CMS-Feld top-kriterien, in #gj-config als data-k="top". Je Kriterium "frage-id: Antwort | Antwort",
     Kriterien durch Zeilenumbruch oder Semikolon getrennt. Feld leer = alles wie bisher ("Lead" bei jeder Bewerbung). */
  var fillPh = fill; /* "fill" wird weiter unten fuer den Fortschrittsbalken neu belegt; die Platzhalter-Funktion hier sichern */
  function topRaw() {
    var e = cfgEl && cfgEl.querySelector('[data-k="top"]'); if (!e) return "";
    var t = document.createElement("textarea"); t.innerHTML = e.innerHTML.replace(/<br\s*\/?>/gi, "\n").replace(/<[^>]*>/g, ""); return t.value.trim();
  }
  function normA(s) {
    var x = fillPh(String(s == null ? "" : s)).replace(/\[>[^\]]*\]/g, "").toLowerCase();
    try { x = x.replace(new RegExp("[^\\p{L}\\p{N}]+", "gu"), " "); } catch (e) { x = x.replace(/[^a-z0-9äöüß]+/g, " "); }
    return x.trim();
  }
  var TOP = (function () {
    var raw = topRaw(), list = []; if (!raw) return null;
    raw.split(/\n|;/).forEach(function (line) {
      var i = line.indexOf(":"); if (i < 1) return;
      var id = line.slice(0, i).trim(), opts = line.slice(i + 1).split("|").map(normA).filter(Boolean);
      if (id && opts.length) list.push({ id: id, opts: opts, text: line.trim() });
    });
    return list.length ? list : null;
  })();

  /* ---------- Kundenfarbe (alles Weitere steht in funnel.css) ---------- */
  var color = /^#?[0-9a-f]{6}$/i.test(C.farbe) ? (C.farbe[0] === "#" ? C.farbe : "#" + C.farbe) : "#335e7b";
  var rootStyle = document.documentElement.style;
  rootStyle.setProperty("--gj", color);
  /* Version 14.3: Schriftfarbe passend zur Kundenfarbe. Weiss bleibt der Standard (Wunsch Timur: Weiss auf hellem Blau wie bei
     K&S Raumpflege #3C9CE4 ist gewollt). Nur sehr helle Farben (Kontrast von Weiss unter 2,5, z. B. Gelb #FCCC0C) bekommen fast
     schwarze Schrift; nur dann wird die Farbe fuer Text auf weissem Grund (Zaehler, Unterzeile) abgedunkelt (--gj-text). */
  function luminance(hex) {
    var ch = [1, 3, 5].map(function (i) { var c = parseInt(hex.substr(i, 2), 16) / 255; return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); });
    return 0.2126 * ch[0] + 0.7152 * ch[1] + 0.0722 * ch[2];
  }
  function contrast(a, b) { var x = luminance(a), y = luminance(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); }
  function darken(hex, f) { return "#" + [1, 3, 5].map(function (i) { return ("0" + Math.round(parseInt(hex.substr(i, 2), 16) * f).toString(16)).slice(-2); }).join(""); }
  var GJ_DARK = "#111827", cWhite = contrast(color, "#ffffff"), useWhite = cWhite >= 2.5;
  rootStyle.setProperty("--gj-on", useWhite ? "#fff" : GJ_DARK);
  rootStyle.setProperty("--gj-check-on", useWhite ? "var(--gj-check)" : "var(--gj-check-dark)");
  var textColor = color;
  if (!useWhite) for (var di = 0; di < 30 && contrast(textColor, "#ffffff") < 4.5; di++) textColor = darken(textColor, 0.9);
  rootStyle.setProperty("--gj-text", textColor);

  /* ---------- Kopf: ohne Kundenlogo steht der Firmenname als Text ---------- */
  var logoEl = q('[data-gj="logo"]');
  if (logoEl && !C.logo) {
    logoEl.style.display = "none";
    var lt = document.createElement("span"); lt.setAttribute("data-gj", "logo-text"); lt.textContent = C.firma || "GlanzJobs"; logoEl.after(lt);
  }

  /* 14.1: Klick auf Logo oder Firmennamen startet den Funnel neu bei Frage 1 (ohne Verlassen-Warnung, Werbeparameter bleiben in der Adresse). */
  function restart(e) { if (e) e.preventDefault(); safe = true; location.href = location.pathname + location.search; }
  [logoEl, q('[data-gj="logo-text"]')].forEach(function (el) {
    if (!el) return;
    el.style.cursor = "pointer"; el.setAttribute("role", "link"); el.setAttribute("tabindex", "0"); el.setAttribute("title", "Zum Anfang"); el.setAttribute("aria-label", "Zum Anfang der Bewerbung");
    el.addEventListener("click", restart);
    el.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") restart(e); });
  });

  /* ---------- Fusszeile: Hinweiszeile und Impressum ---------- */
  /* 17: Fuer die Bewerbung ist die InnoSolv GmbH (GlanzJobs) selbst verantwortlich. Der Datenschutz-Link der Hinweiszeile zeigt
     deshalb fest auf ihre Datenschutzhinweise fuer Bewerber, auf jeder Stelle gleich. Die Adresse steht nur hier.
     17.1: Die Zeile "(c) Jahr Firma" und der Link "Datenschutz" entfallen, es bleibt allein "Impressum". Der Link zeigt auf jeder
     Stelle fest auf das Impressum von BewerberWerk (InnoSolv GmbH), nicht mehr auf das des Kunden (Wunsch Timur 15.12.2026). */
  var DS_URL = "https://bewerber-werk.de/datenschutz-bewerbung";
  var IMP_URL = "https://bewerber-werk.de/impressum";
  var legal = q('[data-gj="legal"]');
  if (legal) legal.innerHTML = '<a href="' + IMP_URL + '" target="_blank" rel="noopener">Impressum</a>';
  /* 16: Kein Pflicht-Haken mehr. Das Kaestchen f-datenschutz bleibt im Formular (aeltere Pruefskripte), ist aber verborgen, nicht
     Pflicht und nie angehakt. Die Hinweiszeile mit Link auf die Datenschutzhinweise (seit 17: DS_URL) steht in der Fusszeile ueber
     dem Copyright (Wunsch Timur 23.11.), also auf jedem Schritt. */
  var dsWrap = q('[data-gj="f-datenschutz"]'), dsBox = document.getElementById("f-datenschutz");
  if (dsBox) { dsBox.removeAttribute("required"); dsBox.required = false; dsBox.checked = false; dsBox.setAttribute("tabindex", "-1"); }
  if (dsWrap) { dsWrap.style.display = "none"; dsWrap.setAttribute("aria-hidden", "true"); }
  /* 17: Die Hinweiszeile sagt jetzt auch, dass die Bewerbung ueber GlanzJobs laeuft (ein Satz statt zwei Zeilen, Wunsch Timur
     10.12.2026: raus aus dem Formular-Kasten, mit dem Datenschutz-Satz zusammengelegt, kuerzer). "GlanzJobs.de" fuehrt auf die
     Webseite von GlanzJobs, "Datenschutzhinweisen" auf DS_URL (beide neuer Tab, ohne Verlassen-Warnung). */
  var GJ_URL = "https://www.glanzjobs.de/";
  var dsHint = document.createElement("p"); dsHint.setAttribute("data-gj", "ds-hinweis");
  dsHint.innerHTML = 'Deine Bewerbung läuft über <a href="' + GJ_URL + '" target="_blank" rel="noopener">GlanzJobs.de</a>. Mehr dazu in den ' +
    '<a href="' + DS_URL + '" target="_blank" rel="noopener">Datenschutzhinweisen</a>.';
  var legalEl = q('[data-gj="legal"]'), footEl = q('[data-gj="foot"]');
  if (legalEl) legalEl.parentNode.insertBefore(dsHint, legalEl);
  else if (footEl) footEl.insertBefore(dsHint, footEl.firstChild);
  else if (dsWrap) dsWrap.parentNode.insertBefore(dsHint, dsWrap);
  /* 16: Freiwilliger Talentpool-Haken direkt unter dem Feld E-Mail, auf jeder Stelle. Nie vorab gesetzt, nie Pflicht. Das Kaestchen heisst
     talentpool_haken (Webflow schickt Kaestchen nur als true/false); die Antwort fuer das Partnerportal steht in den versteckten Feldern
     talentpool ("ja"/"nein") und talentpool_text (Kennung der Textfassung). Neue Textfassung = neue Kennung. */
  var TP_TEXT = "v1-2026-11", TP_URL = "https://bewerber-werk.de/datenschutz-talentpool";
  var tpAfter = q('[data-gj="f-email-wrap"]') || dsWrap, tpBefore = !tpAfter && q('[data-gj="contact2"] [data-form="submit-btn"]');
  if (tpAfter || tpBefore) {
    var tpWrap = document.createElement("label"); tpWrap.setAttribute("data-gj", "f-talentpool"); tpWrap.className = "w-checkbox fn-check";
    tpWrap.innerHTML = '<input type="checkbox" id="f-talentpool" name="talentpool_haken" data-name="talentpool_haken" class="w-checkbox-input">' +
      '<span class="w-form-label">Ich willige ein, dass meine Bewerbungsdaten für maximal 24 Monate im Talentpool gespeichert und an geeignete Betriebe weitergegeben werden dürfen. ' +
      '<a href="' + TP_URL + '" target="_blank" rel="noopener" data-gj="tp-details" role="button" aria-haspopup="dialog">Details</a></span>';
    if (tpAfter) tpAfter.parentNode.insertBefore(tpWrap, tpAfter.nextSibling); else tpBefore.parentNode.insertBefore(tpWrap, tpBefore);
  }
  /* 16.1: "Details" oeffnet zuerst ein Fenster (Pop-up) mit dem Abschnitt "Worum es geht" der Details-Seite, Wortlaut 1:1 (Wunsch Timur
     24.11.). Erst der Link "Weitere Informationen" darin fuehrt auf die Details-Seite. Schliessen: Kreuz, Klick daneben, Esc. Der Link
     "Details" behaelt seine Adresse nur als Rueckfall, falls dieses Skript nicht laeuft. */
  var tpModal = null, tpLast = null;
  function tpClose() {
    if (!tpModal || tpModal.hidden) return;
    tpModal.hidden = true; document.documentElement.style.overflow = "";
    if (tpLast && tpLast.focus) tpLast.focus();
  }
  function tpOpen(src) {
    if (!tpModal) {
      tpModal = document.createElement("div"); tpModal.setAttribute("data-gj", "tp-modal"); tpModal.hidden = true;
      tpModal.innerHTML = '<div data-gj="tp-box" role="dialog" aria-modal="true" aria-labelledby="gj-tp-titel">' +
        '<button type="button" data-gj="tp-zu" aria-label="Schließen">×</button>' +
        '<h3 id="gj-tp-titel">Worum es geht</h3>' +
        '<p>Am Ende des Bewerbungsformulars können Sie freiwillig ein zusätzliches Häkchen setzen. Es lautet:</p>' +
        '<p>„Ich willige ein, dass meine Bewerbungsdaten für maximal 24 Monate im Talentpool gespeichert und an geeignete Betriebe weitergegeben werden dürfen.“</p>' +
        '<p>Setzen Sie das Häkchen, nehmen wir Ihre Bewerbung zusätzlich in unseren Talentpool auf. Der Zweck: Hat ein anderer Betrieb, mit dem wir zusammenarbeiten, eine vergleichbare Stelle frei, schlagen wir Sie dort vor und geben Ihre Angaben an diesen Betrieb weiter. Vergleichbar heißt: Die Stelle passt zu dem, was Sie in Ihrer Bewerbung angegeben haben. Der Betrieb darf Sie dann anrufen oder anschreiben, um mit Ihnen über die Stelle zu sprechen.</p>' +
        '<a data-gj="tp-mehr" href="' + TP_URL + '" target="_blank" rel="noopener">Weitere Informationen</a></div>';
      document.body.appendChild(tpModal);
      tpModal.addEventListener("click", function (e) {
        if (e.target === tpModal || (e.target && e.target.closest && e.target.closest('[data-gj="tp-zu"]'))) tpClose();
      });
      /* Solange das Fenster offen ist, bekommt das Formular (Formly) keine Tasten: Esc schliesst, Eingabetaste wirkt nur im Fenster */
      function tpKeys(e) {
        if (!tpModal || tpModal.hidden) return;
        if (e.type === "keydown" && (e.key === "Escape" || e.key === "Esc")) { e.preventDefault(); e.stopPropagation(); tpClose(); return; }
        if (e.key === "Enter") e.stopPropagation();
      }
      ["keydown", "keypress", "keyup"].forEach(function (ev) { document.addEventListener(ev, tpKeys, true); });
    }
    tpLast = src || null; tpModal.hidden = false; document.documentElement.style.overflow = "hidden";
    var zu = tpModal.querySelector('[data-gj="tp-zu"]'); if (zu) zu.focus();
  }
  document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest && e.target.closest('[data-gj="tp-details"]'); if (!a) return;
    e.preventDefault(); e.stopPropagation(); tpOpen(a);
  }, true);
  /* Eingabetaste auf "Details" darf das Formular nicht weiterschalten oder absenden, sondern oeffnet nur das Fenster */
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Enter" || !(e.target && e.target.closest && e.target.closest('[data-gj="tp-details"]'))) return;
    e.preventDefault(); e.stopImmediatePropagation(); tpOpen(e.target.closest('[data-gj="tp-details"]')); /* auch nicht contactGuard */
  }, true);
  function talentpoolFields() {
    var b = document.getElementById("f-talentpool"); if (!b) return;
    setField("talentpool", b.checked ? "ja" : "nein"); setField("talentpool_text", TP_TEXT);
  }

  /* ---------- Kontaktfelder: Platzhalter, Namensfeld spalten, Pflicht nur auf dem sichtbaren Feld ---------- */
  function setAttrs(el, attrs) { if (el) Object.keys(attrs).forEach(function (a) { el.setAttribute(a, attrs[a]); }); }
  var fName = q('[data-gj="f-name"]'), fVor = document.getElementById("f-vorname"), fNach = document.getElementById("f-nachname");
  setAttrs(fName, { id: "f-name", name: "name", "data-name": "name", placeholder: "Vor- und Nachname", autocomplete: "name", required: "required", minlength: "3" });
  setAttrs(document.getElementById("f-telefon"), { placeholder: "Telefonnummer", autocomplete: "tel-national", inputmode: "tel" });
  setAttrs(document.getElementById("f-email"), { placeholder: "E-Mail", autocomplete: "email", inputmode: "email" });
  setAttrs(document.getElementById("f-plz-ort"), { placeholder: "Dein Stadtteil/Ort", autocomplete: "address-level2" });
  [fVor, fNach].forEach(function (el) { if (el) { el.removeAttribute("required"); el.setAttribute("tabindex", "-1"); el.setAttribute("aria-hidden", "true"); } });
  function splitName() {
    if (!fName) return;
    var parts = fName.value.trim().replace(/\s+/g, " ").split(" ");
    var last = parts.length > 1 ? parts.pop() : "";
    if (fVor) fVor.value = parts.join(" ");
    if (fNach) fNach.value = last;
  }
  if (fName) { fName.addEventListener("input", splitName); fName.addEventListener("change", splitName); }
  function toE164(raw) {
    var s = String(raw || "").trim(), d = s.replace(/\D/g, "");
    if (!d) return raw;
    if (s.charAt(0) === "+") return "+" + d;                 /* 14: auslaendische Nummer mit +, Vorwahl behalten */
    if (d.indexOf("00") === 0) return "+" + d.slice(2);
    if (d.indexOf("0") === 0) return "+49" + d.slice(1);
    if (d.indexOf("49") === 0 && d.length >= 11) return "+" + d;
    return "+49" + d;
  }

  /* ---------- 14: Telefon und E-Mail vor dem Absenden pruefen ---------- */
  var BAD_PHONE = "Bitte gib eine korrekte Telefonnummer an.";
  function phoneProblem(raw) {
    var s = String(raw || "").trim(); if (!s) return "Bitte gib deine Telefonnummer an.";
    if (/[a-z]/i.test(s)) return BAD_PHONE;
    var e = toE164(s).replace(/\D/g, "");
    if (e.length < 9 || e.length > 15) return BAD_PHONE;
    if (e.indexOf("49") === 0) {
      var n = e.slice(2);
      if (n.length < 7 || n.length > 12 || n.charAt(0) === "0") return BAD_PHONE;
      if (/^(\d)\1{5,}$/.test(n) || /^1234567/.test(n)) return BAD_PHONE;
      if (n.charAt(0) === "1" && !/^1[5-7]\d{8,9}$/.test(n)) return BAD_PHONE;   /* 01 nur als Handy 015/016/017 */
      if (/^(900|180|137|138|118|700|800)/.test(n)) return BAD_PHONE;            /* Service- und Sondernummern */
    } else if (/^(\d)\1{6,}$/.test(e)) return BAD_PHONE;
    return "";
  }
  var EMAIL_RE = /^[a-z0-9.!#$%&'*+\/=?^_`{|}~-]+@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)*\.[a-z]{2,24}$/i;
  var TYPO = { "gmial.com": "gmail.com", "gmal.com": "gmail.com", "gmai.com": "gmail.com", "gamil.com": "gmail.com", "gnail.com": "gmail.com",
    "gmaill.com": "gmail.com", "gmail.co": "gmail.com", "gmail.con": "gmail.com", "gmail.cm": "gmail.com", "gmail.om": "gmail.com", "gmail.de": "gmail.com",
    "hotmial.com": "hotmail.com", "hotmai.com": "hotmail.com", "hotmail.con": "hotmail.com", "outlok.com": "outlook.com", "outlook.con": "outlook.com",
    "outlok.de": "outlook.de", "yahoo.con": "yahoo.com", "yaho.de": "yahoo.de", "icloud.con": "icloud.com", "iclod.com": "icloud.com",
    "web.dee": "web.de", "wed.de": "web.de", "gmx.dee": "gmx.de", "gmx.ne": "gmx.net", "gmx.nt": "gmx.net", "t-onlin.de": "t-online.de",
    "tonline.de": "t-online.de", "freenet.dee": "freenet.de" };
  function clearMsg(input) {
    var wrap = input.closest(".fn-field") || input; wrap.style.borderColor = "";
    var n = wrap.nextElementSibling; if (n && n.getAttribute("data-gj") === "feld-fehler") n.remove(); input.removeAttribute("aria-invalid");
  }
  function fieldMsg(input, text, link) {
    clearMsg(input); var wrap = input.closest(".fn-field") || input; wrap.style.borderColor = "#b42318";
    var m = document.createElement("p"); m.setAttribute("data-gj", "feld-fehler"); m.setAttribute("role", "alert"); m.className = "fn-hint";
    m.style.cssText = "color:#b42318;margin:-6px 0 12px;font-size:14px;line-height:1.4"; m.textContent = text;
    if (link) { var a = document.createElement("a"); a.href = "#"; a.textContent = link.label; a.style.cssText = "color:inherit;text-decoration:underline;margin-left:6px;font-weight:600";
      a.addEventListener("click", function (ev) { ev.preventDefault(); link.go(); clearMsg(input); }); m.appendChild(a); }
    wrap.after(m); input.setAttribute("aria-invalid", "true");
  }
  var mailOk = ""; /* Adresse, die der Bewerber trotz Tippfehler-Hinweis bestaetigt hat (zweites Absenden ohne Aenderung) */
  function contactGuard(e) {
    var t;
    if (e.type === "keydown") { if (e.key !== "Enter") return; t = e.target && e.target.closest && e.target.closest('[data-gj="contact2"]'); }
    else t = e.target && e.target.closest && e.target.closest('[data-form="submit-btn"], [type="submit"]');
    if (!t) return;
    var tel = document.getElementById("f-telefon"), mail = document.getElementById("f-email"), bad = false;
    if (tel && tel.offsetParent !== null) { var pp = phoneProblem(tel.value); if (pp) { fieldMsg(tel, pp); bad = true; } else clearMsg(tel); }
    if (mail && mail.offsetParent !== null) {
      var v = String(mail.value || "").trim(); mail.value = v;
      if (!v) { fieldMsg(mail, "Bitte gib deine E-Mail-Adresse an."); bad = true; }
      else if (/\s/.test(v) || /\.\.|^\.|\.@|@\./.test(v) || !EMAIL_RE.test(v)) { fieldMsg(mail, "Bitte gib eine korrekte E-Mail-Adresse an."); bad = true; }
      else {
        var parts = v.split("@"), fix = TYPO[parts[1].toLowerCase()];
        if (fix && mailOk !== v) { mailOk = v; fieldMsg(mail, "Meintest du " + parts[0] + "@" + fix + "?", { label: "Ja, korrigieren", go: function () { mail.value = parts[0] + "@" + fix; } }); bad = true; }
        else clearMsg(mail);
      }
    }
    if (bad) { e.preventDefault(); e.stopImmediatePropagation(); var first = document.querySelector('[aria-invalid="true"]'); if (first) { try { first.focus(); } catch (x) {} } }
  }
  document.addEventListener("click", contactGuard, true);
  document.addEventListener("keydown", contactGuard, true);
  ["f-telefon", "f-email"].forEach(function (id) { var el = document.getElementById(id); if (el) el.addEventListener("input", function () { clearMsg(el); }); });

  /* ---------- Fragen-Schritte aus der Collection-Liste vorbereiten (vor Formly) ---------- */
  var KO_MARK = /\s*\[>\s*absage\s*\]\s*$/i;
  var steps = document.querySelectorAll('[data-gj="steps"] [data-gj="step"]');
  var usedIds = {}, seenAnswer = false;
  steps.forEach(function (step, si) {
    var qidEl = step.querySelector('[data-gj="qid"]'), typEl = step.querySelector('[data-gj="typ"]');
    var qid = (qidEl && qidEl.textContent.trim().replace(/[^a-z0-9_-]/gi, "_").toLowerCase()) || ("frage_" + (si + 1));
    if (usedIds[qid]) qid = qid + "_" + (si + 1); usedIds[qid] = true;
    var multi = /mehrfach/i.test(typEl ? typEl.textContent : "");
    step.setAttribute("data-question-id", qid);
    var qEl = step.querySelector('[data-gj="q"]'); fillEl(qEl);
    var hint = step.querySelector('[data-gj="hint"]'); fillEl(hint); if (hint && !hint.textContent.trim()) { hint.remove(); hint = null; }
    var answers = step.querySelector('[data-gj="answers"]');
    var phEl = step.querySelector('[data-gj="platzhalter"]'), placeholder = phEl ? fill(phEl.textContent.trim()) : "";
    if (placeholder) {
      /* Freitext-Frage: Antworten und KO-Knopf weg, Textfeld plus Weiter-Knopf rein. */
      if (answers) { answers.remove(); answers = null; }
      var koOld = step.querySelector('[data-gj="ko"]'); if (koOld) koOld.remove();
      var wrap = document.createElement("div"); wrap.className = "fn-field gj-textarea-wrap";
      var ta = document.createElement("textarea"); ta.className = "fn-input gj-textarea"; ta.name = qid; ta.setAttribute("data-name", qid); ta.id = qid + "_text";
      ta.required = true; ta.rows = 4; ta.placeholder = placeholder; ta.setAttribute("minlength", "10"); wrap.appendChild(ta); step.appendChild(wrap);
      var go = document.createElement("a"); go.href = "#"; go.className = "fn-btn fn-btn-primary"; go.setAttribute("data-form", "next-btn"); go.setAttribute("data-gj", "next"); go.textContent = "Weiter"; step.appendChild(go);
      ta.addEventListener("input", function once() { ta.removeEventListener("input", once); dl({ event: "quiz_answer", quiz_step: qid, answer: "(Freitext)", first_answer: !seenAnswer }); seenAnswer = true; });
      multi = false;
    }
    var wrappers = step.querySelectorAll('[data-gj^="a"].w-radio, [data-gj^="a"].w-checkbox');
    var n = 0, koExtra = [];
    wrappers.forEach(function (w) {
      var input = w.querySelector("input"), label = w.querySelector(".w-form-label");
      fillEl(label);
      var text = label ? label.textContent.trim() : "";
      if (!text) { w.remove(); return; }
      /* 14.5: weitere Absage-Antworten. Endet ein Antworttext im CMS auf [>absage], wird daraus ein zusaetzlicher Absage-Knopf
         (wie die KO-Antwort), in CMS-Reihenfolge vor dem KO-Knopf. Das Kuerzel wird nie angezeigt oder gesendet. */
      if (KO_MARK.test(text)) { koExtra.push(text.replace(KO_MARK, "")); w.remove(); return; }
      n++;
      input.name = qid; input.value = text; input.id = qid + "_" + n;
      input.setAttribute("data-name", qid);
      if (label) label.setAttribute("for", input.id);
      if (multi) { input.type = "checkbox"; input.removeAttribute("data-form"); input.removeAttribute("name"); input.removeAttribute("data-name"); input.setAttribute("data-gj-multi", qid); w.classList.remove("w-radio"); w.classList.add("w-checkbox"); input.classList.remove("w-radio-input"); input.classList.add("w-checkbox-input"); }
    });
    if (multi) {
      /* Webflow sendet Kaestchen nur als true/false. Deshalb: Kaestchen ohne Namen, gewaehlte Texte in ein verstecktes Feld <qid> schreiben. */
      var joined = document.createElement("input"); joined.type = "hidden"; joined.name = qid; joined.setAttribute("data-name", qid); joined.value = ""; step.appendChild(joined);
      step.addEventListener("change", function () {
        joined.value = Array.prototype.map.call(step.querySelectorAll('input[data-gj-multi="' + qid + '"]:checked'), function (i) { return i.value; }).join("; ");
      });
    }
    var ko = step.querySelector('[data-gj="ko"]');
    if (koExtra.length) {
      var koHost = ko ? ko.parentNode : answers, koBase = ko;
      if (!koBase) { koBase = document.createElement("a"); koBase.setAttribute("data-gj", "ko"); koBase.href = "/absage"; koBase.className = "fn-btn fn-btn-exit w-inline-block"; koBase.innerHTML = '<div data-gj="ko-text"></div>'; }
      koExtra.forEach(function (t) {
        var c = koBase.cloneNode(true), ct = c.querySelector('[data-gj="ko-text"]');
        if (ct) ct.textContent = t; else c.textContent = t;
        c.setAttribute("data-answer-id", "ko");
        if (ko) ko.before(c); else if (koHost) koHost.appendChild(c);
      });
    }
    if (ko) { var kt = ko.querySelector('[data-gj="ko-text"]'); fillEl(kt); if (!kt || !kt.textContent.trim()) ko.remove(); else ko.setAttribute("data-answer-id", "ko"); }
    if (multi && answers) {
      answers.removeAttribute("data-radio-skip");
      var next = document.createElement("a"); next.href = "#"; next.className = "fn-btn fn-btn-primary"; next.setAttribute("data-form", "next-btn"); next.setAttribute("data-gj", "next");
      next.textContent = "Weiter"; answers.after(next);
    }
    if (si === 0) {
      /* Erste Frage: Kurzzeile nach Perspective-Muster, Ort, Zeitmodell und Startzeitpunkt. */
      var items = [];
      if (C.ort) items.push("\uD83D\uDCCD " + C.ort);
      if (C.zeitmodell || C.start) items.push("\uD83D\uDD56 " + [C.zeitmodell, C.start].filter(Boolean).join(" \u2192 "));
      if (qEl && items.length) { var meta = document.createElement("div"); meta.setAttribute("data-gj", "meta"); meta.innerHTML = items.map(function (t) { return "<span>" + esc(t) + "</span>"; }).join(""); (hint && hint.parentNode ? hint : qEl).after(meta); }
    }
  });

  /* ---------- Verzweigung (seit Version 12, nur aktiv, wenn eine Antwort ein Sprungziel traegt) ----------
     Sprungziel im CMS: Antworttext endet auf [>frage-id], z. B. "Vormittags, 10:00 bis 14:00 Uhr [>umfang_tag]".
     [>kontakt] springt zum ersten Kontaktschritt. Das Kuerzel wird vor der Anzeige entfernt und nie gesendet.
     Ohne ein einziges Sprungziel bleibt der Funnel exakt im bisherigen Formly-Grundmodus (keine Aenderung fuer bestehende Stellen).
     Mit Sprungzielen: Formly-Logikmodus (data-logic-extra), jeder Schritt bekommt eine Karte data-answer=<Schluessel>,
     jede Antwort data-go-to (Zielschluessel) und bei Spruengen data-skip-to (Schrittnummer, 1-basiert). Nur Vorwaerts-Spruenge. */
  var JUMP = /\s*\[>\s*([a-z0-9_-]+)\s*\]\s*$/i;
  var flowSteps = Array.prototype.slice.call(document.querySelectorAll('[data-form="multistep"] [data-form="step"]'));
  var branching = false, stepKey = [], keyIndex = {};
  flowSteps.forEach(function (s, i) {
    var key = s.getAttribute("data-question-id") || (s.getAttribute("data-gj") === "ort-step" ? "kontakt" : (s.getAttribute("data-gj") || ("schritt_" + (i + 1))));
    stepKey[i] = key; if (!(key in keyIndex)) keyIndex[key] = i;
    s.querySelectorAll("input").forEach(function (inp) { var m = JUMP.exec(inp.value || ""); if (m) branching = true; });
  });
  window.__gjBranching = branching;
  var edges = [];
  if (branching) {
    var form = document.querySelector('[data-form="multistep"]'); if (form) form.setAttribute("data-logic-extra", "true");
    flowSteps.forEach(function (s, i) {
      var nextKey = stepKey[i + 1] || "";
      edges[i] = {};
      /* Karte um den gesamten Inhalt des Schritts legen */
      var card = document.createElement("div"); card.setAttribute("data-answer", stepKey[i]); card.setAttribute("data-gj", "zweig");
      if (nextKey) card.setAttribute("data-go-to", nextKey);
      while (s.firstChild) card.appendChild(s.firstChild);
      s.appendChild(card);
      if (nextKey) edges[i][i + 1] = 1;
      var radios = 0, plain = 0;   /* 14.4: springen alle Einfach-Antworten, ist der naechste Schritt kein moeglicher Weg (Zaehler) */
      s.querySelectorAll("label").forEach(function (lab) {
        var inp = lab.querySelector("input"), span = lab.querySelector(".w-form-label"); if (!inp) return;
        if (inp.type === "radio") { radios++; if (!JUMP.test(inp.value || "")) plain++; }
        /* Im Logikmodus darf der Radio-Knopf nicht selbst "Weiter" ausloesen, sonst springt Formly vor dem Merken der Auswahl.
           Das Weiterschalten uebernimmt data-radio-skip auf dem Antwortblock. */
        if (inp.type === "radio" && inp.getAttribute("data-form") === "next-btn") inp.removeAttribute("data-form");
        var m = JUMP.exec(inp.value || ""); if (!m) return;
        var target = m[1].toLowerCase(), clean = inp.value.replace(JUMP, "");
        inp.value = clean; if (span) span.textContent = span.textContent.replace(JUMP, "");
        var ti = keyIndex[target];
        if (ti == null || ti <= i) { plain++; if (window.console) console.warn("[gj] Sprungziel ungueltig oder rueckwaerts:", target, "in", stepKey[i]); return; }
        lab.setAttribute("data-go-to", target);
        if (ti !== i + 1) lab.setAttribute("data-skip-to", String(ti + 1));
        edges[i][ti] = 1;
        if (ti === i + 1) plain++;
      });
      if (radios && !plain) delete edges[i][i + 1];
      /* Mehrfachauswahl: Kaestchen-Antworten tragen kein eigenes Ziel, es gilt das Ziel der Karte */
    });
    /* Im Logikmodus schaltet Formly die Browser-Pflichtfeldpruefung ab. Deshalb hier selbst pruefen:
       Mehrfachauswahl mindestens ein Haken, im letzten Schritt Telefon und Datenschutz-Haken. */
    var msg = function (anchor, text) {
      var m = anchor.parentNode.querySelector('[data-gj="must"]');
      if (!m) { m = document.createElement("p"); m.setAttribute("data-gj", "must"); m.className = "fn-hint"; m.style.color = "#b42318"; anchor.after(m); }
      m.textContent = text; setTimeout(function () { if (m && m.parentNode) m.remove(); }, 4000);
    };
    var guard = function (e) {
      var t = e.target && e.target.closest && e.target.closest('[data-gj="next"], [data-gj="ok-btn"], [data-form="submit-btn"], [type="submit"]');
      if (e.type === "keydown") { if (e.key !== "Enter") return; t = e.target && e.target.closest && e.target.closest('[data-gj="contact2"]'); }
      if (!t) return;
      var step = t.closest('[data-form="step"]'); if (!step) return;
      var bad = null;
      if (step.matches('[data-gj="step"]')) {
        if (step.querySelector("input[data-gj-multi]") && !step.querySelector("input[data-gj-multi]:checked")) bad = [t, "Bitte wähle mindestens eine Antwort."];
      } else {
        Array.prototype.forEach.call(step.querySelectorAll("input[required]"), function (el) {
          if (bad || el.offsetParent === null) return;
          if (el.type === "checkbox" ? !el.checked : !String(el.value || "").trim()) bad = [el.type === "checkbox" ? (el.closest("label") || el) : el, el.type === "checkbox" ? "Bitte bestätige die Datenschutzbestimmungen." : "Bitte fülle dieses Feld aus."];
        });
      }
      if (bad) { e.preventDefault(); e.stopImmediatePropagation(); msg(bad[0], bad[1]); }
    };
    document.addEventListener("click", guard, true);
    document.addEventListener("keydown", guard, true);
    /* Bewerber, die vorher eine andere Richtung gewaehlt hatten: Antworten nicht besuchter Schritte beim Absenden leeren */
  }
  /* 14.4: laengste Restlaenge (Fragen inkl. Schritt i) bis zum Kontaktschritt. Spruenge gehen nur nach vorne, der Graph ist kreisfrei.
     Die angezeigte Gesamtzahl kann dadurch nur gleich bleiben oder kleiner werden, nie wachsen. */
  var longMemo = {};
  function longest(i) {
    var goal = keyIndex.kontakt != null ? keyIndex.kontakt : flowSteps.length - 2;
    if (i >= goal) return 0;
    if (longMemo[i] != null) return longMemo[i];
    var nx = Object.keys(edges[i] || {}).map(Number).filter(function (n) { return n > i; }), best = 0;
    nx.forEach(function (n) { best = Math.max(best, longest(n)); });
    return (longMemo[i] = nx.length ? 1 + best : goal - i);
  }
  var visited = [];

  /* ---------- Zaehler und Fortschrittslinie (eigene Logik, Formly-Zaehler deaktiviert) ---------- */
  var counterEl = q('[data-gj="counter"]'), fill = q('[data-gj="bar-fill"]');
  document.querySelectorAll("[data-text]").forEach(function (el) { el.removeAttribute("data-text"); });
  var allSteps = Array.prototype.slice.call(document.querySelectorAll('[data-form="step"]'));
  var total = Math.max(1, allSteps.length - 2);     /* Fragen = alle Schritte ohne die zwei Kontaktschritte */
  var contactSeen = false, done = false, lastIdx = null;
  /* 14: nur scrollen, wenn der Fragenkopf oberhalb des Bildschirms liegt; nativ und vom Bewerber jederzeit unterbrechbar. */
  function scrollToHead() {
    var anchor = q('[data-gj="counter"]') || mform; if (!anchor) return;
    var top = anchor.getBoundingClientRect().top; if (top >= 0) return;
    var y = Math.max(0, (window.pageYOffset || document.documentElement.scrollTop || 0) + top - 12);
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    try { window.scrollTo({ top: y, behavior: (reduce || -top > 2 * window.innerHeight) ? "auto" : "smooth" }); } catch (e) { window.scrollTo(0, y); }
  }
  function paint() {
    if (done) return;
    var idx = -1;
    allSteps.forEach(function (s, i) { if (idx < 0 && getComputedStyle(s).display !== "none") idx = i; });
    if (idx < 0) idx = 0;
    if (lastIdx !== null && idx !== lastIdx) scrollToHead();   /* 14: eigenes, unterbrechbares Scrollen statt Formly-Animation */
    lastIdx = idx;
    if (branching) {
      /* Pfad mitschreiben (zurueck = Pfad kuerzen), Zaehler = Position im Pfad von voraussichtlicher Pfadlaenge */
      var pos = visited.indexOf(idx); if (pos >= 0) visited = visited.slice(0, pos + 1); else visited.push(idx);
      var goal = keyIndex.kontakt != null ? keyIndex.kontakt : total;
      var onC = idx >= goal;
      if (onC && !contactSeen) { contactSeen = true; dl({ event: "gj_contact_view" }); }
      /* 14.4: "Frage k von n", n = bisher beantwortete plus laengster moeglicher Rest. n waechst nie, ueberspringt eine Antwort
         Fragen, wird n kleiner (Wunsch Timur 20.10.2026, aktiv-plus). Balken = k von n plus zwei Kontaktschritte. */
      var k = visited.filter(function (v) { return v < goal; }).length, n = onC ? k : (k - 1 + longest(idx));
      if (counterEl) counterEl.textContent = !onC ? ("Frage " + k + " von " + n) : (idx === goal ? "Fast geschafft" : "Letzter Schritt");
      if (fill) fill.style.width = Math.max(6, Math.round((onC ? (k + 1 + (idx - goal)) / (k + 3) : k / (n + 2)) * 100)) + "%";
      return;
    }
    var onContact = idx >= total;
    if (onContact && !contactSeen) { contactSeen = true; dl({ event: "gj_contact_view" }); }
    if (counterEl) counterEl.textContent = idx < total ? ("Frage " + (idx + 1) + " von " + total) : (idx === total ? "Fast geschafft" : "Letzter Schritt");
    if (fill) fill.style.width = Math.max(6, Math.round(((idx + 1) / (total + 2)) * 100)) + "%";
  }
  var mo = new MutationObserver(paint);
  allSteps.forEach(function (s) { mo.observe(s, { attributes: true, attributeFilter: ["style", "class"] }); });
  window.addEventListener("load", paint); paint();

  /* ---------- Attribution: fbc/fbp, UTM, Anzeigen-Namen, Nutzer-ID, Stellen-Zuordnung ---------- */
  var DAYS = 90;
  function getParam(n) { try { return new URLSearchParams(location.search).get(n); } catch (e) { return null; } }
  function setCookie(n, v, d) { try { var t = new Date(); t.setTime(t.getTime() + d * 864e5); document.cookie = n + "=" + encodeURIComponent(v) + "; path=/; expires=" + t.toUTCString() + "; SameSite=Lax; Secure"; } catch (e) {} }
  function getCookie(n) { var hit = document.cookie.split(";").map(function (s) { return s.trim(); }).filter(function (c) { return c.indexOf(n + "=") === 0; })[0]; return hit ? decodeURIComponent(hit.split("=").slice(1).join("=")) : null; }
  function ls(a, v) { try { if (v === undefined) return localStorage.getItem(a); localStorage.setItem(a, v); return v; } catch (e) { return null; } }
  function ss(a, v) { try { if (v === undefined) return sessionStorage.getItem(a); sessionStorage.setItem(a, v); return v; } catch (e) { return null; } }
  function uuid() { return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function (c) { var r = crypto.getRandomValues(new Uint8Array(1))[0] & 15, v = c === "x" ? r : (r & 3 | 8); return v.toString(16); }); }
  function metaId(s) { var m = String(s || "").match(/fb\.1\.(\d{10,})\.([A-Za-z0-9_-]+)/); return m ? "fb.1." + m[1] + "." + m[2].slice(0, 4096) : null; }
  var fbp = metaId(getCookie("_fbp")) || ("fb.1." + Date.now() + "." + Math.floor(1e9 + Math.random() * 9e9)); setCookie("_fbp", fbp, DAYS);
  var fbclidRaw = getParam("fbclid"), fbclid = (fbclidRaw || "").replace(/[^A-Za-z0-9_-]/g, "");
  if (fbclid) ls("gj_fbclid", fbclid); else fbclid = ls("gj_fbclid") || "";
  var fbc = fbclidRaw ? ("fb.1." + Date.now() + "." + fbclid) : metaId(getCookie("_fbc")); if (fbc) setCookie("_fbc", fbc, DAYS);
  var eid = getCookie("_gj_uid") || ls("gj_uid") || uuid(); setCookie("_gj_uid", eid, 365); ls("gj_uid", eid);
  var V = { fbp: fbp, fbc: fbc || "", fbclid: fbclid, external_id: eid, user_agent: (navigator.userAgent || "").slice(0, 300),
            event_source_url: location.origin + location.pathname, landing_url: (ss("gj_landing") || ss("gj_landing", location.href) || "").slice(0, 250),
            page_referrer: (document.referrer || "").slice(0, 250), stelle: C.slug, kunde: C.firma, stellenbezeichnung: C.stelle, ort: C.ort,
            pixel_id: C.pixel, ziel_webhook: C.ziel, ka: C.ka };
  ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "utm_id", "campaign_name", "adset_name", "ad_name", "placement", "site_source_name", "gclid", "ttclid", "msclkid"]
    .forEach(function (key) { var v = getParam(key); if (v) ss("gj_p_" + key, v); var w = v || ss("gj_p_" + key); if (w) V[key] = String(w).slice(0, 250); });
  var start = ss("gj_start") || ss("gj_start", String(Date.now()));
  function setField(name, value) {
    if (value == null || value === "") return;
    document.querySelectorAll("form").forEach(function (form) {
      var el = form.querySelector('input[name="' + name + '"]');
      if (!el) { el = document.createElement("input"); el.type = "hidden"; el.name = name; el.setAttribute("data-name", name); form.appendChild(el); }
      el.value = value; el.setAttribute("value", value);
    });
  }
  function writeAll() { Object.keys(V).forEach(function (key) { setField(key, V[key]); }); }
  writeAll(); var end = Date.now() + 5000; var iv = setInterval(function () { writeAll(); if (Date.now() > end) clearInterval(iv); }, 300);
  /* 16: Talentpool-Felder sofort, bei jeder Aenderung des Kaestchens und noch einmal beim Absenden (prepareSubmit) */
  talentpoolFields();
  document.addEventListener("change", function (e) { if (e.target && e.target.id === "f-talentpool") talentpoolFields(); }, true);
  /* Formly loest das Absenden ueber jQuery aus, dabei feuert kein natives submit-Ereignis. Deshalb zusaetzlich am Klick auf den
     Absenden-Knopf und an der Eingabetaste im letzten Schritt ansetzen. */
  /* Zielpaket fuer den LeadTable-Webhook: NUR Antworten (Schluessel = Frage-ID, Mehrfachauswahl als "A; B") plus Kontaktdaten. */
  function answers() {
    var out = {}, form = document.getElementById("bewerbung-form"); if (!form) return out;
    Array.prototype.forEach.call(document.querySelectorAll('[data-gj="step"][data-question-id]'), function (s) {
      var id = s.getAttribute("data-question-id"); if (!id) return;
      Array.prototype.forEach.call(form.querySelectorAll('[name="' + id + '"]'), function (el) {
        if (el.type === "radio" || el.type === "checkbox") { if (el.checked) out[id] = el.value; }
        else if (el.value && String(el.value).trim()) out[id] = String(el.value).trim();
      });
    });
    return out;
  }
  var LEAD_SKIP = { stelle: 1, kunde: 1, stellenbezeichnung: 1, ort: 1, pixel_id: 1, ziel_webhook: 1, ka: 1 };
  function buildLead(tof) {
    var out = { vorname: ((fVor && fVor.value) || "").trim(), nachname: ((fNach && fNach.value) || "").trim(),
                telefon: val("f-telefon"), email: val("f-email"), plz_ort: val("f-plz-ort") };
    var a = answers(); Object.keys(a).forEach(function (key) { out[key] = a[key]; });
    /* 16: kein "datenschutz" mehr (es gibt keine Zustimmung mehr); "talentpool" geht nie an LeadTable, nur ans Portal. */
    /* Werbe- und Technikfelder (Attribution) mitgeben, Stellen-Angaben und Ziel-Adresse nicht. */
    Object.keys(V).forEach(function (key) { if (!LEAD_SKIP[key] && V[key] != null && V[key] !== "") out[key] = V[key]; });
    if (tof) out.time_on_funnel = tof;
    return out;
  }
  function prepareSubmit() {
    if (branching) {
      /* Nur Antworten aus dem tatsaechlich gegangenen Pfad senden (Richtungswechsel per Zurueck hinterlassen sonst alte Antworten) */
      flowSteps.forEach(function (s, i) {
        if (visited.indexOf(i) >= 0 || !s.matches('[data-gj="step"]')) return;
        s.querySelectorAll("input").forEach(function (el) { if (el.type === "radio" || el.type === "checkbox") el.checked = false; else if (el.type === "hidden") el.value = ""; });
        s.querySelectorAll("textarea").forEach(function (el) { el.value = ""; });
      });
    }
    splitName();
    var tel = document.getElementById("f-telefon"); if (tel && tel.value.trim()) tel.value = toE164(tel.value);
    var tof = String(Math.round((Date.now() - Number(start)) / 1000));
    setField("time_on_funnel", tof); writeAll(); talentpoolFields();
    try { setField("lead_json", JSON.stringify(buildLead(tof))); } catch (e) {}
  }
  document.addEventListener("submit", prepareSubmit, true);
  document.addEventListener("click", function (e) { if (e.target && e.target.closest && e.target.closest('[data-form="submit-btn"], [type="submit"]')) prepareSubmit(); }, true);
  document.addEventListener("keydown", function (e) { if (e.key === "Enter" && e.target && e.target.closest && e.target.closest('[data-gj="contact2"]')) prepareSubmit(); }, true);
  function dl(obj) { window.dataLayer = window.dataLayer || []; obj.event_id = uuid();
    /* Felder, die nur fuer EINE Meldung gelten, in jeder Meldung ausdruecklich auf null setzen: der Tag Manager merkt sich Werte sonst
       bis zur naechsten Meldung, die sie ueberschreibt (Fehlerbild 17.10.: Lead hiess ploetzlich "Antwort: abwann = Ab sofort"). */
    ["meta_event", "meta_cd", "quiz_step", "answer"].forEach(function (k) { if (!(k in obj)) obj[k] = null; });
    /* 13.2: Zusatzfelder zusaetzlich als JSON-Text (meta_cd_json), weil der Server-Tag das Objekt nicht sauber uebernimmt. */
    try { obj.meta_cd_json = obj.meta_cd && typeof obj.meta_cd === "object" ? JSON.stringify(obj.meta_cd) : null; } catch (e) { obj.meta_cd_json = null; }
    window.__gjLastEventId = obj.event_id; window.__gjLast = obj; window.dataLayer.push(obj); return obj.event_id; }
  /* Meta-Ereignisname je Antwort (wie Perspective "Answer Clicked: ..."): nur ASCII, max. 50 Zeichen; der Volltext steht in meta_cd. */
  function ascii(s) { return String(s == null ? "" : s).replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/Ä/g, "Ae").replace(/Ö/g, "Oe").replace(/Ü/g, "Ue").replace(/ß/g, "ss").replace(/[^\x20-\x7E]/g, "").replace(/\s+/g, " ").trim(); }
  function answerEventName(qid, answer) { return ("Antwort: " + ascii(qid) + " = " + ascii(answer)).slice(0, 50).trim(); }
  function stepIndex(step) { var all = document.querySelectorAll('[data-gj="step"][data-question-id]'); return Array.prototype.indexOf.call(all, step) + 1; }
  function interestLevel() { var lvl = ""; try { TH.forEach(function (t) { if (fired[t[1]]) lvl = t[1]; }); } catch (e) {} return lvl; }
  dl(Object.assign({ event: "gj_attribution_ready" }, V));

  /* ---------- Erfolgsmeldung: Darstellung umschalten, Lead-Events (Lead + SubmitApplication, mit user_data fuer den Abgleich) ---------- */
  function val(id) { var el = document.getElementById(id); return el && el.value ? String(el.value).trim() : ""; }
  function normPhone(p) { return toE164(p).replace(/\D/g, ""); }
  /* 15: Prueft die Top-Kriterien gegen die Antworten. Ein Kriterium zaehlt nur, wenn seine Frage auf der Seite steht und mindestens eine
     seiner Antworten dort wirklich angeboten wird (Freitext-Fragen: Vergleich mit dem Text). Ungueltige Kriterien werden ignoriert und in der
     Konsole gemeldet, damit ein Tippfehler nie alle Leads abschaltet. Mehrfachauswahl: eine der genannten Antworten reicht. */
  function topCheck(ans) {
    if (!TOP) return { aktiv: false, ok: true, fehlt: [], ignoriert: [] };
    var gueltig = 0, fehlt = [], ignoriert = [];
    TOP.forEach(function (c) {
      var step = null; Array.prototype.forEach.call(document.querySelectorAll('[data-gj="step"][data-question-id]'), function (s) { if (s.getAttribute("data-question-id") === c.id) step = s; });
      if (!step) { ignoriert.push(c.text); return; }
      var moegl = Array.prototype.map.call(step.querySelectorAll('input[type="radio"], input[type="checkbox"]'), function (i) { return normA(i.value); });
      if (moegl.length && !c.opts.some(function (o) { return moegl.indexOf(o) >= 0; })) { ignoriert.push(c.text); return; }
      gueltig++;
      var given = String(ans[c.id] || "").split(";").map(normA).filter(Boolean);
      if (!given.some(function (g) { return c.opts.indexOf(g) >= 0; })) fehlt.push(c.id);
    });
    if (ignoriert.length && window.console) console.warn("GlanzJobs: Top-Kriterien ignoriert (Frage oder Antwort nicht gefunden):", ignoriert);
    return { aktiv: gueltig > 0, ok: fehlt.length === 0, fehlt: fehlt, ignoriert: ignoriert };
  }
  window.__gjTopCheck = function () { try { return topCheck(answers()); } catch (e) { return { fehler: String(e) }; } };
  var okEl = document.getElementById("bewerbung-erfolgreich"), leadSent = false;
  function checkLead() {
    if (leadSent || !okEl || getComputedStyle(okEl).display === "none") return; leadSent = true;
    done = true; if (page) page.setAttribute("data-gj-state", "done"); if (fill) fill.style.width = "100%";
    var plzOrt = val("f-plz-ort"), zip = (plzOrt.match(/\b\d{5}\b/) || [""])[0], city = plzOrt.replace(/\b\d{5}\b/, "").replace(/[,\s]+/g, " ").trim();
    /* 13.3: Feldnamen, die der Stape-Meta-Server-Tag automatisch erkennt (email, phone, first_name, last_name, postal_code, address[].city);
       die Kurzformen em/ph/fn/ln/zp/ct hat er ignoriert, deshalb fehlten E-Mail, Telefon, Name und PLZ beim Server-Lead. Hashing macht der Server. */
    var ud = { email: val("f-email").toLowerCase(), phone: normPhone(val("f-telefon")), first_name: val("f-vorname"), last_name: val("f-nachname"),
               postal_code: zip, city: city, country: "de", external_id: eid, fbc: fbc || "", fbp: fbp };
    Object.keys(ud).forEach(function (key) { if (!ud[key]) delete ud[key]; });
    ud.address = [{ first_name: ud.first_name || "", last_name: ud.last_name || "", city: city || "", postal_code: zip || "", country: "de" }];
    var tof = Math.round((Date.now() - Number(start)) / 1000);
    /* Alle Antworten als Zusatzfelder (custom_data) mitgeben, Schluessel = Frage-ID: erlaubt in Meta eigene Conversions wie "Lead mit fuehrerschein = Ja". */
    var cd = {}, ans = {}; try { ans = answers(); Object.keys(ans).forEach(function (key) { cd[key] = ans[key]; }); } catch (e) {}
    cd.content_name = C.slug; cd.content_category = "Bewerbung"; cd.time_on_funnel = tof; var il = interestLevel(); if (il) cd.interest = il;
    /* 15: "Lead" nur fuer Top-Bewerber, wenn die Stelle Top-Kriterien hat; "SubmitApplication" immer. Bei jedem Fehler gilt: Lead senden (wie bisher). */
    var top = { aktiv: false, ok: true }; try { top = topCheck(ans); } catch (e) {}
    window.__gjTop = top; if (top.aktiv) cd.top_bewerber = top.ok ? "ja" : "nein";
    if (top.ok) dl({ event: "gj_lead", user_data: ud, stelle: C.slug, kunde: C.firma, time_on_funnel: tof, meta_cd: cd });
    dl({ event: "gj_submit_application", user_data: ud, stelle: C.slug, kunde: C.firma, time_on_funnel: tof, meta_cd: cd });
  }
  if (okEl) { new MutationObserver(checkLead).observe(okEl, { attributes: true, attributeFilter: ["style", "class"] }); setTimeout(checkLead, 0); }

  /* ---------- Quiz-Events ---------- */
  document.addEventListener("change", function (e) {
    var el = e.target; if (!el || !el.matches('input[type="radio"], input[type="checkbox"]')) return;
    if (el.type === "radio" && !el.checked) return;
    var step = el.closest('[data-gj="step"]'); if (!step) return;
    var qid = step.getAttribute("data-question-id"), ans = String(el.value == null ? "" : el.value).trim();
    dl({ event: "quiz_answer", quiz_step: qid, answer: ans, first_answer: !seenAnswer });
    seenAnswer = true;
    /* Eigenes Meta-Ereignis je geklickter Antwort, damit in Meta eigene Conversions je Antwort moeglich sind (meta_event = Name, meta_cd = Zusatzfelder). */
    if (ans) { try { dl({ event: "gj_answer", quiz_step: qid, answer: ans, meta_event: answerEventName(qid, ans), meta_cd: { frage: qid, antwort: ans, schritt: stepIndex(step), content_name: C.slug } }); } catch (e) {} }
  }, true);
  document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest && e.target.closest('a[href*="/absage"]'); if (!a) return;
    var step = a.closest('[data-gj="step"]');
    var kq = step ? step.getAttribute("data-question-id") : "", ka = (a.textContent || "").trim();
    dl({ event: "quiz_ko", quiz_step: kq, answer: ka, meta_cd: { frage: kq, antwort: ka, schritt: step ? stepIndex(step) : 0, content_name: C.slug } });
  }, true);
  var contactDone = false;
  document.addEventListener("focusin", function (e) {
    if (contactDone) return; var t = e.target;
    if (t && t.closest && t.closest('[data-gj="contact"], [data-gj="contact2"]') && t.matches("input, textarea")) { contactDone = true; dl({ event: "contact_start" }); }
  }, true);

  /* ---------- Zeit-Events (aktiv sichtbare Zeit) ---------- */
  var TH = [[10, "low_interest"], [25, "mid_interest"], [60, "high_interest"], [90, "super_high_interest"]], fired = {}, active = 0, last = null, raf = null;
  function fire(name) { dl({ event: "gj_time_" + name, interest: name }); }
  function tick() { if (document.visibilityState !== "visible") return; var now = performance.now(); if (last != null) active += (now - last) / 1000; last = now;
    TH.forEach(function (t) { if (active >= t[0] && !fired[t[1]]) { fired[t[1]] = true; fire(t[1]); } }); raf = requestAnimationFrame(tick); }
  document.addEventListener("visibilitychange", function () { if (document.visibilityState === "visible") { last = performance.now(); tick(); } else { cancelAnimationFrame(raf); last = null; } });
  if (document.visibilityState === "visible") { last = performance.now(); raf = requestAnimationFrame(tick); }

  /* ---------- Verlassen-Warnung ---------- */
  var dirty = false, safe = false;
  ["pointerdown", "keydown", "input", "change"].forEach(function (ev) { document.addEventListener(ev, function () { dirty = true; }, { capture: true, passive: true }); });
  document.addEventListener("click", function (e) { if (e.target && e.target.closest && e.target.closest('a[href*="/absage"], [type="submit"], [data-gj="ghost"], [data-gj="legal"] a, [data-gj="inno"], [data-gj="ds-hinweis"] a, [data-gj="tp-mehr"]')) safe = true; }, true);
  document.addEventListener("submit", function () { safe = true; }, true);
  window.addEventListener("beforeunload", function (e) { if (!dirty || safe) return; e.preventDefault(); e.returnValue = ""; });
})();
