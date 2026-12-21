"use client";

/* ==================================================================
   OUR APPROACH (About Us page)
   ------------------------------------------------------------------
   <Approach />  id="approach"

   Three overlapping circles, like the practice's mark: listening,
   explaining, deciding. The circles slide together as the section
   scrolls through, and each carries one short sentence.

   TO CONFIRM: qualifications and HPCSA registration, from the
   practice's own records.
   ================================================================== */

import { useRef } from "react";
import { gsap, useGsap } from "@/components/ui/motion/motion";

const TITLE = "Listen, explain, decide";
const TEXT = "Dubbelman Dental is a general dental practice at 81 Craib Avenue in Riebeeckstad. This is how we like a visit to go.";
const RINGS = [
  { title: "Listen", text: "You start. Say what brought you in and what you are unsure about.", from: -14 },
  { title: "Explain", text: "After the examination you hear what was found and what the options are.", from: 0 },
  { title: "Decide", text: "Ask about costs and alternatives, then choose the next step yourself.", from: 14 },
];
const RECORDS = "The dentist's qualifications and HPCSA registration will be added here from the practice's own records.";

export default function Approach() {
  const ref = useRef<HTMLElement | null>(null);
  useGsap(ref, (root) => {
    root.querySelectorAll<HTMLElement>("[data-ring]").forEach((el, i) => {
      gsap.fromTo(el, { xPercent: RINGS[i].from, autoAlpha: 0.2 }, { xPercent: 0, autoAlpha: 1, ease: "none", scrollTrigger: { trigger: root.querySelector("ul"), start: "top 90%", end: "top 40%", scrub: 0.6 } });
    });
    gsap.from(root.querySelectorAll("[data-up]"), { autoAlpha: 0, y: 24, stagger: 0.1, duration: 1, ease: "power3.out", scrollTrigger: { trigger: root, start: "top 75%", once: true } });
  });

  return (
    <section ref={ref} id="approach" aria-labelledby="approach-h" className="overflow-hidden py-section">
      <div className="wrap">
        <h2 id="approach-h" data-up className="text-[clamp(2.4rem,5vw,4.6rem)] font-normal leading-[1.04] tracking-[-0.03em]">
          {TITLE}
        </h2>
        <p data-up className="mt-5 max-w-lg text-[18px] leading-[1.6] text-muted">{TEXT}</p>
        <ul className="mt-14 flex flex-col items-center md:flex-row md:justify-center">
          {RINGS.map((r) => (
            <li key={r.title} data-ring className="-mt-10 grid aspect-square w-[min(82vw,22rem)] place-content-center rounded-full border-2 border-brand/45 px-12 text-center first:mt-0 md:-ml-10 md:mt-0 md:w-[min(34vw,25rem)] md:first:ml-0">
              <h3 className="text-[clamp(1.9rem,3vw,2.7rem)] font-normal italic leading-none text-brand">{r.title}</h3>
              <p className="mt-4 text-[17px] leading-[1.5]">{r.text}</p>
            </li>
          ))}
        </ul>
        <p data-up className="mx-auto mt-12 max-w-lg text-center text-[16px] text-muted">{RECORDS}</p>
      </div>
    </section>
  );
}
