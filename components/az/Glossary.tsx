"use client";

/* ==================================================================
   TREATMENTS A–Z (a-z page)
   ------------------------------------------------------------------
   <Glossary />  id="glossary"; every entry keeps its treatment's id so
   links like /a-z#fillings still land on it.

   The treatments as a dictionary: headwords in Fraunces, a short
   definition, then what happens and how long it takes, with "see
   also" links between related entries. A letter rail runs down the
   left on desktop (across the top on phones); letters with no entry
   are greyed out. A search box filters the dictionary as you type,
   matching names and the words people actually use ("pull",
   "white", "bleeding"). Each entry rises into place as it scrolls in.

   TO CONFIRM: which treatments the practice offers (lib/content.ts).
   ================================================================== */

import { useMemo, useRef, useState } from "react";
import { gsap, useGsap } from "@/components/ui/motion/motion";
import { TREATMENTS } from "@/lib/content";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const HEAD: Record<string, string> = {
  "check-up": "Check-up",
  assessment: "Assessment",
  cleaning: "Scale and polish",
  gums: "Gum care",
  fillings: "Filling",
  crowns: "Crown and bridge",
  whitening: "Whitening",
  extractions: "Extraction",
  "root-canal": "Root canal",
  dentures: "Dentures",
  children: "Children's dentistry",
};
const ALSO: Record<string, string[]> = {
  "check-up": ["cleaning", "assessment"],
  assessment: ["check-up"],
  cleaning: ["gums", "check-up"],
  gums: ["cleaning"],
  fillings: ["crowns", "root-canal"],
  crowns: ["fillings", "root-canal"],
  whitening: ["cleaning"],
  extractions: ["dentures", "root-canal"],
  "root-canal": ["crowns", "extractions"],
  dentures: ["extractions"],
  children: ["check-up"],
};
const WORDS: Record<string, string> = {
  "check-up": "exam look x-ray routine six months",
  cleaning: "clean hygiene tartar plaque",
  gums: "bleeding gum disease",
  fillings: "hole cavity chip decay",
  crowns: "cap broken missing gap",
  whitening: "white bleach stain yellow",
  extractions: "pull remove out wisdom",
  "root-canal": "nerve infection abscess pain",
  dentures: "false teeth plate",
  children: "kids child baby",
};
const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function Glossary() {
  const ref = useRef<HTMLElement | null>(null);
  const [q, setQ] = useState("");
  const entries = useMemo(() => TREATMENTS.map((t) => ({ ...t, head: HEAD[t.id] ?? t.name })).sort((a, b) => a.head.localeCompare(b.head)), []);
  const shown = entries.filter((e) => !q.trim() || `${e.head} ${e.name} ${e.short} ${WORDS[e.id] ?? ""}`.toLowerCase().includes(q.trim().toLowerCase()));
  const have = new Set(shown.map((e) => e.head[0].toUpperCase()));

  useGsap(ref, (root) => {
    root.querySelectorAll<HTMLElement>("[data-entry]").forEach((el) => gsap.from(el, { y: 36, autoAlpha: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%", once: true } }));
  });

  return (
    <section ref={ref} id="glossary" aria-labelledby="gloss-h" className="py-[clamp(4rem,9vw,7rem)]">
      <div className="wrap">
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <h2 id="gloss-h" className="text-[clamp(2.2rem,4.6vw,4rem)] font-normal tracking-[-0.03em]">
            Look it up
          </h2>
          <label className="grid gap-2 text-[15px] font-semibold">
            Search the treatments
            <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Try “pull”, “white” or “bleeding”" className="min-h-14 w-full rounded-[12px] bg-surface px-5 text-[17px] font-normal outline-none focus:ring-2 focus:ring-brand lg:w-96" />
          </label>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[3rem_1fr] lg:gap-14">
          <nav aria-label="Letters" className="lg:sticky lg:top-28 lg:self-start">
            <ol className="flex flex-wrap gap-x-1 gap-y-0.5 lg:grid lg:gap-0">
              {LETTERS.map((l) => {
                const on = have.has(l);
                const first = shown.find((e) => e.head[0].toUpperCase() === l);
                return (
                  <li key={l}>
                    {on && first ? (
                      <a href={`#${first.id}`} className="f-head grid min-h-9 min-w-9 place-items-center rounded-full text-[18px] text-brand transition-colors hover:bg-brand hover:text-white lg:min-h-7">
                        {l}
                      </a>
                    ) : (
                      <span aria-hidden="true" className="f-head grid min-h-9 min-w-9 place-items-center text-[18px] text-foreground/25 lg:min-h-7">
                        {l}
                      </span>
                    )}
                  </li>
                );
              })}
            </ol>
          </nav>

          <dl className="grid">
            {shown.length === 0 && <p className="f-head text-[24px] italic">No entry for that. Ask us on WhatsApp and we&rsquo;ll explain.</p>}
            {shown.map((e, n) => {
              const letter = e.head[0].toUpperCase();
              const newLetter = n === 0 || shown[n - 1].head[0].toUpperCase() !== letter;
              return (
                <div key={e.id} id={e.id} data-entry className="scroll-mt-28 grid gap-4 py-8 md:grid-cols-[1fr_1.3fr] md:gap-10">
                  <dt>
                    {newLetter && (
                      <span aria-hidden="true" className="f-head mb-2 block text-[15px] text-brand">
                        {letter}
                      </span>
                    )}
                    <span className="f-head block text-[clamp(2rem,4vw,3.4rem)] leading-[1] tracking-[-0.03em]">{e.head}</span>
                    <span className="mt-3 block text-[16px] italic text-muted">{e.short}</span>
                  </dt>
                  <dd className="grid gap-4 text-[17px]">
                    <p>{e.long}</p>
                    <p className="font-semibold">Takes {e.time.toLowerCase()}.</p>
                    {ALSO[e.id] && (
                      <p className="text-[16px]">
                        <span className="italic text-muted">See also </span>
                        {ALSO[e.id].map((a, i) => (
                          <span key={a}>
                            {i > 0 && ", "}
                            <a href={`#${a}`} onClick={() => setQ("")} className="text-brand underline decoration-1 underline-offset-4">
                              {HEAD[a]}
                            </a>
                          </span>
                        ))}
                      </p>
                    )}
                  </dd>
                </div>
              );
            })}
          </dl>
        </div>
      </div>
    </section>
  );
}
