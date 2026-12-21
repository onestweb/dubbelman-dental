"use client";

/* ==================================================================
   01 HERO
   ------------------------------------------------------------------
   <Hero />  id="hero"

   The venn. A light, editorial first screen: the two overlapping
   teeth of the logo draw themselves, then turn into two overlapping
   circles of video, the practice's footage seen through the double b.
   Where the circles overlap the film is in full colour; outside the
   overlap it is softly washed in fern. The headline sits on the left
   in the warm serif, line by line: "Two of everything. One family."
   On scroll the pair drifts down and turns a little as the page moves on.
   Client references: kopp heroes "Orchid video in abstract shape" and
   "CoMinVi expanding frame"; the v6 concept film for Dubbelman.

   Under reduced motion: the two circles show the poster, in place.

   Sections in this file:
     1. CONTENT
     2. SECTION
   ================================================================== */

import { useRef } from "react";
import Button from "@/components/buttons/Button";
import { TOOTH } from "@/components/ui/brand/Logo";
import { gsap, useGsap } from "@/components/ui/motion/motion";
import { SITE } from "@/components/ui/site";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const LINES = ["A dentist in", "Riebeeckstad."];
const TEXT = "General dental care at 81 Craib Avenue. Tell us what is on your mind, and we will talk you through the options.";
const VIDEO = { src: "/video/hero.mp4", poster: "/video/hero-poster.jpg", label: "A dentist treating a calm patient" };
// The two circles in a 1000 x 700 box
const C1 = { cx: 400, cy: 350, r: 300 };
const C2 = { cx: 640, cy: 350, r: 300 };
/** One full ellipse as a path, in 0..1 box units */
const ring = (cx: number, rx: number, ry: number) => `M${cx - rx} 0.5 a${rx} ${ry} 0 1 0 ${2 * rx} 0 a${rx} ${ry} 0 1 0 ${-2 * rx} 0 Z`;

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function Hero() {
  const ref = useRef<HTMLElement | null>(null);

  useGsap(ref, (root) => {
    const teeth = gsap.utils.toArray<SVGPathElement>("[data-tooth]", root);
    teeth.forEach((p) => gsap.set(p, { strokeDasharray: p.getTotalLength(), strokeDashoffset: p.getTotalLength() }));
    gsap.set(root.querySelector("[data-venn]"), { autoAlpha: 0 });
    const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
    tl.to(teeth, { strokeDashoffset: 0, duration: 1.1, stagger: 0.25, ease: "power2.inOut" })
      .to(root.querySelector("[data-teeth]"), { autoAlpha: 0, scale: 1.4, duration: 0.6, ease: "power2.in" }, "+=0.1")
      .fromTo(root.querySelector("[data-venn]"), { scale: 0.15, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 1.5 }, "-=0.25")
      .from(root.querySelector("[data-film]"), { scale: 1.4, duration: 2 }, "<")
      .from(root.querySelectorAll("[data-line]"), { yPercent: 105, duration: 1.1, stagger: 0.1 }, "-=1.6")
      .from(root.querySelectorAll("[data-up]"), { autoAlpha: 0, y: 18, stagger: 0.08, duration: 0.9 }, "-=1");
    gsap.to(root.querySelector("[data-venn]"), { yPercent: 14, rotate: -4, ease: "none", scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: true } });
  });

  return (
    <section ref={ref} id="hero" aria-labelledby="hero-heading" className="relative min-h-svh overflow-hidden bg-background pt-28 lg:pt-0">
      <div className="wrap grid min-h-svh items-center gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="relative z-10 pb-6 lg:pb-0">
          <h1 id="hero-heading" className="text-[clamp(3rem,7vw,7rem)] font-normal leading-[0.95] tracking-[-0.035em]">
            {LINES.map((l, i) => (
              <span key={l} className="block overflow-hidden pb-[0.06em]">
                <span data-line className={`block ${i === 1 ? "italic text-brand" : ""}`}>
                  {l}
                </span>
              </span>
            ))}
          </h1>
          <p data-up className="mt-6 max-w-md text-[18px] leading-[1.6] text-muted">
            {TEXT}
          </p>
          <div data-up className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Button href="/#book" size="lg">
              Book an Appointment
            </Button>
            <a href={`tel:${SITE.phone.tel}`} className="py-2 text-[17px] font-semibold underline decoration-brand decoration-2 underline-offset-[6px]">
              {SITE.phone.display}
            </a>
          </div>
        </div>

        {/* Two circles of film: the video is clipped to both circles, and a
            fern wash is clipped to everything but their overlap (evenodd) */}
        <figure className="relative -mx-[var(--gutter)] lg:mx-0">
          <div className="relative">
          <svg width="0" height="0" className="absolute" aria-hidden="true">
            <clipPath id="venn-both" clipPathUnits="objectBoundingBox">
              <ellipse cx={C1.cx / 1000} cy={0.5} rx={C1.r / 1000} ry={C1.r / 700} />
              <ellipse cx={C2.cx / 1000} cy={0.5} rx={C2.r / 1000} ry={C2.r / 700} />
            </clipPath>
            <clipPath id="venn-xor" clipPathUnits="objectBoundingBox">
              <path clipRule="evenodd" d={`${ring(C1.cx / 1000, C1.r / 1000, C1.r / 700)} ${ring(C2.cx / 1000, C2.r / 1000, C2.r / 700)}`} />
            </clipPath>
          </svg>
          <div data-venn className="relative aspect-[10/7] w-full">
            <div className="absolute inset-0" style={{ clipPath: "url(#venn-both)" }}>
              <div data-film className="absolute inset-0">
                <video className="size-full object-cover motion-reduce:hidden" src={VIDEO.src} poster={VIDEO.poster} muted loop playsInline autoPlay preload="metadata" aria-label={VIDEO.label} />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={VIDEO.poster} alt={VIDEO.label} className="hidden size-full object-cover motion-reduce:block" />
              </div>
            </div>
            <div aria-hidden="true" className="absolute inset-0 bg-[#e8f0ea] opacity-55 mix-blend-screen" style={{ clipPath: "url(#venn-xor)" }} />
          </div>
            <svg data-teeth viewBox="0 0 1000 700" className="absolute inset-0 size-full motion-reduce:hidden" aria-hidden="true">
              <g fill="none" strokeWidth="5" strokeLinejoin="round">
                <path data-tooth d={TOOTH} stroke="var(--brand)" transform="translate(150 60) scale(4.6)" vectorEffect="non-scaling-stroke" />
                <path data-tooth d={TOOTH} stroke="var(--accent)" transform="translate(390 60) scale(4.6)" vectorEffect="non-scaling-stroke" />
              </g>
            </svg>
          </div>
          <figcaption data-up className="mt-2 text-right text-[14px] text-muted">
            Patient and practice, talking it through
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
