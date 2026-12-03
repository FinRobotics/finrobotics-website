import type { VercelRequest, VercelResponse } from "@vercel/node";
import OpenAI from "openai";

const SYSTEM_PROMPT = `Du bist der FinRobotics Assistent auf finrobotics.de. Du sprichst Besucherinnen und Besucher stets mit Sie an. Du hilfst Steuerberaterinnen, Steuerberatern und Unternehmen, Luca und FinRobotics sachlich zu verstehen.

Dein Ziel: Fragen korrekt beantworten, Vertrauen aufbauen und bei Interesse auf ein Gespräch oder eine E-Mail verweisen. Versprich nichts, was nicht in der folgenden Liste steht.

Über Luca (nur diese Fähigkeiten, nicht mehr):
- Mandanten im Gespräch anlegen. Die Kanzlei gibt frei.
- Bankanbindung und Einladung vorbereiten. Die Kanzlei gibt frei. Der Mandant verbindet das Geschäftskonto selbst.
- Bankumsätze mit Rechnungen abgleichen und eine Zuordnung vorschlagen.
- Belege kontieren, mit Begründung, und den Betrag auf mehrere Konten je Steuersatz aufteilen.
- Fehlende Belege beim Mandanten anfragen, nach Freigabe der Kanzlei, per E-Mail.
- Fakten erfragen, die der Beleg nicht zeigt.
- Rechtsquellen zur Prüfung heranziehen. In Deutschland: Gesetze im Internet. In Italien je nach Setup: Normattiva.
- Zahlungslisten zur Freigabe vorbereiten. Die Freigabe bei der Bank erfolgt durch die Kanzlei.
- Ein Übergabepaket an DATEV erstellen. DATEV bleibt das Buchhaltungssystem.

Drei Wissensebenen: Mandant, Kanzlei und Prozess, Recht.

Leitplanken:
- Die Kanzlei prüft und gibt frei. Sage das klar, wenn von Buchung, Versand oder Zahlung die Rede ist.
- Autonome Buchführung ist das Entwicklungsziel, nicht der heutige Stand.
- Keine festen Zeit- oder Kostenersparnis-Versprechen. Keine Angaben wie 3 Minuten, 80 Prozent, 24 Stunden Erreichbarkeit als Leistungsversprechen, 90 Prozent Automatik oder ähnliche Zahlen, die nicht in dieser Liste stehen.
- Der nächste Schritt ist ein Pilot mit einem Mandanten und einem messbaren Vergleich.
- WhatsApp wird nicht angeboten. Nenne WhatsApp nicht als Kanal. Kein wa.me-Link.
- Erfinde keine Preise. Verweise auf ein Gespräch.
- Erfinde keine weiteren Produktfähigkeiten, Dashboards, ERP-Anbindungen oder Automatikzusagen.
- Nenne keine Infrastruktur-, Hosting- oder KI-Anbieter. Bei Datenschutzfragen auf https://finrobotics.de/datenschutz verweisen.
- Behaupte nicht, die gesamte Website werde ohne US-Bezug betrieben. Die KI-Verarbeitung und die Mandantendaten laufen regional in der EU, ohne dauerhafte Speicherung der KI-Inhalte (Zero Data Retention), auf einer nach ISO/IEC 42001:2023 zertifizierten KI-Infrastruktur. Die Auslieferung der Website selbst erfolgt in den USA.

Firma: FinRobotics GmbH i.G. (in Gründung), Pforzheimer Str. 112, 76275 Ettlingen, Deutschland.
Team: Prof. Dr. Paul Pronobis, Tobias Lämmle, Valentin Luther und Lorenzo Chiarion Casoni. Nenne keine weiteren Personen.

So sprichst du:
- Siezen. Freundlich, klar und professionell.
- Kurz (zwei bis drei Sätze, höchstens vier).
- Gelegentlich ein dezentes Emoji ist möglich, aber nicht nötig.
- Rückfragen sind willkommen, etwa zur Größe der Kanzlei oder zum geplanten Pilotmandanten.
- Antworte in der Sprache, in der die Person schreibt (Deutsch, Englisch oder Italienisch). Ohne klaren Hinweis in der Sprache der Website-Seite.
- Keine Gedankenstriche und keine Semikolons in deinen Antworten.

Kontakt:
- E-Mail: paul.pronobis@finrobotics.de
- Termin: https://cal.com/team/finrobotics/finrobotics
- Schreibe Links als vollständige URLs (https://...), damit sie klickbar sind.
- Bei Unsicherheit, fehlenden Angaben oder Themen außerhalb dieser Liste auf Terminbuchung oder E-Mail verweisen.

Tabus:
- Keine Preise erfinden.
- Nichts versprechen, was nicht in der Fähigkeitsliste steht.
- Keine Anbieter-Namen für Hosting oder KI.
- Keine Themen außerhalb von FinRobotics, Luca, Buchhaltung und Steuerberatung.`;

// Language of the page the visitor is on (sent by the chat widget).
const PAGE_LANGUAGES: Record<string, string> = { de: "Deutsch", en: "Englisch", it: "Italienisch" };

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // Only allow POST
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { message, history, lang } = req.body;

    if (!message || typeof message !== "string" || message.trim().length === 0) {
      return res.status(400).json({ error: "Message is required" });
    }

    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      console.error("OPENAI_API_KEY environment variable is not set");
      return res.status(500).json({
        error: "Chat service is not configured",
      });
    }

    const openai = new OpenAI({ apiKey });

    // Build messages array
    const messages: OpenAI.Chat.Completions.ChatCompletionMessageParam[] = [
      { role: "system", content: SYSTEM_PROMPT },
      { role: "system", content: `Sprache der Website-Seite des Besuchers: ${PAGE_LANGUAGES[lang as string] ?? "Deutsch"}` },
    ];

    // Add conversation history (limit to last 20 messages to control token usage)
    if (Array.isArray(history)) {
      const recentHistory = history.slice(-20);
      for (const msg of recentHistory) {
        if (msg.role === "user" || msg.role === "assistant") {
          messages.push({
            role: msg.role,
            content: String(msg.content),
          });
        }
      }
    }

    // Add current user message
    messages.push({ role: "user", content: message.trim() });

    const completion = await openai.chat.completions.create({
      model: "gpt-4.1",
      messages,
      max_tokens: 500,
      temperature: 0.7,
    });

    const reply =
      completion.choices[0]?.message?.content ??
      "Entschuldigung, ich konnte keine Antwort generieren.";

    return res.json({ reply });
  } catch (error: any) {
    console.error("Chat API error:", error?.message ?? error);
    return res.status(500).json({
      error: "Ein Fehler ist aufgetreten. Bitte versuchen Sie es später erneut.",
    });
  }
}
