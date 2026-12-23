/**
 * Runs after `vite build`. For every page in every language it writes a ready-made
 * HTML file (real content + translated <head>, canonical and hreflang tags), so
 * search engines and social link previews see the right language
 * without running JavaScript. Also writes sitemap.xml with all language versions.
 *
 *   /            -> dist/public/index.html        /en/          -> dist/public/en/index.html
 *   /kontakt     -> dist/public/kontakt.html      /en/kontakt   -> dist/public/en/kontakt.html
 *
 * Any other URL falls back to dist/public/spa-fallback.html (empty shell, the app renders it).
 */
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { build } from "vite";

const root = path.resolve(import.meta.dirname, "..");
const outDir = path.join(root, "dist/public");
const ssrDir = path.join(root, "dist/ssr");

// 1. Build the server-side renderer.
await build({
  configFile: path.join(root, "vite.config.ts"),
  logLevel: "warn",
  build: {
    ssr: path.join(root, "client/src/entry-server.tsx"),
    outDir: ssrDir,
    emptyOutDir: true,
  },
});
const { render, LANGUAGES, PAGES, OG_LOCALES, absoluteUrl, alternates } = await import(
  pathToFileURL(path.join(ssrDir, "entry-server.js")).href
);

// 2. The client build's index.html is the template; keep an untouched copy as the fallback.
const template = fs.readFileSync(path.join(outDir, "index.html"), "utf-8");
fs.writeFileSync(path.join(outDir, "spa-fallback.html"), template);

const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function replaceOnce(html, pattern, replacement, what) {
  if (!pattern.test(html)) throw new Error(`prerender: could not find ${what} in index.html`);
  return html.replace(pattern, replacement);
}

function pageHtml(lang, pagePath, { html, head }) {
  const canonical = absoluteUrl(lang, pagePath);
  const links = [
    `<link rel="canonical" href="${esc(canonical)}" />`,
    ...alternates(pagePath).map(
      (a) => `<link rel="alternate" hreflang="${a.hreflang}" href="${esc(a.href)}" />`
    ),
    `<meta property="og:url" content="${esc(canonical)}" />`,
    ...LANGUAGES.filter((l) => l !== lang).map(
      (l) => `<meta property="og:locale:alternate" content="${OG_LOCALES[l]}" />`
    ),
  ].join("\n    ");

  let out = template;
  out = replaceOnce(out, /<html lang="[^"]*">/, `<html lang="${lang}">`, "<html lang>");
  out = replaceOnce(out, /<title>[^<]*<\/title>/, `<title>${esc(head.title)}</title>`, "<title>");
  const meta = [
    [/<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${esc(head.description)}" />`],
    [/<meta name="keywords" content="[^"]*" \/>/, `<meta name="keywords" content="${esc(head.keywords)}" />`],
    [/<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${esc(head.ogTitle)}" />`],
    [/<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${esc(head.ogDescription)}" />`],
    [/<meta property="og:locale" content="[^"]*" \/>/, `<meta property="og:locale" content="${OG_LOCALES[lang]}" />`],
    [/<meta name="twitter:title" content="[^"]*" \/>/, `<meta name="twitter:title" content="${esc(head.twitterTitle)}" />`],
    [/<meta name="twitter:description" content="[^"]*" \/>/, `<meta name="twitter:description" content="${esc(head.twitterDescription)}" />`],
  ];
  for (const [pattern, value] of meta) out = replaceOnce(out, pattern, value, pattern.source);
  out = replaceOnce(out, /<\/head>/, `    ${links}\n  </head>`, "</head>");
  out = replaceOnce(out, /<div id="root"><\/div>/, `<div id="root">${html}</div>`, '<div id="root">');
  return out;
}

function fileFor(url) {
  // "/" -> index.html, "/en/" -> en/index.html, "/en/kontakt" -> en/kontakt.html
  const rel = url.endsWith("/") ? `${url}index.html` : `${url}.html`;
  return path.join(outDir, rel);
}

// 3. Render every page in every language.
let count = 0;
for (const lang of LANGUAGES) {
  for (const page of PAGES) {
    const result = await render(lang, page.path);
    const file = fileFor(result.url);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, pageHtml(lang, page.path, result));
    count++;
  }
}

// 4. sitemap.xml with hreflang alternates for every URL.
const urls = PAGES.flatMap((page) =>
  LANGUAGES.map((lang) => {
    const alts = alternates(page.path)
      .map((a) => `    <xhtml:link rel="alternate" hreflang="${a.hreflang}" href="${esc(a.href)}" />`)
      .join("\n");
    return `  <url>\n    <loc>${esc(absoluteUrl(lang, page.path))}</loc>\n${alts}\n    <priority>${page.priority.toFixed(1)}</priority>\n  </url>`;
  })
);
fs.writeFileSync(
  path.join(outDir, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join("\n")}\n</urlset>\n`
);

fs.rmSync(ssrDir, { recursive: true, force: true });
console.log(`prerender: wrote ${count} pages and sitemap.xml (${urls.length} URLs)`);
