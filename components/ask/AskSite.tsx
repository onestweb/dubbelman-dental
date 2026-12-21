"use client";

/* ==================================================================
   ASK + WHATSAPP (Dubbelman Dental)
   ------------------------------------------------------------------
   The button is an envelope. It opens and a letter rises with "Ask
   Dubbelman" on it; then it closes, and a green WhatsApp seal is pressed
   onto the flap.

   The logic is in AskWidget.tsx, the answers in answers.ts and the
   look in ask.css (THEME). Only the words and the button live here.
   ================================================================== */

import { Mark } from "@/components/ui/brand/Logo";
import AskWidget, { WaGlyph, type AskConfig, type AskLang } from "./AskWidget";
import "./ask.css";

function Launcher({ lang }: { lang: AskLang }) {
  return (
    <span className="db-post">
      <span className="db-back" />
      <span className="db-letter">
        <b>{lang === "af" ? "Vra" : "Ask"}</b> Dubbelman
        <i />
      </span>
      <span className="db-front" />
      <span className="db-flap" />
      <span className="db-seal">
        <WaGlyph />
      </span>
      <span className="db-name">WhatsApp</span>
    </span>
  );
}

const CONFIG: AskConfig = {
  id: "db",
  mark: <Mark />,
  en: {
    assistant: "Ask Dubbelman",
    greet: "Hello, and welcome. Write to me about our hours, a treatment or your first visit, and I'll answer from our website.",
    quick: ["What happens at a first visit?", "When are you open?"],
  },
  af: {
    assistant: "Vra Dubbelman",
    greet: "Hallo en welkom. Skryf vir my oor ons ure, 'n behandeling of jou eerste besoek, en ek antwoord uit ons webwerf.",
    quick: ["Wat gebeur by die eerste besoek?", "Wanneer is julle oop?"],
  },
  launcher: ({ lang }) => <Launcher lang={lang} />,
};

export default function AskSite() {
  return <AskWidget config={CONFIG} />;
}
