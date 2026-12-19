"use client";

/* ==================================================================
   07 PATIENT REVIEWS
   ------------------------------------------------------------------
   <Reviews />  id="reviews"

   The rating, said once and large. On the fern ground the Google
   score is set huge in the serif's italic, and five stars fill with
   sage one after another as it scrolls into view. Beside it, plain
   facts from the reviews: the people patients name, and a link to
   read them all on Google. No review is quoted or written for the
   practice; add real quotes only with the reviewer's permission.
   Client reference: kopp testimonials "Stat cards" (a big number that
   shows what was achieved).

   TO CONFIRM: the rating and review count still stand on Google.
   ================================================================== */

import { useRef } from "react";
import Button from "@/components/buttons/Button";
import { gsap, useGsap } from "@/components/ui/motion/motion";

const RATING = "4.8";
const GOOGLE = "https://www.google.com/maps/search/?api=1&query=Dubbelman+Dental+81+Craib+Avenue+Riebeeckstad";
const STAR = "M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7L12 17.3 5.8 20.9l1.6-7L2 9.2l7.1-.6z";

export default function Reviews() {
  const ref = useRef<HTMLElement | null>(null);

  useGsap(ref, (root) => {
    gsap.from(root.querySelector("[data-score]"), { yPercent: 40, autoAlpha: 0, duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: root, start: "top 70%", once: true } });
    gsap.fromTo(root.querySelectorAll("[data-star-fill]"), { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.5, stagger: 0.15, ease: "power2.out", scrollTrigger: { trigger: root, start: "top 60%", once: true } });
    gsap.from(root.querySelectorAll("[data-up]"), { autoAlpha: 0, y: 22, stagger: 0.1, duration: 1, ease: "power3.out", scrollTrigger: { trigger: root, start: "top 60%", once: true } });
  });

  return (
    <section ref={ref} id="reviews" aria-labelledby="reviews-h" className="bg-surface py-[clamp(5rem,11vw,9rem)]">
      <div className="wrap grid items-center gap-10 lg:grid-cols-[1fr_1fr] lg:gap-20">
        <div>
          <h2 id="reviews-h" className="sr-only">
            What patients say
          </h2>
          <p data-score aria-label={`${RATING} out of 5 on Google`} className="f-head text-[clamp(8rem,22vw,19rem)] font-normal italic leading-[0.8] tracking-[-0.05em] text-brand">
            {RATING}
          </p>
          <div aria-hidden="true" className="mt-6 flex gap-2">
            {Array.from({ length: 5 }, (_, i) => (
              <span key={i} className="relative size-9">
                <svg viewBox="0 0 24 24" className="absolute inset-0 size-full text-brand/20" fill="currentColor">
                  <path d={STAR} />
                </svg>
                <span className="absolute inset-y-0 left-0 overflow-hidden" style={{ width: i === 4 ? "80%" : "100%" }}>
                  <svg data-star-fill viewBox="0 0 24 24" className="size-9 text-brand" fill="currentColor">
                    <path d={STAR} />
                  </svg>
                </span>
              </span>
            ))}
          </div>
        </div>
        <div>
          <p data-up className="text-[clamp(1.6rem,2.6vw,2.3rem)] leading-[1.25] tracking-[-0.01em] [font-family:var(--font-heading-face)]">
            Out of 5 on Google, from the families who come to Craib Avenue. In their reviews they mention <em className="text-brand">Ms Dassie</em> and <em className="text-brand">Ms Jackie</em> by name.
          </p>
          <div data-up className="mt-8">
            <Button href={GOOGLE} external>
              Read the reviews
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
