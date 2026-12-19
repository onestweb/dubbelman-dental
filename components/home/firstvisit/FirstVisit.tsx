"use client";

/* ==================================================================
   06 YOUR FIRST VISIT
   ------------------------------------------------------------------
   <FirstVisit />  id="first-visit"

   A staircase. The four steps of a first visit go down the page one
   stair at a time: each step sits a little further to the right than
   the one above, with a small round photo, its title in the serif and
   its sentence, and each one steps in from the left as it arrives.
   No cards and no numbers: the stair itself shows the order.
   Client reference: kopp "How it works: Staircase" (they took the
   word "steps" literally).

   Sections in this file:
     1. CONTENT
     2. SECTION
   ================================================================== */

import Image from "next/image";
import { useRef } from "react";
import Button from "@/components/buttons/Button";
import { gsap, useGsap } from "@/components/ui/motion/motion";
import { VISIT_STEPS } from "@/lib/content";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const TITLE = "Your first visit, step by step";
const PICS = ["/photos/patient-chair-view-sm.jpg", "/photos/hygienist-explaining-sm.jpg", "/photos/two-dentists-scan-sm.jpg", "/photos/dentist-patient-light-sm.jpg"];
const STEP = ["md:ml-0", "md:ml-[14%]", "md:ml-[28%]", "md:ml-[42%]"];

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function FirstVisit() {
  const ref = useRef<HTMLElement | null>(null);

  useGsap(ref, (root) => {
    root.querySelectorAll("[data-step]").forEach((s) => {
      gsap.from(s, { x: -80, autoAlpha: 0, duration: 1.1, ease: "expo.out", scrollTrigger: { trigger: s, start: "top 85%", once: true } });
    });
  });

  return (
    <section ref={ref} id="first-visit" aria-labelledby="visit-h" className="overflow-hidden py-[clamp(5rem,11vw,9rem)]">
      <div className="wrap">
        <h2 id="visit-h" className="text-[clamp(2.4rem,5vw,4.6rem)] font-normal tracking-[-0.03em]">
          {TITLE}
        </h2>
        <ol className="mt-14 grid gap-12">
          {VISIT_STEPS.map((s, i) => (
            <li key={s.title} data-step className={`flex max-w-xl items-start gap-6 ${STEP[i]}`}>
              <span className="relative size-20 shrink-0 overflow-hidden rounded-full sm:size-24">
                <Image src={PICS[i]} alt="" fill sizes="96px" className="object-cover" />
              </span>
              <span>
                <h3 className="text-[clamp(1.6rem,2.6vw,2.2rem)] font-normal leading-[1.05] tracking-[-0.02em]">{s.title}</h3>
                <p className="mt-2 text-[18px] leading-[1.55] text-muted">{s.text}</p>
              </span>
            </li>
          ))}
        </ol>
        <div className="mt-12 md:ml-[42%]">
          <Button href="/contact">Book your first visit</Button>
        </div>
      </div>
    </section>
  );
}
