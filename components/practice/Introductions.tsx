"use client";

/* ==================================================================
   WHO YOU'LL MEET (practice page)
   ------------------------------------------------------------------
   <Introductions />  id="introductions"

   One long sentence, set large in Fraunces, that introduces the
   people at Craib Avenue in the order you meet them. Each name carries
   a small circle in its tone, like the overlapping circles of the
   mark; the circles roll in one after another as the sentence reads
   in, and the Google rating closes the paragraph.

   TO CONFIRM: Dr Dubbelman's full name, and Ms Dassie's and Ms
   Jackie's roles (their names come from the practice's Google reviews).
   ================================================================== */

import { useRef } from "react";
import Button from "@/components/buttons/Button";
import { gsap, useGsap } from "@/components/ui/motion/motion";
import { SITE } from "@/components/ui/site";

const REVIEWS = "https://www.google.com/maps/search/?api=1&query=Dubbelman+Dental+Riebeeckstad+Welkom";

function Who({ name, bg, fg }: { name: string; bg: string; fg: string }) {
  return (
    <span className="whitespace-nowrap">
      <span data-dot aria-hidden="true" className="mx-[0.12em] inline-grid size-[0.78em] translate-y-[0.06em] place-items-center rounded-full align-baseline font-semibold not-italic" style={{ background: bg, color: fg }}>
        <span className="text-[0.4em] leading-none">{name.replace(/^(Dr|Ms) /, "")[0]}</span>
      </span>
      <em className="font-normal">{name}</em>
    </span>
  );
}

export default function Introductions() {
  const ref = useRef<HTMLElement | null>(null);
  useGsap(ref, (root) => {
    const tl = gsap.timeline({ scrollTrigger: { trigger: root, start: "top 70%", once: true } });
    tl.from(root.querySelector("[data-para]"), { autoAlpha: 0, y: 30, duration: 1.2, ease: "power3.out" }).from(root.querySelectorAll("[data-dot]"), { scale: 0, rotate: -120, duration: 0.8, ease: "back.out(2)", stagger: 0.2 }, 0.3);
  });

  return (
    <section ref={ref} id="introductions" aria-labelledby="intro-h" className="bg-surface py-[clamp(5rem,11vw,9rem)]">
      <div className="wrap">
        <h2 id="intro-h" className="sr-only">
          Who you&rsquo;ll meet
        </h2>
        <p data-para className="f-head max-w-[22ch] text-[clamp(2rem,4.6vw,4.2rem)] leading-[1.12] tracking-[-0.02em] lg:max-w-[24ch]">
          At {SITE.street} you&rsquo;re welcomed by <Who name="Ms Dassie" bg="#4e7a5f" fg="#fff" /> and <Who name="Ms Jackie" bg="#fff" fg="#2f4a4f" />, looked after by <Who name="Dr Dubbelman" bg="#2f4a4f" fg="#fff" />, and sent home with a time for the next visit. Families here rate it 4.8 out of 5.
        </p>
        <div className="mt-12 flex flex-wrap gap-3">
          <Button href={REVIEWS} external>
            Read the Google reviews
          </Button>
          <Button href="/visit#book" variant="light">
            Book a visit
          </Button>
        </div>
      </div>
    </section>
  );
}
