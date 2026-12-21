"use client";

/* ==================================================================
   THE CARD FILE  (Treatments page)
   ------------------------------------------------------------------
   <CardFile />  id="card-file"

   A desk card file (after Framer "3D Rolodex Carousel"). Every
   treatment is a card standing in the file, alphabetical, its first
   letter on a tab along the top. The front card faces you; turning
   on (arrow, swipe, arrow keys or a letter tab) tips it forward over
   the rail and the next one stands up behind it. The letter rail
   below jumps straight to a card. Under reduced motion cards change
   without tipping.

   Sections in this file:
     1. CONTENT
     2. SECTION
   ================================================================== */

import Link from "next/link";
import { useRef, useState } from "react";
import { gsap, useGsap } from "@/components/ui/motion/motion";
import { GROUPS, TREATMENTS } from "@/lib/content";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const TITLE = "Flip through the file";
const TEXT = "Every treatment on its own card, A to Z. Turn the cards, or tap a letter. The full explanations are below.";
const KIND = Object.fromEntries(GROUPS.map((g) => [g.id, g.name]));
const CARDS = [...TREATMENTS].sort((a, b) => a.name.localeCompare(b.name));

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function CardFile() {
  const ref = useRef<HTMLElement | null>(null);
  const [at, setAt] = useState(0);
  const touch = useRef(0);
  const n = CARDS.length;
  const go = (v: number) => setAt(Math.max(0, Math.min(n - 1, v)));

  useGsap(ref, (root) => {
    gsap.from(root.querySelectorAll("[data-up]"), { autoAlpha: 0, y: 24, duration: 1, stagger: 0.08, ease: "power3.out", scrollTrigger: { trigger: root, start: "top 75%", once: true } });
    gsap.from(root.querySelectorAll("[data-card]"), { rotateX: -70, autoAlpha: 0, duration: 1.1, stagger: 0.04, ease: "expo.out", scrollTrigger: { trigger: root.querySelector("[data-file]"), start: "top 80%", once: true } });
  });

  return (
    <section ref={ref} id="card-file" aria-labelledby="file-h" className="overflow-x-clip bg-surface py-section">
      <div className="wrap grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <h2 id="file-h" data-up className="text-[clamp(2.2rem,4.6vw,4rem)] font-normal tracking-[-0.03em]">{TITLE}</h2>
          <p data-up className="mt-4 max-w-sm text-[18px] text-muted">{TEXT}</p>
          <div data-up className="mt-8 flex gap-3">
            <button type="button" onClick={() => go(at - 1)} disabled={at === 0} aria-label="Previous card" className="grid size-12 place-items-center rounded-full bg-background text-[20px] transition-opacity disabled:opacity-40">←</button>
            <button type="button" onClick={() => go(at + 1)} disabled={at === n - 1} aria-label="Next card" className="grid size-12 place-items-center rounded-full bg-foreground text-[20px] text-background transition-opacity disabled:opacity-40">→</button>
            <p className="self-center pl-2 text-[16px] text-muted" aria-live="polite">{at + 1} of {n}</p>
          </div>
        </div>

        <div>
          <div
            data-file
            tabIndex={0}
            aria-label="Card file of treatments, use the arrow keys"
            onKeyDown={(e) => { if (e.key === "ArrowRight" || e.key === "ArrowDown") go(at + 1); if (e.key === "ArrowLeft" || e.key === "ArrowUp") go(at - 1); }}
            onTouchStart={(e) => (touch.current = e.touches[0].clientY + e.touches[0].clientX)}
            onTouchEnd={(e) => { const d = e.changedTouches[0].clientY + e.changedTouches[0].clientX - touch.current; if (Math.abs(d) > 40) go(at + (d < 0 ? 1 : -1)); }}
            className="relative mx-auto h-[24rem] w-full max-w-[34rem] rounded-card outline-none [perspective:1400px] focus-visible:ring-2 focus-visible:ring-brand sm:h-[26rem]"
          >
            {/* the rail */}
            <div aria-hidden className="absolute inset-x-[6%] bottom-6 h-3 rounded-full bg-accent" />
            {CARDS.map((c, i) => {
              const k = i - at;
              if (k > 5) return null;
              const past = k < 0;
              return (
                <article
                  key={c.id}
                  data-card
                  aria-hidden={k !== 0}
                  className="absolute inset-x-[4%] bottom-9 top-8 origin-bottom rounded-card bg-background p-6 transition-[transform,opacity] duration-700 ease-site motion-reduce:transition-none sm:p-8"
                  style={{
                    transform: past ? "rotateX(-98deg)" : `translateZ(${-k * 22}px) translateY(${-k * 14}px)`,
                    opacity: past ? 0 : k > 3 ? 0 : 1 - k * 0.12,
                    zIndex: 50 - Math.abs(k),
                  }}
                >
                  <span aria-hidden className="absolute -top-6 left-[calc(8%+var(--x))] grid h-7 w-12 place-items-center rounded-t-[10px] bg-background text-[15px] font-semibold text-brand" style={{ ["--x" as string]: `${(i % 6) * 13}%` }}>
                    {c.name[0]}
                  </span>
                  <p className="text-[15px] font-semibold text-brand">{KIND[c.group]}</p>
                  <h3 className="mt-2 text-[clamp(1.7rem,3.4vw,2.4rem)] font-normal leading-tight tracking-[-0.02em]">{c.name}</h3>
                  <p className="mt-3 text-[17px] leading-relaxed text-muted">{c.long}</p>
                  {k === 0 && (
                    <Link href={`#${c.id}`} className="absolute bottom-6 right-6 text-[16px] font-semibold underline decoration-brand decoration-2 underline-offset-[6px] sm:bottom-8 sm:right-8">
                      Read more
                    </Link>
                  )}
                </article>
              );
            })}
          </div>
          <div className="mt-6 flex flex-wrap justify-center gap-1.5">
            {CARDS.map((c, i) => (
              <button key={c.id} type="button" onClick={() => go(i)} aria-label={c.name} aria-current={i === at} className={`grid size-11 place-items-center rounded-full text-[16px] font-semibold transition-colors ${i === at ? "bg-brand text-white" : "bg-background hover:bg-surface-hover"}`}>
                {c.name[0]}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
