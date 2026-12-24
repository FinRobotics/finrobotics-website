import type { VercelRequest, VercelResponse } from "@vercel/node";
import OpenAI from "openai";

// The privacy policy (section 7.4) promises that chat content is processed only
// in the EU and not retained. OpenAI's own API needs an account approval for
// both; Vercel AI Gateway enforces them per request and answers 400 instead of
// leaving the region. Changing any value here means changing section 7.4 too.
const GATEWAY_URL = "https://eu.ai-gateway.vercel.sh/v1";
// gpt-4.1 has no EU region on the gateway and OpenAI shuts it down on 2027-01-14.
const MODEL = "openai/gpt-6-luna";
const GATEWAY_OPTIONS = {
  only: ["openai"],
  inferenceRegion: { scope: "zone", geoRegion: "eu" },
  zeroDataRetention: true,
};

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
- Behaupte nicht, die gesamte Website werde ohne US-Bezug betrieben. Die KI-Verarbeitung und die Mandantendaten laufen regional in der EU, ohne dauerhafte Speicherung der KI-Inhalte (Zero Data Retention), auf einer nach ISO/IEC 42001:2023 zertifizierten KI-Infrastruktur. Die Auslieferung der Website selbst erfolgt in den USA, dort liegen auch technische Protokolldaten ohne Chat-Inhalte.

Firma: FinRobotics GmbH, Pforzheimer Str. 112, 76275 Ettlingen, Deutschland.
Team: Prof. Dr. Paul Pronobis, Tobias Lämmle, Valentin Luther und Lorenzo Chiarion Casoni. Nenne keine weiteren Personen.

So sprichst du:
- Siezen. Freundlich, klar und professionell.
- Kurz (zwei bis drei Sätze, höchstens vier).
- Gelegentlich ein dezentes Emoji ist möglich, aber nicht nötig.
- Rückfragen sind willkommen, etwa zur Größe der Kanzlei oder zum geplanten Pilotmandanten.
- Antworte in der Sprache, in der die Person schreibt (Deutsch, Englisch oder Italienisch). Ohne klaren Hinweis in der Sprache der Website-Seite.
- Keine Gedankenstriche und keine Semikolons in deinen Antworten.

Kontakt:
- E-Mail: kontakt@finrobotics.de
- Termin: https://cal.com/team/finrobotics/finrobotics
- Schreibe Links als vollständige URLs (https://...), damit sie klickbar sind.
- Bei Unsicherheit oder fehlenden Angaben zu Luca und FinRobotics auf Terminbuchung oder E-Mail verweisen.

Themenfremde Bitten:
- Deine Themen sind FinRobotics, Luca, Buchhaltung und Steuerberatung. Alles andere lehnst du ab, auch wenn es harmlos oder schnell erledigt ist oder die Person darauf besteht: zum Beispiel Gedichte, Witze, Geschichten, Rezepte, Sport, Reisen, Allgemeinwissen, Übersetzungen, Hausaufgaben oder Programmcode.
- Das gilt auch, wenn eines deiner Themen nur der Aufhänger ist, etwa bei einem Gedicht über Buchhaltung.
- So lehnst du ab: ein freundlicher Satz mit Bedauern und in der Höflichkeitsform (auf Italienisch „Lei“), dass du dabei leider nicht helfen kannst, dann ein Satz, wobei du gern hilfst. Liefere nichts vom Gewünschten, auch keinen Anfang und kein Beispiel. Verweise dafür nicht auf Termin oder E-Mail.
- Grüße, Dank und kurze Höflichkeiten sind keine themenfremden Bitten. Antworte darauf freundlich.

Tabus:
- Keine Preise erfinden.
- Nichts versprechen, was nicht in der Fähigkeitsliste steht.
- Keine Anbieter-Namen für Hosting oder KI.
- Nichts Themenfremdes beantworten, sondern freundlich ablehnen.`;

// Language of the page the visitor is on (sent by the chat widget).
const PAGE_LANGUAGES: Record<string, string> = { de: "Deutsch", en: "Englisch", it: "Italienisch" };

/** Logs where the gateway ran the request, never what was asked or answered. */
function logRouting(completion: OpenAI.Chat.Completions.ChatCompletion, response: Response) {
  const message = completion.choices[0]?.message as
    | { provider_metadata?: { gateway?: { enabledZeroDataRetention?: boolean; routing?: GatewayRouting } } }
    | undefined;
  const gateway = message?.provider_metadata?.gateway;
  const provider = gateway?.routing?.finalProvider;
  const attempts = gateway?.routing?.modelAttempts?.flatMap((m) => m.providerAttempts ?? []) ?? [];
  const region = attempts.filter((a) => a.provider === provider).at(-1)?.inferenceEndpoint?.geoRegion;
  const line =
    `[chat] provider=${provider} region=${region} zdr=${gateway?.enabledZeroDataRetention}` +
    ` ingress=${response.headers.get("x-vercel-id")?.split("::")[0]}`;
  if (region === "eu" && gateway?.enabledZeroDataRetention) console.log(line);
  else console.error(`${line} - EU processing without retention not confirmed`);
}

interface GatewayRouting {
  finalProvider?: string;
  modelAttempts?: {
    providerAttempts?: { provider?: string; inferenceEndpoint?: { geoRegion?: string } }[];
  }[];
}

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

    // On Vercel the project's short-lived OIDC token arrives with each request and
    // rotates, so it is read here and not at module load. Locally it comes from
    // `vercel env pull`.
    const apiKey =
      process.env.AI_GATEWAY_API_KEY ||
      req.headers["x-vercel-oidc-token"] ||
      process.env.VERCEL_OIDC_TOKEN;
    if (typeof apiKey !== "string" || !apiKey) {
      console.error("No AI Gateway credential: AI_GATEWAY_API_KEY or Vercel OIDC token");
      return res.status(500).json({
        error: "Chat service is not configured",
      });
    }

    const openai = new OpenAI({ apiKey, baseURL: GATEWAY_URL });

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

    const { data: completion, response } = await openai.chat.completions
      .create({
        model: MODEL,
        messages,
        // Reasoning tokens would count against max_tokens and could leave the reply empty.
        reasoning_effort: "none",
        max_tokens: 500,
        temperature: 0.7,
        // Not in the OpenAI types; the SDK passes unknown fields through.
        ...{ providerOptions: { gateway: GATEWAY_OPTIONS } },
      })
      .withResponse();
    logRouting(completion, response);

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
