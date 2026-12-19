"use client";

/* ==================================================================
   02 THE PRACTICE
   ------------------------------------------------------------------
   <Practice />  id="practice"

   A magazine opening. A short statement in the warm serif fills the
   left two thirds, with one phrase in italic sage; on the right a
   round photo (the practice's circle) rolls into place, turning a
   little as you scroll. Under them, two narrow columns of text and a
   link, like the first page of a feature.
   Client reference: Lazman Studio editorial layouts; kopp "Media
   showcase" (give the media a real entrance).

   Sections in this file:
     1. CONTENT
     2. SECTION
   ================================================================== */

import Image from "next/image";
import { useRef } from "react";
import Button from "@/components/buttons/Button";
import { gsap, useGsap } from "@/components/ui/motion/motion";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const STATEMENT = ["A family practice in Riebeeckstad,", "where the whole team knows your name."];
const COLS = [
  "Dubbelman Dental is a general practice at 81 Craib Avenue. We see children, parents and grandparents for check-ups, cleaning, fillings, crowns and the rest of everyday dentistry.",
  "Patients rate us 4.8 out of 5 on Google, and they mention the people by name. That is the kind of practice we want to be: friendly, unhurried and clear about every step.",
];
const PHOTO = { src: "/photos/clip-1.jpg", alt: "A dentist and assistant treating a relaxed patient", pos: "50% 40%" };

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function Practice() {
  const ref = useRef<HTMLElement | null>(null);

  useGsap(ref, (root) => {
    gsap.from(root.querySelectorAll("[data-line]"), { yPercent: 105, duration: 1.2, ease: "expo.out", stagger: 0.1, scrollTrigger: { trigger: root, start: "top 72%", once: true } });
    gsap.fromTo(root.querySelector("[data-disc]"), { xPercent: 60, rotate: 40, scale: 0.6 }, { xPercent: 0, rotate: 0, scale: 1, ease: "power2.out", scrollTrigger: { trigger: root, start: "top 85%", end: "top 25%", scrub: 0.6 } });
    gsap.from(root.querySelectorAll("[data-up]"), { autoAlpha: 0, y: 24, stagger: 0.1, duration: 1, ease: "power3.out", scrollTrigger: { trigger: root.querySelector("[data-cols]"), start: "top 85%", once: true } });
  });

  return (
    <section ref={ref} id="practice" aria-labelledby="practice-h" className="overflow-hidden py-[clamp(6rem,13vw,11rem)]">
      <div className="wrap">
        <div className="grid items-center gap-12 lg:grid-cols-[1.5fr_1fr]">
          <h2 id="practice-h" className="text-[clamp(2.3rem,4.8vw,4.6rem)] font-normal leading-[1.04] tracking-[-0.03em]">
            {STATEMENT.map((l, i) => (
              <span key={l} className="block overflow-hidden pb-[0.08em]">
                <span data-line className={`block ${i === 1 ? "italic text-brand" : ""}`}>
                  {l}
                </span>
              </span>
            ))}
          </h2>
          <div data-disc className="relative mx-auto aspect-square w-[min(100%,24rem)] overflow-hidden rounded-full">
            <Image src={PHOTO.src} alt={PHOTO.alt} fill sizes="24rem" className="object-cover" style={{ objectPosition: PHOTO.pos }} />
          </div>
        </div>
        <div data-cols className="mt-14 grid gap-8 md:grid-cols-2 lg:w-2/3">
          {COLS.map((c) => (
            <p data-up key={c.slice(0, 16)} className="text-[18px] leading-[1.65]">
              {c}
            </p>
          ))}
        </div>
        <div data-up className="mt-10">
          <Button href="/treatments">Our treatments</Button>
        </div>
      </div>
    </section>
  );
}
