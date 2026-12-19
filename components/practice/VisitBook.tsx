"use client";

/* ==================================================================
   A VISIT, PAGE BY PAGE  (/practice)
   ------------------------------------------------------------------
   <VisitBook />  id="essay"

   An open photo book (after Framer "Folio Flow" and "Digital
   Storybook"). A visit to the practice in eight photographs, two to a
   spread on wide screens and one to a page on phones, each with a
   short handwritten-feeling caption on cream paper. Turning on (the
   arrows, a swipe, arrow keys, or a tap on the right-hand page) lifts
   the page from its spine edge and lays it over to the left; the
   pages already read pile up on that side. Reduced motion: the
   spread simply changes.

   The photographs and captions are the same as the photo essay they
   replace. Demo photographs (Pexels) until the practice sends its own.

   Sections in this file:
     1. CONTENT
     2. SECTION
   ================================================================== */

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { gsap, useGsap } from "@/components/ui/motion/motion";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const TITLE = "A check-up, in eight pictures";
const PAGES = [
  { src: "/photos/two-at-chair.jpg", alt: "The dentist and her assistant at the chair with a patient", pos: "50% 40%", cap: "The chair, the light and two pairs of hands." },
  { src: "/photos/look-up.jpg", alt: "A patient looking up from the chair while the dentist works", pos: "50% 30%", cap: "A minute to settle before anything starts." },
  { src: "/photos/exam.jpg", alt: "The dentist examining a patient's teeth", pos: "55% 40%", cap: "Every tooth checked, one by one." },
  { src: "/photos/probe.jpg", alt: "The dentist checking a tooth with a probe and mirror", pos: "45% 40%", cap: "A look along the gum line, where trouble often starts first." },
  { src: "/photos/tools.jpg", alt: "The dentist and assistant working together on a patient", pos: "50% 30%", cap: "If something needs doing, you hear what and why first." },
  { src: "/photos/blue-light.jpg", alt: "A curing light setting a filling", pos: "50% 30%", cap: "A filling set with a blue light, in the colour of the tooth." },
  { src: "/photos/mirror-wide.jpg", alt: "A patient looking at his smile in a hand mirror", pos: "50% 40%", cap: "Then the mirror, so you can see it too." },
  { src: "/photos/mirror.jpg", alt: "A patient smiling into a hand mirror held by the dentist", pos: "40% 40%", cap: "And the next check-up, booked before you leave." },
];
type P = (typeof PAGES)[number];

/* ==================================================================
   2. SECTION
   ================================================================== */
function Page({ p, side }: { p?: P; side: "l" | "r" }) {
  if (!p) return <div className={`size-full bg-[#f3efe4] ${side === "l" ? "rounded-l-[14px]" : "rounded-r-[14px]"}`} />;
  return (
    <figure className={`flex size-full flex-col bg-[#f6f2e8] p-[6%] ${side === "l" ? "rounded-l-[14px]" : "rounded-r-[14px]"}`}>
      <div className="relative flex-1 overflow-hidden rounded-[6px]">
        <Image src={p.src} alt={p.alt} fill sizes="(min-width:768px) 30vw, 80vw" className="object-cover" style={{ objectPosition: p.pos }} />
      </div>
      <figcaption className="pt-4 text-[clamp(1rem,1.6vw,1.25rem)] italic leading-snug text-foreground">{p.cap}</figcaption>
    </figure>
  );
}

export default function VisitBook() {
  const ref = useRef<HTMLElement | null>(null);
  const leaf = useRef<HTMLDivElement | null>(null);
  const [per, setPer] = useState(2);
  const [at, setAt] = useState(0); // index of the first page on show
  const [turn, setTurn] = useState<null | 1 | -1>(null);
  const touch = useRef(0);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const set = () => { setPer(mq.matches ? 2 : 1); setAt(0); };
    set(); mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  }, []);

  useGsap(ref, (root) => {
    gsap.from(root.querySelector("[data-book]"), { rotateX: 35, y: 60, autoAlpha: 0, duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: root, start: "top 70%", once: true } });
    gsap.from(root.querySelectorAll("[data-up]"), { autoAlpha: 0, y: 24, duration: 1, stagger: 0.08, ease: "power3.out", scrollTrigger: { trigger: root, start: "top 75%", once: true } });
  });

  const flip = (d: 1 | -1) => {
    const next = at + d * per;
    if (turn || next < 0 || next >= PAGES.length) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !leaf.current) { setAt(next); return; }
    setTurn(d);
  };

  // The lifted page turns over its spine, then the spread changes underneath
  useEffect(() => {
    if (!turn || !leaf.current) return;
    const tw = gsap.fromTo(leaf.current, { rotateY: turn === 1 ? 0 : -180 }, { rotateY: turn === 1 ? -180 : 0, duration: 0.9, ease: "power2.inOut", onComplete: () => { setAt((a) => a + turn * per); setTurn(null); } });
    return () => { tw.kill(); };
  }, [turn, per]);

  const shown = PAGES.slice(at, at + per);
  // Pages the turning leaf carries: front = page leaving, back = page arriving
  const front = turn === 1 ? PAGES[at + per - 1] : PAGES[at - 1];
  const back = turn === 1 ? PAGES[at + per] : PAGES[at];
  const under = turn === 1 ? PAGES.slice(at + per, at + 2 * per) : PAGES.slice(at - per, at);
  const left = per === 2 ? (turn === -1 ? under[0] : shown[0]) : undefined;
  const right = per === 2 ? (turn === 1 ? under[1] : shown[1]) : turn ? under[0] : shown[0];

  return (
    <section ref={ref} id="essay" aria-labelledby="essay-h" className="overflow-x-clip bg-header-background py-section text-white">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 id="essay-h" data-up className="text-[clamp(2.2rem,4.6vw,4rem)] font-normal tracking-[-0.03em]">{TITLE}</h2>
          <p data-up className="text-[16px] text-white/75" aria-live="polite">
            Page {at + 1}{per === 2 && at + 2 <= PAGES.length ? `–${at + 2}` : ""} of {PAGES.length}
          </p>
        </div>

        <div className="mt-12 [perspective:2200px]">
          <div
            data-book
            tabIndex={0}
            aria-label="Photo book, use the arrow keys to turn the pages"
            onKeyDown={(e) => { if (e.key === "ArrowRight") flip(1); if (e.key === "ArrowLeft") flip(-1); }}
            onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
            onTouchEnd={(e) => { const d = e.changedTouches[0].clientX - touch.current; if (Math.abs(d) > 40) flip(d < 0 ? 1 : -1); }}
            className="relative mx-auto grid aspect-[3/4] max-w-[26rem] outline-none [transform-style:preserve-3d] focus-visible:ring-2 focus-visible:ring-white md:aspect-[3/2] md:max-w-[60rem] md:grid-cols-2"
          >
            {per === 2 && <div className="relative"><Page p={left} side="l" /></div>}
            <button type="button" onClick={() => flip(1)} aria-label="Turn the page" className="relative block text-left">
              <Page p={right} side="r" />
            </button>
            {per === 2 && <span aria-hidden className="pointer-events-none absolute inset-y-0 left-1/2 w-3 -translate-x-1/2 bg-black/15" />}

            {turn && (
              <div ref={leaf} className={`absolute inset-y-0 right-0 [transform-style:preserve-3d] ${per === 2 ? "w-1/2 origin-left" : "w-full origin-left"}`}>
                <div className="absolute inset-0 [backface-visibility:hidden]"><Page p={front} side="r" /></div>
                <div className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)]"><Page p={back} side="l" /></div>
              </div>
            )}
          </div>
        </div>

        <div className="mt-8 flex justify-center gap-3">
          <button type="button" onClick={() => flip(-1)} disabled={at === 0} aria-label="Previous page" className="grid size-12 place-items-center rounded-full bg-white/10 text-[20px] transition-opacity hover:bg-white/20 disabled:opacity-40">←</button>
          <button type="button" onClick={() => flip(1)} disabled={at + per >= PAGES.length} aria-label="Next page" className="grid size-12 place-items-center rounded-full bg-white text-[20px] text-header-background transition-opacity disabled:opacity-40">→</button>
        </div>
      </div>
    </section>
  );
}
