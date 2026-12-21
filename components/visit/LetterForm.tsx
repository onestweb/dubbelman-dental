"use client";

/* ==================================================================
   DEAR DUBBELMAN DENTAL (visit page)
   ------------------------------------------------------------------
   <LetterForm />  id="contact" (the assistant steps aside over it),
   with an anchor at #book for every "Book" button on the site.

   The booking request as a short letter, set in Fraunces on a fern
   page: "Dear Dubbelman Dental, my name is ____ and I'd like to come in
   for ____ on ____. You can reach me on ____ by ____." Each blank is a
   real field sitting in the line, underlined in sage, growing with
   what is typed. Under the letter: consent and one button. Sending
   opens WhatsApp with the letter written out; the site stores nothing
   and sends nothing to a server or CRM.
   ================================================================== */

import { useEffect, useState, type FormEvent } from "react";
import Button from "@/components/buttons/Button";
import { SITE } from "@/components/ui/site";
import { nextOpenDays } from "@/lib/hours";
import { openWhatsApp } from "@/lib/wa";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const REASONS = ["a check-up", "an assessment (I'm not sure what I need)", "a sore tooth", "a broken tooth", "missing teeth", "something else"];
const METHODS = ["WhatsApp", "a phone call", "email"];

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function LetterForm() {
  const [days, setDays] = useState<string[]>([]);
  const [name, setName] = useState("");
  const [err, setErr] = useState("");
  const [sent, setSent] = useState(false);
  useEffect(() => {
    const d = nextOpenDays(10).map((x) => x.label);
    const f = requestAnimationFrame(() => setDays(d));
    return () => cancelAnimationFrame(f);
  }, []);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const v = (k: string) => String(f.get(k) ?? "").trim();
    if (v("website")) return;
    if (v("name").length < 2) return setErr("Please write your name in the letter.");
    if (v("phone").replace(/\D/g, "").length < 9) return setErr("Please add a number we can reach you on.");
    if (!f.get("consent")) return setErr("Please tick the box so we may use your details to reply.");
    setErr("");
    openWhatsApp([
      `Dear ${SITE.name},`,
      `My name is ${v("name")} and I'd like to come in for ${v("reason")}${v("day") ? ` on ${v("day")}` : ""}.`,
      `I'm ${v("patient")}.`,
      `You can reach me on ${v("phone")} by ${v("method")}.`,
      v("note") && `P.S. ${v("note")}`,
    ]);
    setSent(true);
  };

  const blank = "mx-1 inline-block min-h-11 rounded-none border-0 border-b-2 border-brand bg-transparent px-1 align-baseline [font:inherit] text-brand outline-none focus:border-foreground focus:bg-white/60";

  return (
    <section id="contact" aria-labelledby="letter-h" className="py-section">
      <span id="book" className="block scroll-mt-28" />
      <div className="wrap">
        <h2 id="letter-h" className="text-[clamp(2.2rem,4.6vw,4rem)] font-normal tracking-[-0.03em]">
          Write us a line
        </h2>
        <p className="mt-4 max-w-lg text-[18px] text-muted">Fill in the blanks. This is a request: your appointment is set once reception replies with a time.</p>

        {sent ? (
          <div className="mt-10 rounded-card bg-surface p-8 sm:p-14" role="status">
            <p className="f-head text-[clamp(1.8rem,3vw,2.6rem)] italic">Thank you{name ? `, ${name.split(" ")[0]}` : ""}. Your letter is waiting in WhatsApp.</p>
            <p className="mt-4 text-[18px]">Tap send, and reception will reply. If WhatsApp didn&rsquo;t open, call {SITE.phone.display}.</p>
            <button type="button" onClick={() => setSent(false)} className="mt-8 min-h-11 font-semibold text-brand underline underline-offset-4">
              Write another
            </button>
          </div>
        ) : (
          <form onSubmit={onSubmit} noValidate className="mt-10 rounded-card bg-surface p-7 sm:p-14">
            <div className="f-head text-[clamp(1.45rem,2.6vw,2.3rem)] leading-[1.9]">
              <p>Dear Dubbelman Dental,</p>
              <p className="mt-2">
                my name is{" "}
                <label>
                  <span className="sr-only">Your full name</span>
                  <input name="name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="your name" size={Math.max(9, name.length + 1)} className={blank} />
                </label>{" "}
                and I&rsquo;d like to come in for{" "}
                <label>
                  <span className="sr-only">Reason for your visit</span>
                  <select name="reason" defaultValue="a check-up" className={`${blank} cursor-pointer`}>
                    {REASONS.map((r) => (
                      <option key={r}>{r}</option>
                    ))}
                  </select>
                </label>{" "}
                on{" "}
                <label>
                  <span className="sr-only">Preferred day</span>
                  <select name="day" defaultValue="" className={`${blank} cursor-pointer`}>
                    <option value="">any day that suits you</option>
                    {days.map((d) => (
                      <option key={d}>{d}</option>
                    ))}
                  </select>
                </label>
                . I&rsquo;m{" "}
                <label>
                  <span className="sr-only">New or existing patient</span>
                  <select name="patient" defaultValue="a new patient" className={`${blank} cursor-pointer`}>
                    <option>a new patient</option>
                    <option>an existing patient</option>
                  </select>
                </label>
                . You can reach me on{" "}
                <label>
                  <span className="sr-only">Contact number</span>
                  <input name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="my number" size={12} className={blank} />
                </label>{" "}
                by{" "}
                <label>
                  <span className="sr-only">How should we reply?</span>
                  <select name="method" defaultValue="WhatsApp" className={`${blank} cursor-pointer`}>
                    {METHODS.map((m) => (
                      <option key={m}>{m}</option>
                    ))}
                  </select>
                </label>
                .
              </p>
              <p className="mt-2">
                <label>
                  P.S. <span className="sr-only">Anything we should know? (optional)</span>
                  <input name="note" placeholder="anything we should know (optional)" className={`${blank} w-[min(100%,28ch)]`} />
                </label>
              </p>
            </div>
            <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
            <label className="mt-10 flex min-h-11 cursor-pointer items-start gap-3 text-[16px]">
              <input type="checkbox" name="consent" className="mt-0.5 size-6 shrink-0 accent-[var(--brand)]" />
              <span>
                {SITE.name} may use these details to reply about my appointment, as the{" "}
                <a href="/privacy" className="underline underline-offset-4">
                  privacy policy
                </a>{" "}
                describes.
              </span>
            </label>
            {err && (
              <p role="alert" className="mt-4 font-semibold text-red-800">
                {err}
              </p>
            )}
            <div className="mt-8">
              <Button type="submit" size="lg">
                Send the letter on WhatsApp
              </Button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
