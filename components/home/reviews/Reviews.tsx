"use client";

/* ==================================================================
   PATIENT REVIEWS (a link, not a quote)
   ------------------------------------------------------------------
   <Reviews />  id="reviews"

   On the fern ground, one line set huge in the serif's italic, and a
   link to the practice's own Google listing. No rating is repeated
   and no review is quoted here, because both change and belong to the
   people who wrote them. Add real quotes only with permission.
   ================================================================== */

import { useRef } from "react";
import Button from "@/components/buttons/Button";
import { gsap, useGsap } from "@/components/ui/motion/motion";

const LINES = ["In their", "own words"];
const GOOGLE = "https://www.google.com/maps/search/?api=1&query=Dubbelman+Dental+81+Craib+Avenue+Riebeeckstad";

export default function Reviews() {
  const ref = useRef<HTMLElement | null>(null);

  useGsap(ref, (root) => {
    gsap.from(root.querySelectorAll("[data-line]"), { yPercent: 105, duration: 1.4, stagger: 0.14, ease: "expo.out", scrollTrigger: { trigger: root, start: "top 70%", once: true } });
    gsap.from(root.querySelectorAll("[data-up]"), { autoAlpha: 0, y: 22, stagger: 0.1, duration: 1, ease: "power3.out", scrollTrigger: { trigger: root, start: "top 60%", once: true } });
  });

  return (
    <section ref={ref} id="reviews" aria-labelledby="reviews-h" className="bg-surface py-section">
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
            Patients share their visits on Google. We would rather you read what they wrote there than what we say about ourselves.
          </p>
          <div data-up className="mt-8">
            <Button href={GOOGLE} external>
              Read the Google reviews
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
