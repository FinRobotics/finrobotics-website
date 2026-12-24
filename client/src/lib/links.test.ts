import assert from "node:assert/strict";
import { test } from "node:test";
import { splitLinks } from "./links.ts";

// Intent: a link in a chatbot reply must reach its page when a full stop follows it.
// The German and Italian passages are from replies the live chatbot gave on 2026-12-24.

test("the full stop after a URL is text, not part of the link", () => {
  assert.deepEqual(
    splitLinks("Weitere Informationen finden Sie unter https://finrobotics.de/datenschutz. Bei weiteren Fragen"),
    [
      { text: "Weitere Informationen finden Sie unter " },
      { text: "finrobotics.de/datenschutz", href: "https://finrobotics.de/datenschutz" },
      { text: ". Bei weiteren Fragen" },
    ]
  );
});

test("a URL and an e-mail address in one reply both keep their targets", () => {
  assert.deepEqual(
    splitLinks(
      "Può prenotare un colloquio qui: https://cal.com/team/finrobotics/finrobotics. In alternativa, può scriverci a kontakt@finrobotics.de."
    ),
    [
      { text: "Può prenotare un colloquio qui: " },
      { text: "cal.com/team/finrobotics/finrobotics", href: "https://cal.com/team/finrobotics/finrobotics" },
      { text: ". In alternativa, può scriverci a " },
      { text: "kontakt@finrobotics.de", href: "mailto:kontakt@finrobotics.de" },
      { text: "." },
    ]
  );
});

test("other punctuation and closing quotes after a URL stay outside the link", () => {
  for (const after of ["?", "!", ":", ";", "…", "“.", "”.", "»."]) {
    assert.deepEqual(splitLinks(`https://finrobotics.de/datenschutz${after}`), [
      { text: "finrobotics.de/datenschutz", href: "https://finrobotics.de/datenschutz" },
      { text: after },
    ]);
  }
});

test("dots inside a URL stay in the link", () => {
  assert.deepEqual(splitLinks("https://finrobotics.de/llms.txt"), [
    { text: "finrobotics.de/llms.txt", href: "https://finrobotics.de/llms.txt" },
  ]);
});
