"use client";

/* ==================================================================
   CIRCLE HERO (the opening of every inner page)
   ------------------------------------------------------------------
   <CircleHero title="..." text="..." photo={...} />

   Dubbelman's mark is two overlapping circles, so every inner page
   opens on one: a cover-style title set in Fraunces across the top,
   the intro beside it, and a photograph held in a circle below. As the
   page scrolls, the circle opens until the photograph runs edge to
   edge, the way a magazine turns from its cover to its first spread.
   A fern-green ring draws itself round the circle on load.
   The navbar is solid on this site, so there is no shade to manage.
   ================================================================== */

import { useRef, type ReactNode } from "react";
import Photo from "@/components/ui/media/Photo";
import { gsap, revealWords, SplitWords, useGsap } from "@/components/ui/motion/motion";

type Props = { title: string; text: string; photo: { src: string; alt: string; pos?: string }; children?: ReactNode };

export default function CircleHero({ title, text, photo, children }: Props) {
  const ref = useRef<HTMLElement | null>(null);
  useGsap(ref, (root) => {
    revealWords(root.querySelectorAll("[data-word]"), 0.1);
    gsap.from(root.querySelectorAll("[data-up]"), { autoAlpha: 0, y: 18, duration: 1, delay: 0.4, ease: "power3.out" });
    gsap.fromTo(root.querySelector("[data-ring]"), { strokeDashoffset: 320 }, { strokeDashoffset: 0, duration: 1.8, delay: 0.2, ease: "power2.inOut" });
    const r = window.innerWidth < 768 ? 34 : 19;
    const ring = root.querySelector<SVGSVGElement>("[data-ringsvg]");
    if (ring) ring.style.width = `${2 * r + 5}vw`;
    gsap.fromTo(root.querySelector("[data-disc]"), { clipPath: "circle(0vw at 50% 50%)" }, { clipPath: `circle(${r}vw at 50% 50%)`, duration: 1.4, delay: 0.15, ease: "expo.out" });
    const tl = gsap.timeline({ scrollTrigger: { trigger: root.querySelector("[data-stage]"), start: "top 70%", end: "bottom 60%", scrub: 0.6 } });
    tl.fromTo(root.querySelector("[data-disc]"), { clipPath: `circle(${r}vw at 50% 50%)` }, { clipPath: "circle(110vw at 50% 50%)", ease: "none", immediateRender: false })
      .to(root.querySelector("[data-ringwrap]"), { scale: 3.2, autoAlpha: 0, ease: "none" }, 0)
      .fromTo(root.querySelector("[data-disc] img"), { scale: 1.25 }, { scale: 1, ease: "none" }, 0);
  });

  return (
    <section ref={ref} id="hero" aria-labelledby="page-h" className="overflow-x-clip pt-32 lg:pt-40">
      <div className="wrap grid gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:items-end">
        <h1 id="page-h" className="text-[clamp(2.6rem,5.6vw,5.4rem)] font-normal leading-[0.95] tracking-[-0.035em]">
          <SplitWords>{title}</SplitWords>
        </h1>
        <div data-up className="grid gap-6 lg:pb-3">
          <p className="max-w-sm text-[18px] text-muted">{text}</p>
          {children}
        </div>
      </div>
      <div data-stage className="relative mt-10 h-[clamp(24rem,62vw,46rem)] overflow-hidden">
        <div data-disc className="absolute inset-0" style={{ clipPath: "circle(19vw at 50% 50%)" }}>
          <Photo src={photo.src} alt={photo.alt} position={photo.pos} priority reveal={false} rounded={false} className="absolute inset-0" sizes="100vw" />
        </div>
        <div data-ringwrap aria-hidden="true" className="pointer-events-none absolute inset-0 grid place-items-center">
          <svg data-ringsvg viewBox="0 0 110 110" className="w-[43vw]">
            <circle data-ring cx="55" cy="55" r="53" fill="none" stroke="var(--brand)" strokeWidth="1.6" strokeDasharray="320" />
          </svg>
        </div>
      </div>
    </section>
  );
}
