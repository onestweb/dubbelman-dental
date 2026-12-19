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

   Each photo arrives as a crumpled ball of paper and unfolds into a
   flat sheet as you scroll, its creases fading and its colour coming
   back (after Framer "CrumpledPaper Reveal").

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
const SHEET = "polygon(0.0% 0.0%, 16.7% 0.0%, 33.3% 0.0%, 50.0% 0.0%, 66.7% 0.0%, 83.3% 0.0%, 100.0% 0.0%, 100.0% 16.7%, 100.0% 33.3%, 100.0% 50.0%, 100.0% 66.7%, 100.0% 83.3%, 100.0% 100.0%, 83.3% 100.0%, 66.7% 100.0%, 50.0% 100.0%, 33.3% 100.0%, 16.7% 100.0%, 0.0% 100.0%, 0.0% 83.3%, 0.0% 66.7%, 0.0% 50.0%, 0.0% 33.3%, 0.0% 16.7%)";
const BALL = [
  "polygon(34.9% 37.1%, 32.9% 24.8%, 41.5% 23.1%, 50.0% 29.9%, 57.2% 27.1%, 63.5% 30.1%, 71.7% 31.5%, 78.7% 35.9%, 70.0% 45.4%, 69.5% 50.0%, 82.9% 57.5%, 73.2% 61.4%, 73.1% 69.7%, 59.5% 64.0%, 57.0% 72.2%, 50.0% 77.2%, 44.0% 69.0%, 32.0% 76.5%, 25.1% 71.2%, 33.1% 58.3%, 31.2% 54.3%, 21.3% 50.0%, 15.3% 42.1%, 27.6% 39.0%)",
  "polygon(24.4% 28.2%, 32.0% 23.5%, 44.8% 33.6%, 50.0% 32.6%, 58.8% 22.1%, 66.1% 26.3%, 72.0% 31.3%, 71.3% 39.6%, 78.9% 43.4%, 79.9% 50.0%, 78.5% 56.5%, 68.9% 59.3%, 68.9% 66.1%, 63.0% 69.2%, 58.3% 76.3%, 50.0% 81.4%, 40.7% 79.6%, 35.6% 71.2%, 30.9% 66.2%, 29.4% 60.1%, 31.0% 54.3%, 30.5% 50.0%, 23.6% 44.0%, 28.6% 39.5%)",
  "polygon(28.6% 31.8%, 33.8% 26.2%, 41.4% 22.6%, 50.0% 19.4%, 58.4% 23.5%, 67.8% 23.8%, 63.8% 38.3%, 73.7% 38.4%, 84.8% 42.1%, 80.7% 50.0%, 84.0% 57.7%, 68.2% 58.9%, 69.4% 66.5%, 61.7% 67.3%, 57.5% 73.6%, 50.0% 74.9%, 45.0% 65.8%, 38.5% 66.9%, 33.0% 64.4%, 19.3% 65.1%, 18.3% 57.2%, 28.1% 50.0%, 17.8% 42.7%, 31.4% 40.9%)",
];
const CREASES = ["M24 68 L37 75 L63 8 L1 105", "M26 29 L100 59 L84 60 L64 19", "M63 109 L52 93 L67 8 L76 74", "M30 4 L87 59 L72 110 L71 115", "M39 100 L44 117 L88 12 L14 27", "M97 55 L63 38 L51 48 L35 73", "M58 113 L68 116 L86 124 L67 20", "M86 121 L90 71 L71 26 L83 72", "M28 8 L85 124 L9 100 L41 19", "M29 96 L87 6 L61 6 L72 41", "M88 123 L51 125 L31 10 L60 4"];
const REASONS = [
  { title: "Rated 4.8 by patients", text: "Families keep coming back and say so on Google. We'd like you to feel the same after your first visit.", src: "/photos/mirror.jpg", alt: "A patient smiling into a hand mirror", pos: "50% 40%" },
  { title: "Nobody is rushed", text: "Time to talk, time to ask, and time to explain the plan and its cost before we start.", src: "/photos/two-at-chair.jpg", alt: "The dentist and assistant at the chair with a patient", pos: "40% 40%" },
  { title: "One practice for the family", text: "Book the children, then yourself, then grandma. We know the whole family's history.", src: "/photos/look-up.jpg", alt: "A patient looking up from the dental chair", pos: "50% 50%" },
];

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function Why() {
  const ref = useRef<HTMLElement | null>(null);

  useGsap(ref, (root) => {
    root.querySelectorAll("[data-row]").forEach((row, i) => {
      const pic = row.querySelector("[data-pic]");
      const tl = gsap.timeline({ scrollTrigger: { trigger: row, start: "top 85%", end: "top 30%", scrub: 0.7 } });
      tl.fromTo(pic, { clipPath: BALL[i % BALL.length], scale: 0.42, rotate: i % 2 ? 28 : -24 }, { clipPath: SHEET, scale: 1, rotate: 0, ease: "power2.inOut" })
        .fromTo(row.querySelector("[data-creases]"), { opacity: 0.9 }, { opacity: 0, ease: "power1.in" }, 0.25)
        .fromTo(row.querySelector("[data-pic] img"), { scale: 1.5, filter: "grayscale(1) brightness(1.25)" }, { scale: 1.08, filter: "grayscale(0) brightness(1)", ease: "power2.out" }, 0);
      gsap.from(row.querySelectorAll("[data-up]"), { autoAlpha: 0, y: 26, stagger: 0.1, duration: 1, ease: "power3.out", scrollTrigger: { trigger: row, start: "top 60%", once: true } });
    });
  });

  return (
    <section ref={ref} id="why" aria-labelledby="why-h" className="py-section">
      <div className="wrap">
        <h2 id="why-h" className="text-[clamp(2.4rem,5vw,4.6rem)] font-normal tracking-[-0.03em]">
          {TITLE}
        </h2>
        <ol className="mt-14 grid gap-[clamp(4rem,9vw,8rem)]">
          {REASONS.map((r, i) => (
            <li key={r.title} data-row className={`grid items-center gap-8 md:grid-cols-2 md:gap-16 ${i % 2 ? "md:[&>*:first-child]:order-2" : ""}`}>
              <div data-pic className="relative mx-auto aspect-[4/5] w-[min(100%,26rem)] overflow-hidden bg-surface" style={{ clipPath: SHEET }}>
                <Image src={r.src} alt={r.alt} fill sizes="26rem" className="object-cover" style={{ objectPosition: r.pos }} />
                <svg data-creases aria-hidden viewBox="0 0 100 125" preserveAspectRatio="none" className="absolute inset-0 size-full opacity-0 mix-blend-multiply">
                  {CREASES.map((c, k) => (
                    <path key={k} d={c} fill="none" stroke="#1e2a24" strokeOpacity="0.35" strokeWidth="0.6" />
                  ))}
                </svg>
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
