import { createRoot } from "react-dom/client";
import "./i18n";
import App from "./App";
import "./index.css";

// The production HTML already contains pre-rendered markup (scripts/prerender.mjs) for search
// engines; the app simply renders over it rather than hydrating.
createRoot(document.getElementById("root")!).render(<App />);
