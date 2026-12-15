# GlanzJobs Bewerbungsfunnel (Webflow-Laufzeitcode)

`funnel.js` ist der Laufzeit-Code der Webflow-Vorlage "Stellen Template" (Seite bewerbung.glanzjobs.de/job/...).
Er wird ueber jsDelivr mit festem Commit eingebunden, z. B.
`https://cdn.jsdelivr.net/gh/temutluer-glitch/glanzjobs-funnel@<commit>/funnel.js`.
Aufgaben: Fragen-Schritte aus der Collection-Liste vorbereiten (Radio-Namen und -Werte, KO-Knopf, Mehrfachauswahl),
Zaehler und Fortschrittsbalken, Attribution (fbc/fbp, UTM, Anzeigen-Namen) in versteckte Felder, Quiz- und Zeit-Events
fuer den Google Tag Manager, Verlassen-Warnung. Enthaelt keine Geheimnisse. Dokumentation (Ablaeufe, Stellen, Tracking, Entscheidungen) liegt im privaten Repo temutluer-glitch/funnel-system. Dieses Repo muss oeffentlich bleiben, weil jsDelivr nur oeffentliche Repos ausliefert.

## Dateien

- `funnel.js`: Laufzeit-Logik (Schritte, Zaehler, Attribution, Events). Laedt im Seitenfuss der Stellen-Vorlage VOR Formly.
- `funnel.css`: Design (Version 6, Muster cf-jobs). Laedt im `<head>` der Stellen-Vorlage und der Absage-Seite. Alle Selektoren haengen an `data-gj`-Attributen, die Webflow-Klassen bleiben unberuehrt. Kundenfarbe kommt als `--gj` aus funnel.js.

- `erfassung.js` (seit 2026-10-23, Funnel-Erfassung PROJ-30): meldet Besuch, Fragen-Definition, Schritte, Antworten, Herkunft, Absage, Bewerbung und Zeit je Schritt sofort an die eigene Annahmestelle `https://erfassung.glanzjobs.de` (von dort an Tinybird, Frankfurt). Liest nur, was funnel.js vorbereitet hat; schreibt keine Cookies, keinen Speicher, nichts in den dataLayer, keine Formularfelder; sendet keine Namen, Kontaktdaten, Freitexte oder Browserkennung. Laedt im Seitenfuss NACH funnel.js und Formly, mit `defer`. Aktiv nur auf bewerbung.glanzjobs.de und der Webflow-Testadresse. Test-Kennzeichen: `?gj_test=1`. Annahmestelle und Probe liegen im privaten Repo temutluer-glitch/funnel-erfassung.

- `karriere.css` und `karriere.js` (seit 2026-12-08): Karriereseite `/karriere/<slug>` aus der Webflow-Sammlung "Karriereseiten". Aufbau fuer alle gleich, Optik je Eintrag (Farben, Formensprache keil/welle/bogen/karte/schlicht, Ecken, Schrift, Hintergrundmotiv, Bilder, eigenes CSS). Laden nur in der Vorlage "Karriereseiten Template".
- `karriere-ebene.js` (seit 2026-12-08): oeffnet die Karriereseite als Ebene ueber dem Funnel. Laeuft in der Stellen-Vorlage, greift nur bei Stellen mit der Frage-ID `weitermachen`. Slug der Karriereseite = Slug der Stelle ohne `-test`, oder `karriereseite` im JSON des Felds Grosser Funnel. Fehlt die Karriereseite, laeuft der Funnel normal weiter.
- Tracking der Karriereseite (seit 2026-12-10: karriere.js 1.1.0, karriere-ebene.js 1.1, erfassung.js 1.1.0): Im Funnel meldet die Karriereseite per postMessage an die Ebene, die Ebene als Fenster-Ereignis `gj-karriere` an erfassung.js, und nur erfassung.js sendet (Ereignisart `karriere`: geoeffnet, zurueck, weiter, Scrolltiefe 25/50/75/100, gesehene Abschnitte, aufgeklappte haeufige Fragen, Klicks, aktive Lesezeit). Gemeldet wird nur Inhalt der Seite, nie eine Eingabe; keine Cookies, kein Speicher, kein fremder Dienst. Solange die Ebene offen ist, steht die Uhr der Frage dahinter still. Direkt geoeffnet (ohne Funnel) misst die Karriereseite nichts. Reihenfolge beim Ausrollen: erst die Annahmestelle (sie weist Sendungen mit unbekannter Art ganz ab), dann die Skripte. Probe: `browsertest/karriere-probe.mjs` im Repo funnel-erfassung.

Alle Dateien werden per jsDelivr auf einen Commit gepinnt (`@<commit-hash>`). Neue Version = committen, pushen, Hash im Webflow-Custom-Code eintragen, Seite veroeffentlichen.

## Paket an LeadTable (lead_json, seit Version 10, erweitert in Version 11)

Beim Absenden schreibt funnel.js das fertige Zielpaket als JSON-Text in das versteckte Feld `lead_json`. Darin stehen: die Antworten des Bewerbers (Schluessel = Frage-ID aus der Fragenbank, Mehrfachauswahl als "A; B"), Kontaktdaten `vorname`, `nachname`, `telefon` (+49-Format), `email`, `plz_ort` (bis Version 15.1 auch `datenschutz` true/false, seit Version 16 nicht mehr) sowie die Werbe- und Technikfelder fuer die Zuordnung in LeadTable (utm_source, utm_medium, utm_campaign, utm_content, utm_term, utm_id, campaign_name, adset_name, ad_name, placement, site_source_name, gclid, ttclid, msclkid, fbclid, fbp, fbc, external_id, user_agent, event_source_url, landing_url, page_referrer, time_on_funnel; nur wenn gefuellt). NICHT dabei: `talentpool` und `talentpool_text` (seit Version 16, nur fuer das Partnerportal), `name` (doppelt zu vorname/nachname), `stelle`, `kunde`, `stellenbezeichnung`, `ort` (Einsatzort der Stelle), `pixel_id`, `ziel_webhook`. Diese bleiben nur im Webflow-Formular fuer Make und Tag Manager. Make-Szenario 7876191 sendet im HTTP-Modul `lead_json` unveraendert an den Ziel-Webhook der Stelle (Fallback auf das volle Formular nur, wenn lead_json fehlt).

## Version 17.1 (2026-12-15): Fusszeile nur noch mit Impressum, Link auf das Impressum von BewerberWerk
- In der Fusszeile `[data-gj=legal]` entfallen die Zeile "(c) Jahr Firma" und der Link "Datenschutz" (Wunsch Timur 15.12.2026: die Hinweiszeile fuehrt bereits auf die Datenschutzhinweise fuer Bewerber). Es bleibt allein der Link "Impressum".
- Der Link "Impressum" zeigt auf jeder Stelle fest auf https://bewerber-werk.de/impressum (Konstante `IMP_URL`, einzige Stelle im Code; Diensteanbieter dort: InnoSolv GmbH), nicht mehr auf das Impressum des Kunden. Er erscheint immer, vorher nur bei gueltiger Adresse im CMS-Feld. Neuer Tab, keine Verlassen-Warnung, Optik wie bisher.
- Die Hinweiszeile `[data-gj=ds-hinweis]` steht unveraendert an derselben Stelle (direkt ueber dem Impressum-Link, auf jedem Schritt), darunter folgt die Zeile "Recruiting Umsetzung durch BewerberWerk" `[data-gj=inno]` mit unveraendert 56 px Abstand nach oben.
- Die CMS-Felder `impressum-link` (`data-k="imp"`) und `datenschutz-link` (`data-k="ds"`) werden im Funnel nicht mehr verwendet. Sie bleiben in Webflow bestehen und in `window.__gjConfig` lesbar; die Karriereseite (karriere.js) nutzt sie weiter.
- Unveraendert: Wortlaut und Links der Hinweiszeile, SSL-Zeile, Talentpool-Haken und Fenster "Details", Formularfelder, `lead_json`, Ereignisse fuer den Tag Manager, Absage-Seite (sie hatte nie eine solche Fusszeile). funnel.css aendert sich nicht: In Webflow ist nur der Hash von funnel.js zu tauschen (Vorlage, Footer-Code).
- Live seit 15.12.2026 (Commit 25c6963372e3952c509ba6822bd6bc3e270c336f fuer funnel.js in der Vorlage; funnel.css bleibt auf 2fcbd74; Freigabe Timur). Vorher auf der Testadresse veroeffentlicht und alle Seiten mit live verglichen (einziger Unterschied: Kommentar und funnel.js-Hash); nach dem Live-Gang alle veroeffentlichten Stellen mit dem neuen Hash, live geprueft auf 320, 390, 768 und 1440 px (zwei Stellen bis zum letzten Schritt), die abgefangene Sendung an Webflow ist feldgleich zur Version 17.
- Geprueft am 15.12.2026 an vier veroeffentlichten Stellen (Live-Seite mit `gj_test=1`, nur funnel.js im Pruef-Browser gegen diese Fassung getauscht, Messung gesperrt, nichts abgesendet; 320, 390, 768 und 1440 px, zwei Stellen bis zum letzten Schritt durchgeklickt): in der Fusszeile steht nur noch "Impressum" mit Ziel https://bewerber-werk.de/impressum (neuer Tab), auf jeder Stelle gleich und unabhaengig vom CMS-Feld; kein "(c)" und kein Link "Datenschutz" mehr; Hinweiszeile unveraendert (Wortlaut, Ziele, zwei Zeilen am Handy, eine am Computer, ausserhalb des Kastens, auf erstem und letztem Schritt, direkt ueber dem Impressum); Abstand Impressum zur BewerberWerk-Zeile 56 px; kein Querscrollen, keine Skriptfehler; Talentpool-Haken unveraendert. Die abgefangene Sendung an Webflow ist feldgleich zur Live-Fassung 17 (42 Felder, lead_json mit 21 Schluesseln; es unterscheiden sich nur die je Besuch neu erzeugten Kennungen).

## Version 17 (2026-12-10): Datenschutz-Links auf die Datenschutzhinweise fuer Bewerber, Hinweiszeile nennt GlanzJobs.de
- Fuer die Bewerbung ist die InnoSolv GmbH (GlanzJobs) selbst verantwortlich. Der Link "Datenschutz" in der Fusszeile `[data-gj=legal]` und der Link "Datenschutzhinweisen" in der Hinweiszeile `[data-gj=ds-hinweis]` zeigen deshalb auf jeder Stelle fest auf https://bewerber-werk.de/datenschutz-bewerbung (Konstante `DS_URL`, einzige Stelle im Code).
- Das CMS-Feld `datenschutz-link` (`data-k="ds"`) wird fuer die Links nicht mehr verwendet. Es bleibt in Webflow bestehen (Pflichtfeld) und in `window.__gjConfig.ds` lesbar. Beide Links erscheinen jetzt immer, vorher nur bei gueltiger Adresse im CMS-Feld.
- Neuer Wortlaut der Hinweiszeile `[data-gj=ds-hinweis]` (weiter in der Fusszeile direkt ueber dem Copyright, also auf jedem Schritt und ausserhalb des Formular-Kastens): "Deine Bewerbung laeuft ueber GlanzJobs.de. Mehr dazu in den Datenschutzhinweisen." (im Code mit echten Umlauten). "GlanzJobs.de" ist ein Link auf https://www.glanzjobs.de/ (Konstante `GJ_URL`), "Datenschutzhinweisen" auf `DS_URL`; beide neuer Tab, gleiche Link-Optik wie Impressum/Datenschutz, keine Verlassen-Warnung. Wunsch Timur 10.12.2026: Der Hinweis auf GlanzJobs stand zuerst als eigene Zeile `[data-gj=gj-hinweis]` unter der SSL-Zeile im letzten Schritt; er wurde aus dem Kasten genommen und mit dem Datenschutz-Satz zu einem kuerzeren Satz zusammengelegt. Die Zeile `[data-gj=gj-hinweis]` gibt es nicht mehr, unter der SSL-Zeile steht nichts.
- funnel.css (aendert sich in dieser Version mit): Die Hinweiszeile bricht ausgewogen um (`text-wrap:balance`, auf dem Handy zwei gleich lange Zeilen, am Computer eine). Der Abstand ueber der Zeile "Recruiting Umsetzung durch BewerberWerk" `[data-gj=inno]` waechst von 26 auf 56 px.
- Unveraendert: Impressum-Link aus dem CMS-Feld `impressum-link` der Stelle, Copyright mit Firmenname, SSL-Zeile, Talentpool-Haken und Fenster "Details", Formularfelder, `lead_json`, Ereignisse fuer den Tag Manager.
- Reihenfolge beim Ausrollen: Erst muss die Seite https://bewerber-werk.de/datenschutz-bewerbung online sein, sonst fuehrt der Link ins Leere. In Webflow sind diesmal beide Hashes zu tauschen (funnel.js und funnel.css).
- Live seit 15.12.2026 (Commit 2fcbd7469fb69d7b2b445f913c43269674c24113 fuer funnel.js und funnel.css, in Vorlage und Absage-Seite; Freigabe Timur). Vorher auf der Testadresse geprueft und Seite fuer Seite mit live verglichen; nach dem Live-Gang alle veroeffentlichten Stellen mit dem neuen Hash, live durchgeklickt auf 320, 390, 768 und 1440 px, die abgefangene Sendung an Webflow ist feldgleich zur Version 16.2 (gleiche Felder, gleiches lead_json), Absage-Weg ok.
- Geprueft am 10.12.2026 an drei veroeffentlichten Stellen (eine ohne Besonderheit bei 390 und 1440 px durchgeklickt, eine mit Top-Kriterien bei 320 px durchgeklickt, ein grosser Funnel bei 768 px nur Start; Live-Seite mit `gj_test=1`, nur funnel.js und funnel.css im Pruef-Browser gegen diese Fassung getauscht, Messung gesperrt, nichts abgesendet): Hinweiszeile im neuen Wortlaut, sichtbar, ueber dem Copyright, ausserhalb des Kastens, auf dem ersten und dem letzten Schritt; beide Links mit richtigem Ziel und neuem Tab; zwei Zeilen bei 320 und 390 px, eine Zeile bei 768 und 1440 px; unter der SSL-Zeile nichts mehr; Abstand zur BewerberWerk-Zeile 56 px gemessen; kein Querscrollen; Datenschutz-Link der Fusszeile auf DS_URL, Impressum wie im CMS-Feld; Talentpool-Haken nicht Pflicht und nicht gesetzt, Felder `talentpool` = "nein" und `talentpool_text` = "v1-2026-11", kein Feld `pixel_id`, keine Skriptfehler.

## Version 16.2 (2026-11-26): Test-Kennzeichen sperrt Meta
- Traegt die Adresse `gj_test=1`, setzt funnel.js die Pixel-Nummer der Stelle auf leer. Alle Trigger im Tag Manager verlangen eine gueltige `pixel_id`, deshalb feuert weder der Meta-Pixel im Browser noch der Stape-Data-Tag (Conversions API). Das versteckte Formularfeld `pixel_id` entsteht nicht, damit schickt auch das Partnerportal fuer eine solche Bewerbung keine Status-Rueckmeldung an Meta.
- Wofuer: Der Knopf "Funnel" im Partnerportal oeffnet jede Stelle mit `gj_test=1` (Hub PROJ-4 AC-104 bis AC-106). Auch `e2e_funnel.sh` haengt das Kennzeichen an; dessen Testlaeufe erreichen Meta seitdem nicht mehr.
- Nur `gj_test=1` sperrt Meta, nicht `utm_source=e2etest` und nicht die Testadresse: Die Meta-Abnahme einer Stelle ("Events testen") braucht echte Ereignisse und laeuft ohne Kennzeichen.
- Alles andere (Fragen, Absenden, lead_json, Make, LeadTable, Partnerportal, Erfassung) unveraendert.

## Version 16.1 (2026-11-24): Fenster bei "Details"
- Der Link "Details" am Talentpool-Haken (`[data-gj=tp-details]`) oeffnet zuerst ein Fenster `[data-gj=tp-modal]` (im body, Rahmen `[data-gj=tp-box]`) mit dem Abschnitt "Worum es geht" der Details-Seite, Wortlaut 1:1. Erst der Link "Weitere Informationen" (`[data-gj=tp-mehr]`, neuer Tab) fuehrt auf https://bewerber-werk.de/datenschutz-talentpool (Wunsch Timur 24.11.2026).
- Schliessen: Kreuz `[data-gj=tp-zu]`, Klick daneben, Esc. Solange das Fenster offen ist, bekommt das Formular keine Tasten (Eingabetaste schaltet nicht weiter, Esc schliesst). Eingabetaste auf "Details" oeffnet nur das Fenster (keine Pruefung des Kontaktschritts).
- "Details" schaltet die Verlassen-Warnung nicht mehr ab (man bleibt ja im Funnel); "Weitere Informationen" schon (wie die Fusszeilen-Links).
- Lokal geprueft auf drei Stellen (ohne Verzweigung, mit Verzweigung, grosser Funnel) bei 390 px: Fenster auf, Haken unveraendert, Esc/Kreuz/daneben schliessen, Fokus zurueck auf "Details", "Weitere Informationen" oeffnet die Details-Seite im neuen Tab, keine Formular-Anfrage; Pruefungen A bis D aus Version 16 unveraendert gruen.

## Version 16 (2026-11-23): Talentpool-Einwilligung

- Der Pflicht-Haken "Datenschutzbestimmungen gelesen und akzeptiert" entfaellt. Das Kaestchen `#f-datenschutz` bleibt im Formular (damit aeltere Pruefskripte nicht brechen), ist aber verborgen, nicht Pflicht und nie angehakt; Webflow schickt `datenschutz` deshalb immer als false.
- Die Hinweiszeile `[data-gj=ds-hinweis]` "Informationen zur Verarbeitung deiner Daten findest du in den Datenschutzhinweisen." mit Link auf die Datenschutzerklaerung der Stelle (ohne gueltige Adresse nur Text) steht in der Fusszeile direkt ueber dem Copyright, also auf jedem Schritt (Wunsch Timur 23.11. nach Ansicht der Testadresse).
- Direkt unter dem Feld E-Mail steht der freiwillige Talentpool-Haken `#f-talentpool` in `[data-gj=f-talentpool]` (nie vorab gesetzt, nie Pflicht, auf jeder Stelle, kein Schalter). Text: "Ich willige ein, dass meine Bewerbungsdaten fuer maximal 24 Monate im Talentpool gespeichert und an geeignete Betriebe weitergegeben werden duerfen." plus Link "Details" auf https://bewerber-werk.de/datenschutz-talentpool (neuer Tab).
- Formularfelder fuer das Partnerportal: `talentpool` ("ja"/"nein", gesetzt beim Laden, bei jeder Aenderung und beim Absenden in prepareSubmit, also auch bei Enter) und `talentpool_text` (Kennung der Textfassung, jetzt `v1-2026-11`; neue Textfassung = neue Kennung). Das sichtbare Kaestchen heisst `talentpool_haken` (Webflow schickt es als true/false; nicht auswerten).
- `lead_json` (LeadTable) enthaelt weder `talentpool` noch `datenschutz`. Make reicht nur `lead_json` weiter, LeadTable sieht die Antwort also nicht.
- Die Links "Details" und "Datenschutzhinweisen" loesen die Verlassen-Warnung nicht aus (wie die Fusszeilen-Links).
- funnel.css: Hinweiszeile in der Schrift der Fusszeile (13 px, Farbe --gj-muted, Link fett wie Impressum/Datenschutz). Die Haken-Beschriftung nutzt die bestehende Einwilligungs-Regel .fn-check (14 px).
- Lokal geprueft (Kopie dreier Live-Stellen: ohne Verzweigung, mit Verzweigung, grosser Funnel; Absenden an Webflow im Test abgebrochen): Felder und lead_json wie oben, Absenden ohne Haken ohne Meldung (Logikmodus), Enter setzt `talentpool`, Klick auf "Details" schaltet den Haken nicht um.

## Version 15.1 (2026-11-07): KA-Nummer im Formular

- funnel.js liest die KA-Nummer der Kampagne wie erfassung.js (`#gj-config [data-k="ka"]`, sonst die Feld-Bindung `#gj-ka` im Footer der Vorlage), hoechstens 20 Zeichen, und schreibt sie als verstecktes Formularfeld `ka`. Ohne KA-Nummer entsteht kein Feld.
- Zweck: Das Partnerportal (Agency Hub, PROJ-33) bekommt jede Bewerbung zusaetzlich ueber einen eigenen Webflow-Webhook und ordnet sie ueber `ka` der Kampagne zu.
- `ka` steht in `LEAD_SKIP`: lead_json und damit das Paket an LeadTable bleiben unveraendert (keine neue Spalte in LeadTable).
- Sonst alles wie Version 15.
- Lokal geprueft in einem nachgebauten Browser (jsdom, ohne Tag Manager, ohne erfassung.js, ohne Pixel und Webhook): Feld `ka` aus `data-k="ka"` und aus `#gj-ka`, kein Feld ohne KA-Nummer, `ka` nicht in lead_json. Gegenprobe: Version 15 schreibt kein Feld, ohne `LEAD_SKIP`-Eintrag stuende `ka` in lead_json.

## Version 15 (2026-11-07): Qualitaetsfilter ("Lead" nur fuer Top-Bewerber)

- Neues CMS-Feld `top-kriterien` der Stelle, in der Vorlage als `#gj-config [data-k="top"]`. Muster je Kriterium `frage-id: Antwort | Antwort`, Kriterien durch Zeilenumbruch oder Semikolon getrennt. Antworten im Wortlaut wie im Funnel; Gross- und Kleinschreibung, Satzzeichen und Platzhalter ([Beruf] usw.) spielen keine Rolle.
- Ist das Feld gefuellt, meldet funnel.js `gj_lead` (Meta "Lead") nur noch, wenn ALLE gueltigen Kriterien erfuellt sind. `gj_submit_application` (Meta "SubmitApplication") kommt immer. Mehrfachauswahl: eine der genannten Antworten reicht. Eine Frage, die bei Verzweigung nicht besucht wurde, gilt als nicht erfuellt.
- Sicherungen: Feld leer, Kriterium ungueltig (Frage oder keine der Antworten auf der Seite) oder ein Fehler in der Pruefung: Lead wie bisher. Ungueltige Kriterien stehen als Warnung in der Konsole.
- `meta_cd.top_bewerber` = "ja"/"nein" auf Lead und SubmitApplication (nur wenn Kriterien greifen). `window.__gjTop` (Ergebnis beim Absenden) und `window.__gjTopCheck()` (Pruefung fuer den aktuellen Stand) fuer Tests.
- Unveraendert: Formular, lead_json, Absage, Tag Manager, Server-Tag, Make, LeadTable.
- Lokal geprueft (ohne Tag Manager, ohne Absenden): Top-Bewerber, Standard-Bewerber, leeres Feld, ungueltige Kriterien, Verzweigung mit Mehrfachauswahl.

## Version 14.4 (2026-10-20): Zaehler mit Gesamtzahl bei Verzweigung

- Wunsch Timur (aktiv-plus Arnsberg): statt "Frage 1" steht "Frage 1 von 13". n = bisher beantwortete Fragen plus laengster moeglicher Rest bis zum Kontaktschritt. Da Spruenge nur nach vorne gehen, waechst n nie; ueberspringt eine Antwort Fragen, wird n kleiner (Beispiel kurzer Weg aktiv-plus: 1 von 13, 2 von 13, 3 von 7 ... 6 von 7). Balken = k von n plus zwei Kontaktschritte.
- Springen alle Einfach-Antworten einer Frage (z. B. Teamleitung, Maschine), zaehlt der direkt folgende Schritt nicht als moeglicher Weg; sonst waere n zu hoch.
- Stellen ohne Sprungziel unveraendert ("Frage k von N" wie bisher). Formular-HTML nach dem Start bei aktiv-plus, ALBO und Celten Dassel mit 14.3 verglichen: identisch. Getestet an lokalen Kopien: fuenf Wege aktiv-plus, zwei Wege ALBO.

## Version 14.5 (2026-10-20): mehrere Absage-Antworten je Frage

- Endet ein Antworttext in der Fragenbank (antwort-1 bis antwort-5) auf `[>absage]`, wird daraus ein weiterer Absage-Knopf, z. B. `Weniger als 10 [>absage]`. Er sieht aus wie der KO-Knopf aus dem Feld ko-antwort, steht in CMS-Reihenfolge davor, fuehrt zur Absage-Seite und loest dasselbe quiz_ko-Ereignis aus. Das Kuerzel wird nie angezeigt oder gesendet und schaltet die Verzweigung nicht ein.
- Anlass: Octeo KA-206 (Fuehrungserfahrung: "Weniger als 10" und "Bisher keine", Deutsch: "Mittel" und "Schlecht").

## Version 14.3 (2026-10-19): Schriftfarbe

- Weiss bleibt Standard; nur bei sehr hellen Kundenfarben (Kontrast von Weiss unter 2,5, z. B. Gelb) fast schwarze Schrift auf Knoepfen und abgedunkelte Farbe fuer Text auf Weiss (--gj-on, --gj-text, --gj-check-on).

## Version 14.2 (2026-10-18): Erfolgsseite wie bei Candidate Flow

- Wunsch Timur: Ueberschrift "Das hat geklappt! So geht's weiter" (ohne Gedankenstrich) und die drei naechsten Schritte woertlich wie auf cf-jobs.com: 1 "Du bekommst von uns eine Bestaetigung per E-Mail mit allen wichtigen Infos.", 2 "Wir melden uns direkt bei Dir fuer ein lockeres 10-minuetiges Kennenlerngespraech per Telefon.", 3 "Wenn wir beide ein gutes Gefuehl haben und zueinander passen, dann laden wir Dich gerne zu einem persoenlichen Gespraech ein." Die Texte stehen fest in der Webflow-Vorlage (Absaetze data-gj=step-item), kein Code.
- Der Satz aus dem CMS-Feld erfolgstext ("<Ansprechpartner> meldet sich innerhalb von 48 Stunden ...") bleibt wie bisher zwischen Ueberschrift und Schritten. Eine Unterschrift unter den Schritten nach cf-jobs-Muster (Commit b040281) hat Timur abgelehnt; sie ist wieder entfernt, die Vorlage bleibt auf Commit e6ed26e gepinnt.

## Version 14 und 14.1 (2026-10-18): Scrollen, Logo-Neustart, Feldpruefung

- Scrollen: Das Formular trug `data-scroll-top="true"`. Formly (multi-step.js) scrollte damit bei jedem Schritt 1 Sekunde lang per jQuery-Animation zum Formularanfang und setzte die Position in jedem Bild neu. Wer waehrenddessen nach unten wischte, wurde zurueckgezogen (Ruckeln, kein Scrollen moeglich). funnel.js entfernt das Attribut jetzt vor dem Start von Formly und scrollt selbst: nur wenn der Fragenkopf oberhalb des Bildschirms liegt, nativ und vom Bewerber jederzeit unterbrechbar (bei reduzierter Bewegung sofort). Sicherheitsnetz: laufende jQuery-Scrollanimationen stoppen bei Wischen, Mausrad oder Taste. Messung im Test (390 x 520): alte Version zieht die Seite 250 ms nach eigenem Runterscrollen auf 0 zurueck, neue Version bleibt unten.
- Logo (14.1): Klick auf das Kundenlogo oder den Firmennamen im Kopf startet den Funnel neu bei Frage 1 (Seite neu laden, Werbeparameter bleiben in der Adresse, keine Verlassen-Warnung). Der in 14.0 gebaute Rueckweg von der Absage-Seite zur Absage-Frage ist auf Wunsch von Timur wieder entfernt; Zurueck verhaelt sich wie in Version 13 (manche Browser zeigen dabei den alten Stand aus ihrem Zwischenspeicher).
- Feldpruefung vor dem Absenden: Telefon (deutsche Nummern: Handy nur 015/016/017, Festnetz ab 02 bis 09, 7 bis 12 Ziffern nach der 0; keine Service-Nummern 0900/0180/0137/0138/0118/0700/0800; auslaendische Nummern mit + und 9 bis 15 Ziffern) und E-Mail (Format mit Domain-Endung, bekannte Tippfehler wie gmail.con oder web.dee mit Vorschlag "Meintest du ...? Ja, korrigieren"; wer den Vorschlag ignoriert und erneut absendet, kommt durch). Meldungen rot unter dem Feld, kurz und ohne Beispiel (14.1: "Bitte gib eine korrekte Telefonnummer an." / "Bitte gib eine korrekte E-Mail-Adresse an."), verschwinden beim Tippen. Hinweis: Solange ein Pflichtfeld leer ist, graut Formly den Absenden-Knopf aus (Klasse disabled, nicht klickbar); die Pruefung greift deshalb, sobald alle Felder gefuellt sind.
- toE164: Eine Nummer mit + behaelt jetzt ihre Laendervorwahl (vorher wurde aus +48 600 123 456 faelschlich +4948600123456).

## Version 13 (2026-10-17): Antwort-Ereignisse und Zusatzfelder fuer Meta

- Jede geklickte Antwort loest zusaetzlich die dataLayer-Meldung `gj_answer` aus, mit `meta_event` = "Antwort: <frage-id> = <antwort>" (nur ASCII, hoechstens 50 Zeichen, wie Perspective "Answer Clicked: ...") und `meta_cd` mit frage, antwort, schritt und content_name. Der Tag Manager sendet sie als eigenes Meta-Ereignis (Browser und Server), damit in Meta eigene Conversions je Antwort moeglich sind.
- `gj_lead`, `gj_submit_application` und `quiz_ko` tragen `meta_cd` mit allen Antworten (Schluessel = Frage-ID) plus content_name, content_category "Bewerbung", time_on_funnel und erreichter Interesse-Stufe; der Server-Tag haengt das Objekt als custom_data an.
- 13.1 (gleicher Tag): `meta_event`, `meta_cd`, `quiz_step` und `answer` werden in JEDER dataLayer-Meldung ausdruecklich auf null gesetzt, wenn die Meldung sie nicht selbst traegt. Grund: Der Tag Manager merkt sich Werte im Datenmodell bis zur naechsten Meldung, die sie ueberschreibt; im ersten Test hiessen InitiateCheckout, Contact, Lead und SubmitApplication deshalb "Antwort: abwann = Ab sofort". Gepinnt ist Commit dda7891.
- 13.2 (gleicher Tag): `meta_cd_json` = die Zusatzfelder zusaetzlich als JSON-Text. Grund: Der Stape-Meta-Server-Tag faellt KOMPLETT aus (kein einziges Event mehr bei Meta), sobald man ihm das Objekt ueber "Custom Data Properties Object" (customDataObject) uebergibt. Der Server-Tag nutzt deshalb nur die Tabelle customDataList: Feld `antworten` = meta_cd_json, dazu Einzelfelder `meta_cd.<frage-id>` ueber Event-Data-Variablen (Standard-Frage-IDs; neue Frage-IDs brauchen eine neue Zeile im Server-Tag, der Volltext steht aber immer in `antworten`).
- 13.3 (gleicher Tag): `user_data` mit den Feldnamen, die der Server-Tag automatisch erkennt (`email`, `phone`, `first_name`, `last_name`, `postal_code`, `address[].city`, `country`, `external_id`, `fbc`, `fbp`). Die Kurzformen em/ph/fn/ln/zp/ct hatte er ignoriert, dem Server-Lead fehlten deshalb E-Mail, Telefon, Name und PLZ. Gepinnt ist Commit 2b29498.
- Testen: Der Meta-Pixel (fbevents.js) sendet in automatisierten Browsern (navigator.webdriver) keine Browser-Events, und per curl nachgespielte Data-Tag-Aufrufe erzeugen keine Meta-Events. Meta-Pruefungen daher immer mit einem echten Browser-Durchlauf und dem Test-Code aus Events Manager > Events testen (testId im Server-Tag, danach leeren). Stape uebernimmt neue Server-Versionen erst nach 10 bis 20 Minuten.
- `window.__gjLast` haelt die zuletzt gemeldete dataLayer-Meldung, damit der Browser-Pixel-Tag die Zusatzfelder uebernehmen kann.
- Tag Manager: Web-Variablen DLV - meta_event und JS - Meta Event Name final, Trigger CE - Meta Events um gj_answer erweitert, Tags HTML - Meta Pixel - Event und Data Tag nutzen den neuen Namen; Server: Variable ED - meta_cd, CAPI-Tag mit customDataObject.

## Verzweigung (seit Version 12)

Eine Antwort kann zu einer spaeteren Frage springen. Dafuer im CMS (Fragenbank) den Antworttext mit dem Sprungziel abschliessen:
`Vormittags, 10:00 bis 14:00 Uhr [>umfang_tag]`. Ziel ist die Frage-ID einer Frage, die in der Kampagne SPAETER kommt
(nur Vorwaerts-Spruenge). `[>kontakt]` springt direkt zum Schritt "Woher kommst Du?". Antworten ohne Kuerzel gehen zur naechsten Frage.
Das Kuerzel wird vor der Anzeige entfernt und nie gesendet. Ungueltige Ziele werden ignoriert (Warnung in der Browser-Konsole).

Regeln fuer den Bau:
- Reihenfolge der Fragen in der Kampagne so waehlen, dass jeder Sprung nach vorne geht.
- Jede Frage-ID innerhalb einer Kampagne nur einmal verwenden.
- Mehrfachauswahl-Fragen tragen kein Sprungziel, nach ihnen kommt immer die naechste Frage.
- KO-Antworten fuehren wie bisher zur Absage-Seite.

Technik: Nur wenn mindestens eine Antwort ein Kuerzel traegt, schaltet funnel.js Formly in den Logikmodus (`data-logic-extra`),
legt um jeden Schritt eine Karte `data-answer=<Schluessel>` mit `data-go-to=<naechster Schluessel>`, setzt an springende Antworten
`data-go-to` und `data-skip-to` (Schrittnummer, 1-basiert) und entfernt `data-form="next-btn"` von den Radio-Knoepfen (Weiterschalten
ueber `data-radio-skip`). Weil Formly im Logikmodus die Browser-Pflichtpruefung abschaltet, prueft funnel.js selbst: Mehrfachauswahl
mindestens ein Haken, Pflichtfelder der Kontaktschritte, Datenschutz-Haken. Zaehler zeigt seit 14.4 "Frage k von n" (n = laengster moeglicher Rest, wird nur kleiner).
Beim Absenden werden Antworten aus nicht besuchten Schritten geleert. Kampagnen ohne Kuerzel laufen exakt wie in Version 11
(Vergleichstest Mr. Service und GlanzJobs-Test: gleicher Pfad, gleiches lead_json).
