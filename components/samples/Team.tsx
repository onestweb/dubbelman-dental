"use client";

/* ==================================================================
   THE TEAM (About Us)
   ------------------------------------------------------------------
   <Team />  id="team"

   Three round portraits that overlap like the two circles of the mark.
   They roll apart as they come up the screen, and the words sit under
   each one. Stand-in photos and names (lib/samples.ts).
   ================================================================== */

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGsap } from "@/components/ui/motion/motion";
import { TEAM } from "@/lib/samples";

export default function Team() {
  const ref = useRef<HTMLElement | null>(null);

  useGsap(ref, (root) => {
    const st = { trigger: root.querySelector("ul"), start: "top 90%", end: "top 30%", scrub: 0.6 };
    gsap.fromTo(root.querySelectorAll("[data-disc]"), { xPercent: (i) => (1 - i) * 55, rotate: (i) => (1 - i) * 40 }, { xPercent: 0, rotate: 0, ease: "power2.out", scrollTrigger: st });
    gsap.fromTo(root.querySelectorAll("[data-words]"), { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, stagger: 0.1, ease: "none", scrollTrigger: { trigger: root.querySelector("ul"), start: "top 55%", end: "top 20%", scrub: 0.6 } });
  });

  return (
    <section ref={ref} id="team" aria-labelledby="team-h" className="overflow-hidden py-section">
      <div className="wrap">
        <h2 id="team-h" className="text-center text-[clamp(2.4rem,5vw,4.6rem)] font-normal tracking-[-0.03em]">
          Faces to the names
        </h2>
        <ul className="mt-14 grid gap-14 md:grid-cols-3 md:gap-0">
          {TEAM.map((p, i) => (
            <li key={p.name} className="text-center">
              <div data-disc className="relative mx-auto aspect-square w-[min(78vw,20rem)] overflow-hidden rounded-full bg-brand-light md:w-[108%] md:-ml-[4%]" style={{ zIndex: 3 - i }}>
                <Image src={p.photo} alt={`Stand-in portrait: ${p.role.toLowerCase()}`} fill sizes="(min-width:768px) 34vw, 78vw" className="object-cover" style={{ objectPosition: p.pos }} />
              </div>
              <div data-words className="px-4">
                <h3 className="mt-7 text-[clamp(1.8rem,2.6vw,2.4rem)] font-normal tracking-[-0.02em]">{p.name}</h3>
                <p className="mt-1 text-[16px] font-semibold text-brand">{p.role}</p>
                <p className="mx-auto mt-3 max-w-[17rem] text-[17px] leading-[1.5]">{p.text}</p>
                <p className="mt-2 text-[14px] text-muted">{p.photo.includes("/dentist") ? "Sample photo" : "Sample profile"}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
