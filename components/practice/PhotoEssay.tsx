"use client";

/* ==================================================================
   A VISIT, IN PICTURES (practice page)
   ------------------------------------------------------------------
   <PhotoEssay />  id="essay"

   A magazine photo essay of one check-up at Craib Avenue, from the
   chair to the mirror. On desktop the section pins and the pictures
   travel sideways as you scroll, each at its own size and height, with
   a caption in Fraunces italic and a running page count in the corner
   ("3 of 8"); on phones the pictures simply follow one another down
   the page. The photographs are free stock (Pexels) standing in for
   the practice's own until it sends them.
   ================================================================== */

import { useRef } from "react";
import Photo from "@/components/ui/media/Photo";
import { gsap, ScrollTrigger, useGsap } from "@/components/ui/motion/motion";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const SHOTS = [
  { src: "/photos/two-at-chair.jpg", alt: "The dentist and her assistant at the chair with a patient", pos: "50% 40%", cap: "The chair, the light and two pairs of hands.", w: "lg:w-[34rem]", h: "lg:h-[24rem]", y: "lg:mt-0" },
  { src: "/photos/look-up.jpg", alt: "A patient looking up from the chair while the dentist works", pos: "50% 30%", cap: "A minute to settle before anything starts.", w: "lg:w-[22rem]", h: "lg:h-[30rem]", y: "lg:mt-16" },
  { src: "/photos/exam.jpg", alt: "The dentist examining a patient's teeth", pos: "55% 40%", cap: "Every tooth checked, one by one.", w: "lg:w-[30rem]", h: "lg:h-[20rem]", y: "lg:mt-36" },
  { src: "/photos/probe.jpg", alt: "The dentist checking a tooth with a probe and mirror", pos: "45% 40%", cap: "A look along the gum line, where trouble often starts first.", w: "lg:w-[28rem]", h: "lg:h-[19rem]", y: "lg:mt-6" },
  { src: "/photos/tools.jpg", alt: "The dentist and assistant working together on a patient", pos: "50% 30%", cap: "If something needs doing, you hear what and why first.", w: "lg:w-[22rem]", h: "lg:h-[31rem]", y: "lg:mt-20" },
  { src: "/photos/blue-light.jpg", alt: "A curing light setting a filling", pos: "50% 30%", cap: "A filling set with a blue light, in the colour of the tooth.", w: "lg:w-[22rem]", h: "lg:h-[28rem]", y: "lg:mt-2" },
  { src: "/photos/mirror-wide.jpg", alt: "A patient looking at his smile in a hand mirror", pos: "50% 40%", cap: "Then the mirror, so you can see it too.", w: "lg:w-[34rem]", h: "lg:h-[22rem]", y: "lg:mt-28" },
  { src: "/photos/mirror.jpg", alt: "A patient smiling into a hand mirror held by the dentist", pos: "40% 40%", cap: "And the next check-up, booked before you leave.", w: "lg:w-[30rem]", h: "lg:h-[21rem]", y: "lg:mt-10" },
];

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function PhotoEssay() {
  const ref = useRef<HTMLElement | null>(null);
  useGsap(ref, (root) => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (min-height: 640px)", () => {
      const track = root.querySelector<HTMLElement>("[data-track]")!;
      const count = root.querySelector<HTMLElement>("[data-count]");
      let pin: ScrollTrigger | undefined;
      const f1 = requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          const dist = () => track.scrollWidth - window.innerWidth + 64;
          const tw = gsap.to(track, {
            x: () => -dist(),
            ease: "none",
            scrollTrigger: {
              trigger: root,
              start: "top top",
              end: () => `+=${dist()}`,
              pin: true,
              scrub: 0.8,
              invalidateOnRefresh: true,
              onUpdate: (st) => {
                if (count) count.textContent = `${Math.min(SHOTS.length, Math.floor(st.progress * SHOTS.length) + 1)} of ${SHOTS.length}`;
              },
            },
          });
          pin = tw.scrollTrigger;
          root.querySelectorAll<HTMLElement>("[data-shot] img").forEach((img) =>
            gsap.fromTo(img, { xPercent: -8 }, { xPercent: 8, ease: "none", scrollTrigger: { trigger: img, containerAnimation: tw, start: "left right", end: "right left", scrub: true } }),
          );
          ScrollTrigger.refresh();
        }),
      );
      return () => {
        cancelAnimationFrame(f1);
        pin?.kill();
      };
    });
    return () => mm.revert();
  });

  return (
    <section ref={ref} id="essay" aria-labelledby="essay-h" className="overflow-hidden py-[clamp(4rem,8vw,6rem)] lg:flex lg:h-svh lg:flex-col lg:justify-center lg:py-0">
      <div className="wrap flex items-end justify-between gap-6">
        <h2 id="essay-h" className="text-[clamp(2.2rem,4.6vw,4rem)] font-normal tracking-[-0.03em]">
          A check-up, in eight pictures
        </h2>
        <p data-count aria-hidden="true" className="hidden text-[18px] text-muted tnum lg:block">
          1 of {SHOTS.length}
        </p>
      </div>
      <ol data-track className="wrap mt-10 grid gap-12 lg:mt-8 lg:flex lg:w-max lg:max-w-none lg:items-start lg:gap-14">
        {SHOTS.map((s) => (
          <li key={s.src} data-shot className={`lg:shrink-0 ${s.w} ${s.y}`}>
            <Photo src={s.src} alt={s.alt} position={s.pos} reveal={false} rounded={false} className={`aspect-[4/3] rounded-[16px] lg:aspect-auto ${s.h}`} sizes="(min-width:1024px) 34rem, 100vw" />
            <p className="f-head mt-4 max-w-[26rem] text-[clamp(1.15rem,1.5vw,1.35rem)] italic leading-[1.35]">{s.cap}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
