"use client";

/* ==================================================================
   05 CARE AND SERVICES
   ------------------------------------------------------------------
   <Services />  id="services"

   Two columns that pass each other. On the slate ground the
   treatments are split into two columns of large serif names; as you
   scroll, the left column rises while the right one sinks, so the
   lists slide past each other like two hands working together. Each
   name opens its one-line summary on hover or focus, and links to
   the treatment. Phones get the same two columns passing each other,
   with the names set smaller to fit.
   Client references: kopp "Parallax" (things moving at slightly
   different speeds), services "Kaleida" (content shifts on hover).

   Sections in this file:
     1. CONTENT
     2. SECTION
   ================================================================== */

import Link from "next/link";
import { useRef } from "react";
import Button from "@/components/buttons/Button";
import { gsap, useGsap } from "@/components/ui/motion/motion";
import { TREATMENTS } from "@/lib/content";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const TITLE = "Everyday dentistry, in everyday words";
const LEFT = ["check-up", "cleaning", "gums", "fillings", "children"];
const RIGHT = ["crowns", "whitening", "extractions", "root-canal", "dentures"];

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function Services() {
  const ref = useRef<HTMLElement | null>(null);
  const pick = (ids: string[]) => ids.map((id) => TREATMENTS.find((t) => t.id === id)!).filter(Boolean);

  useGsap(ref, (root) => {
    const mm = gsap.matchMedia();
    const st = { trigger: root, start: "top bottom", end: "bottom top", scrub: true };
    // the full drift on tablets and desktops, a shorter one on phones (same motion, scaled to the screen)
    mm.add("(min-width: 768px)", () => {
      gsap.fromTo(root.querySelector("[data-col='l']"), { y: 120 }, { y: -120, ease: "none", scrollTrigger: st });
      gsap.fromTo(root.querySelector("[data-col='r']"), { y: -60 }, { y: 180, ease: "none", scrollTrigger: st });
    });
    mm.add("(max-width: 767px)", () => {
      gsap.fromTo(root.querySelector("[data-col='l']"), { y: 70 }, { y: -70, ease: "none", scrollTrigger: st });
      gsap.fromTo(root.querySelector("[data-col='r']"), { y: -35 }, { y: 105, ease: "none", scrollTrigger: st });
    });
    return () => mm.revert();
  });

  const Col = ({ ids, side }: { ids: string[]; side: "l" | "r" }) => (
    <ul data-col={side} className="grid gap-2">
      {pick(ids).map((t) => (
        <li key={t.id}>
          <Link href={`/treatments#${t.id}`} className="group block py-3">
            <span className="f-head block text-[clamp(1.3rem,5.2vw,1.8rem)] md:text-[clamp(1.8rem,3.4vw,3rem)] leading-[1.05] tracking-[-0.02em] transition-[color,transform] duration-500 ease-site group-hover:translate-x-2 group-hover:italic group-hover:text-[var(--on-dark)] group-focus-visible:italic">
              {t.name}
            </span>
            <span className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-500 ease-site group-hover:grid-rows-[1fr] group-focus-visible:grid-rows-[1fr]">
              <span className="overflow-hidden">
                <span className="block pt-1.5 text-[15px] text-white/75 md:text-[16px] group-hover:translate-x-2">{t.short}</span>
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );

  return (
    <section ref={ref} id="services" aria-labelledby="services-h" className="overflow-hidden bg-accent py-section text-white">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 id="services-h" className="max-w-[16ch] text-[clamp(2.4rem,5vw,4.6rem)] font-normal leading-[1] tracking-[-0.03em]">
            {TITLE}
          </h2>
          <Button href="/treatments" variant="light">
            Every treatment
          </Button>
        </div>
        <div className="mt-16 grid grid-cols-2 gap-5 pb-16 md:gap-16 md:pb-0">
          <Col ids={LEFT} side="l" />
          <Col ids={RIGHT} side="r" />
        </div>
      </div>
    </section>
  );
}
