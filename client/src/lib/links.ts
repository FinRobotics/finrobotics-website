export interface TextPart {
  text: string;
  href?: string;
}

// A URL may contain sentence punctuation but never ends with it: in "… unter
// https://finrobotics.de/datenschutz." the full stop belongs to the sentence,
// and the address with it is a 404.
const LINK =
  /(https?:\/\/[^\s,)]*[^\s,).:;!?…"'“”»])|([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/g;

/** Splits plain text into passages with and without a link target (URLs and e-mail addresses). */
export function splitLinks(text: string): TextPart[] {
  const parts: TextPart[] = [];
  let end = 0;
  for (const match of Array.from(text.matchAll(LINK))) {
    const [found, url] = match;
    if (match.index > end) parts.push({ text: text.slice(end, match.index) });
    parts.push(
      url
        ? { text: url.replace(/^https?:\/\//, ""), href: url }
        : { text: found, href: `mailto:${found}` }
    );
    end = match.index + found.length;
  }
  if (end < text.length) parts.push({ text: text.slice(end) });
  return parts;
}
