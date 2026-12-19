"use client";

/* ==================================================================
   FINAL APPOINTMENT CTA (ends every page)
   ------------------------------------------------------------------
   <BookingBand />
   <BookingBand title="..." text="..." photo={...} />

   The blurred logo. The two overlapping teeth of the logo are drawn
   huge at the bottom of the close, half of them hidden behind the
   footer, and the footer's frosted glass blurs the part it covers.
   As you scroll in, the two teeth draw themselves and slide together.
   Above them, the invitation in the serif and the buttons.
   Client reference: kopp footers "Blurred logo footer".
   ================================================================== */

import { useRef } from "react";
import Button from "@/components/buttons/Button";
import { TOOTH } from "@/components/ui/brand/Logo";
import { gsap, useGsap } from "@/components/ui/motion/motion";
import { SITE, whatsappHref } from "@/components/ui/site";

type Props = { title?: string; text?: string; photo?: { src: string; alt: string; pos?: string } };

export default function BookingBand({ title = "Come and meet the family.", text = "Book a check-up for yourself or the whole household. We'll make time to explain everything." }: Props) {
  const ref = useRef<HTMLElement | null>(null);

  useGsap(ref, (root) => {
    const teeth = gsap.utils.toArray<SVGPathElement>("[data-tooth]", root);
    teeth.forEach((p) => gsap.set(p, { strokeDasharray: p.getTotalLength(), strokeDashoffset: p.getTotalLength() }));
    gsap.to(teeth, { strokeDashoffset: 0, ease: "none", stagger: 0.1, scrollTrigger: { trigger: root, start: "top 70%", end: "bottom bottom", scrub: 0.6 } });
    gsap.fromTo(root.querySelector("[data-pair]"), { x: -40 }, { x: 0, ease: "none", scrollTrigger: { trigger: root, start: "top 70%", end: "bottom bottom", scrub: 0.6 } });
    gsap.from(root.querySelectorAll("[data-up]"), { autoAlpha: 0, y: 24, stagger: 0.1, duration: 1, ease: "power3.out", scrollTrigger: { trigger: root, start: "top 65%", once: true } });
  });

  return (
    <section ref={ref} id="book-now" aria-labelledby="book-now-h" className="relative pt-[clamp(5rem,11vw,9rem)]">
      <div className="wrap relative z-10 text-center">
        <h2 id="book-now-h" data-up className="mx-auto max-w-[14ch] text-[clamp(2.8rem,6.6vw,6rem)] font-normal leading-[0.98] tracking-[-0.035em]">
          {title}
        </h2>
        <p data-up className="mx-auto mt-5 max-w-md text-[18px] text-muted">
          {text}
        </p>
        <div data-up className="mt-9 flex flex-wrap justify-center gap-3">
          <Button href={`tel:${SITE.phone.tel}`} size="lg">
            Call {SITE.phone.display}
          </Button>
          <Button href={whatsappHref("Hi Dubbelman Dental, I'd like to book an appointment.")} external variant="sage" size="lg">
            WhatsApp us
          </Button>
        </div>
      </div>
      <svg data-pair viewBox="0 0 220 110" className="mx-auto -mb-[18vw] mt-10 block w-[min(100%,72rem)]" aria-hidden="true">
        <g fill="none" strokeWidth="6" strokeLinejoin="round" vectorEffect="non-scaling-stroke">
          <path data-tooth d={TOOTH} stroke="var(--brand)" transform="translate(-6 0)" />
          <path data-tooth d={TOOTH} stroke="var(--accent)" transform="translate(66 0)" />
        </g>
      </svg>
    </section>
  );
}
