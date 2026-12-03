import { createRoot } from "react-dom/client";
import "./i18n";
import App from "./App";
// Self-hosted fonts (no requests to Google Fonts).
import "@fontsource/inter/latin-400.css";
import "@fontsource/inter/latin-500.css";
import "@fontsource/inter/latin-600.css";
import "@fontsource/inter/latin-700.css";
import "@fontsource/jetbrains-mono/latin-400.css";
import "@fontsource/jetbrains-mono/latin-500.css";
import "./index.css";

// The production HTML already contains pre-rendered markup (scripts/prerender.mjs) for search
// engines; the app simply renders over it rather than hydrating.
createRoot(document.getElementById("root")!).render(<App />);
