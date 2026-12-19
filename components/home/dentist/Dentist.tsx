"use client";

/* ==================================================================
   03 THE TEAM
   ------------------------------------------------------------------
   <Dentist />  id="dentist" (nav and footer: "Meet the team")

   The people patients mention by name, as overlapping circles: three
   round frames in a row that slide together as you scroll until they
   overlap like the logo's double b. Each frame is a colour field with
   the person's name set large in the serif, and the dentist's circle
   holds a photo of the treatment room. Hovering a circle lifts it to
   the front and opens its line of detail.
   Client references: Lazman Studio "Team: The Diptych", kopp
   testimonials "Two-in-one".

   TO CONFIRM: Dr Dubbelman's full name and qualifications, and Ms
   Dassie's and Ms Jackie's roles. Their names come from the practice's
   Google reviews. No portraits until the practice supplies real ones.

   Sections in this file:
     1. CONTENT
     2. SECTION
   ================================================================== */

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGsap } from "@/components/ui/motion/motion";
import { SITE } from "@/components/ui/site";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const TITLE = "The people you'll meet";
const TEXT = "Patients mention them by name in their reviews, so we will too.";
const PEOPLE = [
  { name: SITE.dentist.name, role: "Dentist", note: "Your check-ups, fillings, crowns and every plan explained.", bg: "#2f4a4f", fg: "#ffffff", photo: "/photos/surgery-room-team-sm.jpg" }, // CONFIRM
  { name: "Ms Dassie", role: "Practice team", note: "Named in patients' reviews for making them feel at home.", bg: "#4e7a5f", fg: "#ffffff" }, // CONFIRM role
  { name: "Ms Jackie", role: "Practice team", note: "Named in patients' reviews for her friendly care.", bg: "#ffffff", fg: "#1e2a24" }, // CONFIRM role
];

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function Dentist() {
  const ref = useRef<HTMLElement | null>(null);

  useGsap(ref, (root) => {
    const c = root.querySelectorAll("[data-disc]");
    gsap.fromTo(c, { x: (i) => (i - 1) * 90 }, { x: 0, ease: "power2.out", scrollTrigger: { trigger: root.querySelector("ul"), start: "top 90%", end: "top 35%", scrub: 0.6 } });
    gsap.from(root.querySelectorAll("[data-up]"), { autoAlpha: 0, y: 24, stagger: 0.1, duration: 1, ease: "power3.out", scrollTrigger: { trigger: root, start: "top 75%", once: true } });
  });

  return (
    <section ref={ref} id="dentist" aria-labelledby="dentist-h" className="overflow-hidden bg-surface py-[clamp(5rem,11vw,9rem)]">
      <div className="wrap">
        <h2 id="dentist-h" data-up className="text-[clamp(2.4rem,5vw,4.6rem)] font-normal tracking-[-0.03em]">
          {TITLE}
        </h2>
        <p data-up className="mt-4 max-w-md text-[18px] text-muted">
          {TEXT}
        </p>

        <ul className="mt-14 flex flex-col items-center gap-6 md:flex-row md:justify-center md:gap-0">
          {PEOPLE.map((p, i) => (
            <li key={p.name} data-disc className="group relative aspect-square w-[min(84vw,22rem)] md:-mx-6 md:w-[min(30vw,24rem)] md:hover:z-10" style={{ zIndex: 3 - i }}>
              <div className="relative flex size-full flex-col items-center justify-center overflow-hidden rounded-full p-10 text-center transition-transform duration-700 ease-site md:group-hover:-translate-y-4 md:group-hover:scale-105" style={{ background: p.bg, color: p.fg }}>
                {p.photo && (
                  <>
                    <Image src={p.photo} alt="" fill sizes="24rem" className="object-cover opacity-35" />
                    <span className="absolute inset-0 bg-[rgba(47,74,79,.45)]" />
                  </>
                )}
                <span className="relative text-[14px] font-semibold opacity-80">{p.role}</span>
                <h3 className="relative mt-2 text-[clamp(2rem,3.4vw,3rem)] font-normal leading-[1] tracking-[-0.02em]">{p.name}</h3>
                <p className="relative mt-3 max-w-[15rem] text-[15px] leading-[1.45] opacity-90 md:opacity-0 md:transition-opacity md:duration-500 md:group-hover:opacity-90">{p.note}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
