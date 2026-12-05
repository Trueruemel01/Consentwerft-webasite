# ConsentWerft – Website

Statische Website der ConsentWerft (Flensburg / Harrislee): Beratung und Umsetzung rund um elektronische Rechnungen, Prozessprüfung und Digitalisierung im Mittelstand.

## Was hier drin ist

Reine HTML/CSS/JavaScript-Seite ohne Framework, ohne Build-Schritt und ohne Backend. Alles lässt sich direkt im Browser öffnen oder als statisches Hosting ausliefern.

```
index.html                        Startseite (Fakten, Leistungen, Ablauf, Moai, Über uns, Newsletter, Kontakt)
wissen.html                        Wissensbereich (Übersicht der Beiträge)
wissen-werft-briefing.html         Wissensbeitrag: Werft-Briefing
blog.html                          Blog-Übersicht
blog-e-rechnung-2027.html          Blogbeitrag: E-Rechnung 2027
blog-prozess-hinter-der-rechnung.html  Blogbeitrag: Der Prozess hinter der Rechnung
blog-xrechnung-zugferd.html         Blogbeitrag: XRechnung und ZUGFeRD
impressum.html                     Impressum (Entwurf)
datenschutz.html                   Datenschutzerklärung (Entwurf)
agb.html                           AGB (Entwurf)
styles.css                         Haupt-Stylesheet (Layout, Komponenten, Design-Tokens)
pages.css                          Zusätzliche Styles für Unterseiten und Artikel
motion.js                          Bewegung/Scroll-Effekte
script.js                          Interaktion (Navigation, Newsletter-Formular)
moai.svg, favicon.svg              Grafiken
```

## Lokal ansehen

Am einfachsten den Ordner mit einem kleinen statischen Server ausliefern, damit relative Pfade und Links sauber funktionieren:

```bash
python3 -m http.server 3000
```

Danach `http://localhost:3000` öffnen. Ein Doppelklick auf `index.html` funktioniert ebenfalls, ist aber für einzelne Links weniger zuverlässig.

## Veröffentlichen

Das Repository ist für GitHub Pages vorbereitet: Einstellungen → Pages → Branch `main`, Ordner `/ (root)`. Es ist kein Build nötig; die HTML-Dateien werden direkt ausgeliefert.

## Stand und offene Punkte

Die Website ist inhaltlich und gestalterisch fertig, aber noch **nicht veröffentlicht**. Vor dem Livegang zu klären:

- **Domain:** Die Inhalte verweisen auf `consentwerft.de`, registriert und das Postfach laufen aber auf `consentwerft.com`. Eine Schreibweise muss überall angeglichen werden.
- **Rechtstexte:** `impressum.html`, `datenschutz.html` und `agb.html` sind Entwürfe mit Platzhaltern (Telefonnummer, USt-IdNr., Steuernummer, Hoster/Serverstandort, Newsletter-Anbieter, eingesetzte KI-Dienste, Gewährleistungsfrist). Diese Angaben müssen vor Veröffentlichung ergänzt und rechtlich geprüft werden.
- **Rechtsform:** Impressum nennt ein Einzelunternehmen, andere Unterlagen eine GbR – hier ist eine einheitliche Angabe nötig.
- **Umsatzsteuer:** Preise sind mit „inkl. MwSt.“ ausgezeichnet; falls die Kleinunternehmerregelung nach § 19 UStG gilt, muss das anders formuliert werden.
- **Schriften:** Aktuell werden externe Fonts geladen. Für mehr Datenschutz und Ladezeit können sie lokal gehostet werden.
- **Bilder:** Die früheren Konzeptdokumente (`Competition.html`, `Social Strategie.html`) verweisen auf nicht vorhandene Logos unter `assets/`; diese Dateien gehören nicht zur Live-Website.

## Marke in Kurzform

- **Name:** ConsentWerft, gesprochen „Konsent-Werft“
- **Positionierung:** Beratung und Umsetzung für elektronische Rechnungen im Mittelstand – ruhig, sachlich, auf Augenhöhe.
- **Tonalität:** Duz-Form, klare Sätze, keine Anglizismen-Flut, keine Übertreibungen.
- **Farben und Typografie:** siehe `styles.css` (Design-Tokens am Dateianfang).

## Kontakt

ConsentWerft, Hainstraße 2, 24955 Harrislee  
E-Mail: kontakt@consentwerft.de
