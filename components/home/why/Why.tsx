"use client";

/* ==================================================================
   04 WHY CHOOSE US
   ------------------------------------------------------------------
   <Why />  id="why"

   Clip reveals in circles. Each reason is an editorial row: a round
   photo that opens from a point to its full circle as it scrolls in
   (with a little parallax inside), and beside it the reason in the
   serif with its sentence. The rows alternate sides down the page,
   so the eye zigzags like reading a spread.
   Client reference: kopp testimonials "Clip reveal" (each one scales
   in with a clipping effect, with a little parallax on the images).

   Sections in this file:
     1. CONTENT
     2. SECTION
   ================================================================== */

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGsap } from "@/components/ui/motion/motion";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const TITLE = "Why families choose Dubbelman";
const REASONS = [
  { title: "Rated 4.8 by patients", text: "Families keep coming back and say so on Google. We'd like you to feel the same after your first visit.", src: "/photos/smile-photo.jpg", alt: "A dentist photographing a patient's new smile", pos: "50% 40%" },
  { title: "Nobody is rushed", text: "Time to talk, time to ask, and time to explain the plan and its cost before we start.", src: "/photos/hygienist-explaining.jpg", alt: "A dental assistant talking an older patient through her treatment", pos: "40% 40%" },
  { title: "One practice for the family", text: "Book the children, then yourself, then grandma. We know the whole family's history.", src: "/photos/patient-chair-view.jpg", alt: "A patient relaxing in the dental chair", pos: "50% 50%" },
];

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function Why() {
  const ref = useRef<HTMLElement | null>(null);

  useGsap(ref, (root) => {
    root.querySelectorAll("[data-row]").forEach((row) => {
      const pic = row.querySelector("[data-pic]");
      gsap.fromTo(pic, { clipPath: "circle(0% at 50% 50%)" }, { clipPath: "circle(50% at 50% 50%)", ease: "power2.out", scrollTrigger: { trigger: row, start: "top 85%", end: "top 35%", scrub: 0.6 } });
      gsap.fromTo(row.querySelector("[data-pic] img"), { yPercent: -10, scale: 1.25 }, { yPercent: 10, scale: 1.25, ease: "none", scrollTrigger: { trigger: row, start: "top bottom", end: "bottom top", scrub: true } });
      gsap.from(row.querySelectorAll("[data-up]"), { autoAlpha: 0, y: 26, stagger: 0.1, duration: 1, ease: "power3.out", scrollTrigger: { trigger: row, start: "top 70%", once: true } });
    });
  });

  return (
    <section ref={ref} id="why" aria-labelledby="why-h" className="py-[clamp(5rem,11vw,9rem)]">
      <div className="wrap">
        <h2 id="why-h" className="text-[clamp(2.4rem,5vw,4.6rem)] font-normal tracking-[-0.03em]">
          {TITLE}
        </h2>
        <ol className="mt-14 grid gap-[clamp(4rem,9vw,8rem)]">
          {REASONS.map((r, i) => (
            <li key={r.title} data-row className={`grid items-center gap-8 md:grid-cols-2 md:gap-16 ${i % 2 ? "md:[&>*:first-child]:order-2" : ""}`}>
              <div data-pic className="relative mx-auto aspect-square w-[min(100%,28rem)] overflow-hidden rounded-full">
                <Image src={r.src} alt={r.alt} fill sizes="28rem" className="object-cover" style={{ objectPosition: r.pos }} />
              </div>
              <div>
                <h3 data-up className="text-[clamp(2rem,4vw,3.6rem)] font-normal italic leading-[1.02] tracking-[-0.025em] text-brand">
                  {r.title}
                </h3>
                <p data-up className="mt-5 max-w-md text-[19px] leading-[1.6]">
                  {r.text}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
