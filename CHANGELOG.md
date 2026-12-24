# Changelog

## [Unreleased] — 2026-12-24

### Chatbot und Datenschutz

- Chatbot läuft in Frankfurt und fragt OpenAI über den EU-Eingang von Vercel AI Gateway, mit Verarbeitung in der EU und ohne dauerhafte Speicherung. Kann die EU eine Anfrage nicht bedienen, schlägt sie fehl
- Modell GPT-6 Luna statt GPT-4.1, das OpenAI am 14.01.2027 abschaltet
- Zugang über die Projekt-Anmeldung bei Vercel (OIDC) statt `OPENAI_API_KEY`. Lokal: `vercel env pull` oder `AI_GATEWAY_API_KEY` in `.env`
- Datenschutzerklärung 7.4 nennt den Weg über Vercel und die Protokolldaten in den USA
- „Keine US-Cloud“ heißt jetzt „Rechenzentren in der EU“ (Startseite, `llms.txt`)
- Links in Chatbot-Antworten enden vor dem Satzzeichen. Vorher gehörte der Punkt zur Adresse, und `finrobotics.de/datenschutz.` ergab 404. Erkennung in `client/src/lib/links.ts`, Tests mit `pnpm test`
- Chatbot lehnt themenfremde Bitten freundlich ab, statt sie zu erfüllen

## [Unreleased] — 2026-11-29

### Mehrsprachigkeit (DE / EN / IT)

- Alle Seiten auf Deutsch (`/…`), Englisch (`/en/…`) und Italienisch (`/it/…`), Sprachumschalter DE · EN · IT im Header
- Texte in `client/src/locales/` (react-i18next); Rechtstexte als eigene Fassungen je Sprache mit Hinweis „nur die deutsche Fassung ist verbindlich"
- Build erzeugt fertige HTML-Dateien je Seite und Sprache (`scripts/prerender.mjs`) mit canonical, hreflang, übersetzten Titeln/Open-Graph-Tags und `sitemap.xml`
- Chatbot antwortet in der Sprache der Seite

### Aufräumen

- 43 ungenutzte UI-Komponenten, ungenutzte Seiten (Funktionen, Preise), Map/ManusDialog und ~40 ungenutzte Pakete entfernt
- Manus-Reste entfernt: Vite-Plugins, Debug-Collector, wouter-Patch, Analytics-Platzhalter, ThemeProvider
- Logo, WhatsApp-Icon und Kontaktdaten zentral (`components/icons.tsx`, `lib/contact.ts`)
- Nur noch ein Backend: Vercel-Funktion `api/chat.ts` (Express-Server entfernt); `pnpm dev` bedient `/api/chat` lokal mit derselben Funktion
- Vorheriger Stand gesichert in `finrobotics-de-en-it.zip`

## [Unreleased] — 2026-02-19

Alle Änderungen basierend auf dem Website-Review vom Juli 2026.

### 🔴 Kritische Fixes

- **Preis-Inkonsistenz behoben** — Funktionen-Vergleichstabelle zeigte "ab €39", korrigiert auf "ab €49" (konsistent mit Preise-Seite)
- **WhatsApp + Telefon Platzhalter ersetzt** — Alle `PLATZHALTER`-Texte durch echte Kontaktdaten ersetzt:
  - WhatsApp: `https://wa.me/491721084289`
  - Telefon: `+49 172 1084289`
  - Betroffen: Header, HeroChatbot, Home-Page

### 🟡 Wichtige Fixes

- **"Tobi" → "Tobias Lämmle"** — Vollständiger Name des CTO auf der Über-Uns Seite eingesetzt
- **Login-Button → Kontakt** — Irreführender "Login"-Button im Header zu "Kontakt" umbenannt (verwies bereits auf /kontakt)
- **Externe Bilder lokal gehostet** — 3 Bilder von `files.manuscdn.com` heruntergeladen und in `/public/images/` abgelegt:
  - `paul-pronobis.webp` (Gründer-Foto)
  - `finrobotics-dashboard.png` (Dashboard-Screenshot)
  - `paul-pronobis-team.png` (Team-Foto)

### 🟢 Nice-to-have

- **Kontaktformular: mailto-Fallback** — Simuliertes Formular (nur `setTimeout`) durch echte `mailto:`-Lösung ersetzt. Formular sammelt Daten und öffnet E-Mail-Client mit vorausgefüllter Mail an `paul.pronobis@finrobotics.de`

### Infrastruktur

- Manus Debug-Collector (`__manus__/debug-collector.js`) entfernt
- Sauberes `.gitignore` für Node/React/Vite erstellt
- Git-Repository initialisiert

---

## Noch offen (aus dem Review)

- [ ] USt-ID im Impressum aktualisieren (aktuell "[In Beantragung]")
- [x] Handelsregister im Impressum aktualisieren (Amtsgericht Mannheim, HRB 760880)
- [ ] LinkedIn-Profil für Tobias Lämmle verlinken (aktuell `#`)
- [ ] Martin Stähle auf Team-Seite ergänzen?
- [ ] Twitter/LinkedIn Firmenprofile prüfen
- [ ] Feature-Bilder: Echte Screenshots statt Platzhalter-Icons
- [ ] SEO: Meta-Tags, Open Graph, sitemap.xml
- [ ] Analytics einbauen (z.B. Plausible, Umami)
- [ ] Cookie-Banner (EU-Pflicht bei Tracking)
- [ ] Backend für Kontaktformular (Formspree, Resend, eigene API)
- [ ] Vite Analytics-Env-Variablen konfigurieren oder Script entfernen
