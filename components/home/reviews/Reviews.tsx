"use client";

/* ==================================================================
   PATIENT REVIEWS
   ------------------------------------------------------------------
   <Reviews />  id="reviews"

   One line set huge in the serif's italic, then the reviews as pages
   of a letter: each lies a little askew over the one before and
   straightens as it scrolls in. The entries are samples
   (lib/samples.ts). The link goes to the practice's Google listing.
   ================================================================== */

import { useRef } from "react";
import Button from "@/components/buttons/Button";
import { gsap, useGsap } from "@/components/ui/motion/motion";
import { REVIEWS } from "@/lib/samples";

const LINES = ["In their", "own words"];
const GOOGLE = "https://www.google.com/maps/search/?api=1&query=Dubbelman+Dental+81+Craib+Avenue+Riebeeckstad";

export default function Reviews() {
  const ref = useRef<HTMLElement | null>(null);

  useGsap(ref, (root) => {
    gsap.from(root.querySelectorAll("[data-line]"), { yPercent: 105, duration: 1.4, stagger: 0.14, ease: "expo.out", scrollTrigger: { trigger: root, start: "top 70%", once: true } });
    gsap.from(root.querySelectorAll("[data-up]"), { autoAlpha: 0, y: 22, stagger: 0.1, duration: 1, ease: "power3.out", scrollTrigger: { trigger: root, start: "top 60%", once: true } });
    root.querySelectorAll<HTMLElement>("[data-page]").forEach((p, i) => {
      gsap.fromTo(p, { rotate: i % 2 ? 7 : -7, y: 120 }, { rotate: [-1.2, 1, -0.6][i % 3], y: 0, ease: "none", scrollTrigger: { trigger: p.parentElement, start: "top 100%", end: "top 45%", scrub: 0.5 } });
    });
  });

  return (
    <section ref={ref} id="reviews" aria-labelledby="reviews-h" className="overflow-hidden bg-surface py-section">
      <div className="wrap grid items-end gap-10 lg:grid-cols-[1.3fr_0.7fr] lg:gap-20">
        <h2 id="reviews-h" className="text-[clamp(3.8rem,11vw,9.5rem)] font-normal italic leading-[0.92] tracking-[-0.045em] text-brand">
          {LINES.map((l) => (
            <span key={l} className="block overflow-hidden pb-[0.14em]">
              <span data-line className="block">
                {l}
              </span>
            </span>
          ))}
        </h2>
        <div className="lg:pb-4">
          <p data-up className="f-head text-[clamp(1.4rem,2.1vw,1.9rem)] leading-[1.3] tracking-[-0.01em]">
            A few samples of what a visit could sound like. The practice&rsquo;s own reviews are on Google.
          </p>
          <div data-up className="mt-8">
            <Button href={GOOGLE} external>
              Read the Google reviews
            </Button>
          </div>
        </div>
      </div>
      <ul className="wrap mt-16 grid gap-6 lg:grid-cols-3 lg:gap-4">
        {REVIEWS.map((r, i) => (
          <li key={r.name} className={["", "lg:mt-20", "lg:mt-6"][i % 3]}>
            <div data-page className="flex min-h-[20rem] flex-col justify-between gap-10 bg-white p-8 lg:p-10">
              <blockquote className="f-head text-[clamp(1.5rem,2vw,1.95rem)] leading-[1.3] tracking-[-0.01em]">{r.text}</blockquote>
              <p className="text-[16px]">
                <span className="block font-semibold">{r.name}</span>
                <span className="text-muted">{r.about}. Sample review</span>
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
