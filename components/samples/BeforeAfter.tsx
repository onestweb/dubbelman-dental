"use client";

/* ==================================================================
   BEFORE AND AFTER
   ------------------------------------------------------------------
   <BeforeAfter />  id="before-after"

   One wide picture with a divider to drag. The four treatments sit
   below as words in one sentence. Real cases from
   published dental articles, not patients of this practice
   (lib/samples.ts).
   ================================================================== */

import { useState } from "react";
import Compare from "@/components/ui/compare/Compare";
import Credit from "@/components/ui/compare/Credit";
import { CASES } from "@/lib/samples";

export default function BeforeAfter({ start = 0 }: { start?: number }) {
  const [on, setOn] = useState(start);

  return (
    <section id="before-after" aria-labelledby="ba-h" className="py-section">
      <div className="wrap">
        <h2 id="ba-h" className="text-[clamp(2.4rem,5vw,4.6rem)] font-normal tracking-[-0.03em]">
          Before, and <em>after</em>
        </h2>
        <Compare key={CASES[on].id} item={CASES[on]} className="mt-12 aspect-[4/3] rounded-[2rem] sm:aspect-[2/1]" sizes="100vw" />
        <div className="mt-8 grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <ul className="flex flex-wrap gap-x-7 gap-y-1">
            {CASES.map((c, i) => (
              <li key={c.id}>
                <button type="button" aria-pressed={i === on} onClick={() => setOn(i)} className={`f-head min-h-12 text-[clamp(1.5rem,2.4vw,2.2rem)] tracking-[-0.015em] underline decoration-2 underline-offset-8 transition-colors duration-300 ${i === on ? "italic text-brand decoration-brand" : "text-muted decoration-transparent hover:text-foreground"}`}>
                  {c.name}
                </button>
              </li>
            ))}
          </ul>
          <div>
            <p className="text-[18px] leading-[1.55]">{CASES[on].text}</p>
            <Credit item={CASES[on]} className="mt-2 text-muted" />
          </div>
        </div>
      </div>
    </section>
  );
}
