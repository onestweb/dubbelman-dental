"use client";

/* ==================================================================
   TREATMENTS, GROUP BY GROUP (Treatments page)
   ------------------------------------------------------------------
   <Glossary />  id="glossary"; every entry keeps its treatment's id so
   links like /treatments#fillings land on it.

   The treatments as an illustrated dictionary, set out by what they
   are for: headwords in Fraunces on the left, the answers on the
   right. A list of the groups stays beside the entries on desktop
   (across the top on phones). A search box filters the entries as you
   type, matching names and the words people actually use ("pull",
   "white", "bleeding"). Each entry rises into place as it scrolls in.

   TO CONFIRM: which treatments the practice offers (lib/content.ts).
   ================================================================== */

import { useRef, useState } from "react";
import { gsap, useGsap } from "@/components/ui/motion/motion";
import TreatmentFacts from "@/components/ui/treatment/TreatmentFacts";
import { EXAM_NOTE, GROUPS, TREATMENTS } from "@/lib/content";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const WORDS: Record<string, string> = {
  "check-up": "exam look x-ray routine",
  assessment: "new patient first not sure",
  cleaning: "clean hygiene tartar plaque",
  gums: "bleeding gum disease swollen",
  fillings: "hole cavity chip decay",
  crowns: "cap broken cracked missing gap",
  whitening: "white bleach stain yellow",
  extractions: "pull remove out wisdom",
  "root-canal": "nerve infection abscess pain sore",
  dentures: "false teeth plate missing",
  children: "kids child baby",
};

// The children group and the children treatment share an id, so the group takes its own
const anchor = (id: string) => (id === "children" ? "for-children" : id);

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function Glossary() {
  const ref = useRef<HTMLElement | null>(null);
  const [q, setQ] = useState("");
  const term = q.trim().toLowerCase();
  const groups = GROUPS.map((g) => ({
    ...g,
    items: TREATMENTS.filter((t) => t.group === g.id && (!term || `${t.name} ${t.short} ${WORDS[t.id] ?? ""}`.toLowerCase().includes(term))),
  })).filter((g) => g.items.length > 0);

  useGsap(ref, (root) => {
    root.querySelectorAll<HTMLElement>("[data-entry]").forEach((el) => gsap.from(el, { y: 36, autoAlpha: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%", once: true } }));
  });

  return (
    <section ref={ref} id="glossary" aria-labelledby="gloss-h" className="py-section">
      <div className="wrap">
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <h2 id="gloss-h" className="text-[clamp(2.2rem,4.6vw,4rem)] font-normal tracking-[-0.03em]">
              Look it up
            </h2>
            <p className="mt-4 max-w-md text-[17px] text-muted">{EXAM_NOTE}</p>
          </div>
          <label className="grid gap-2 text-[15px] font-semibold">
            Search the treatments
            <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Try “pull”, “white” or “bleeding”" className="min-h-14 w-full rounded-[12px] bg-surface px-5 text-[17px] font-normal outline-none focus:ring-2 focus:ring-brand lg:w-96" />
          </label>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-[13rem_1fr] lg:gap-16">
          <nav aria-label="Kinds of treatment" className="lg:sticky lg:top-28 lg:self-start">
            <ul className="flex flex-wrap gap-x-6 gap-y-1 lg:grid lg:gap-1">
              {groups.map((g) => (
                <li key={g.id}>
                  <a href={`#${anchor(g.id)}`} className="inline-flex min-h-11 items-center text-[16px] font-semibold text-brand underline-offset-4 hover:underline">
                    {g.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="grid gap-16" aria-live="polite">
            {groups.length === 0 && <p className="f-head text-[24px] italic">No entry for that. Ask reception and we&rsquo;ll explain.</p>}
            {groups.map((g) => (
              <div key={g.id} id={anchor(g.id)} className="scroll-mt-28">
                <h3 className="f-head text-[clamp(1.4rem,2.2vw,1.8rem)] font-normal italic text-brand">{g.name}</h3>
                <p className="mt-1 text-[16px] text-muted">{g.intro}</p>
                {g.items.map((t) => (
                  <article key={t.id} id={t.id} data-entry className="grid scroll-mt-28 gap-5 py-8 md:grid-cols-[1fr_1.3fr] md:gap-10">
                    <div>
                      <h4 className="f-head text-[clamp(1.8rem,3.2vw,2.8rem)] font-normal leading-[1.05] tracking-[-0.03em]">{t.name}</h4>
                      <p className="mt-3 text-[17px] text-muted">{t.short}</p>
                    </div>
                    <div>
                      <p className="text-[18px] leading-[1.6]">{t.long}</p>
                      <TreatmentFacts t={t} className="mt-6" />
                    </div>
                  </article>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
