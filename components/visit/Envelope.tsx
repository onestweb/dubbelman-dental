"use client";

/* ==================================================================
   FIND US (visit page)
   ------------------------------------------------------------------
   <Envelope />  id="find-us"

   The address written as the front of an envelope: Fraunces lines
   for the address, and in the top corner a round "stamp" (the circle
   again) that says whether the practice is open right now and turns
   slowly. Beside it, the hours as a short list and the map in a
   circle that opens into a rounded rectangle as it scrolls in.

   TO CONFIRM: hours (demo values in SITE.hours).
   ================================================================== */

import { useRef } from "react";
import Button from "@/components/buttons/Button";
import { gsap, useGsap } from "@/components/ui/motion/motion";
import { useOpenState } from "@/components/ui/openstatus/useOpenState";
import { SITE } from "@/components/ui/site";
import { WEEK } from "@/lib/hours";

export default function Envelope() {
  const ref = useRef<HTMLElement | null>(null);
  const open = useOpenState();
  useGsap(ref, (root) => {
    gsap.fromTo(root.querySelector("[data-map]"), { clipPath: "circle(22% at 50% 50%)" }, { clipPath: "circle(80% at 50% 50%)", ease: "none", scrollTrigger: { trigger: root.querySelector("[data-map]"), start: "top 90%", end: "top 30%", scrub: 0.6 } });
    gsap.to(root.querySelector("[data-stamp]"), { rotate: 360, duration: 40, repeat: -1, ease: "none" });
  });

  return (
    <section ref={ref} id="find-us" aria-labelledby="find-h" className="bg-header-background py-[clamp(4rem,9vw,7rem)] text-white">
      <div className="wrap grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div className="relative rounded-card bg-[#f5f1e8] p-8 pt-40 text-foreground sm:p-12 sm:pt-48">
          <h2 id="find-h" className="sr-only">
            Find us
          </h2>
          <div className="absolute right-6 top-6 grid size-28 place-items-center sm:right-10 sm:top-10 sm:size-32">
            <svg data-stamp viewBox="0 0 100 100" className="absolute inset-0" aria-hidden="true">
              <defs>
                <path id="stamp-path" d="M50 50 m-40 0 a40 40 0 1 1 80 0 a40 40 0 1 1 -80 0" />
              </defs>
              <circle cx="50" cy="50" r="48" fill="none" stroke="var(--brand)" strokeWidth="2" strokeDasharray="3 3" />
              <text /* taste-skill-ignore: lettering round a drawn stamp, not a label */ className="fill-brand text-[9.5px] font-semibold tracking-[0.2em]">
                <textPath href="#stamp-path">RIEBEECKSTAD · WELKOM · RIEBEECKSTAD ·</textPath>
              </text>
            </svg>
            <span className={`relative grid size-14 place-items-center rounded-full text-center text-[12px] font-semibold leading-tight sm:size-16 ${open?.open ? "bg-brand text-white" : "bg-surface text-foreground"}`}>{open ? (open.open ? "Open now" : "Closed now") : ""}</span>
          </div>
          <p className="text-[16px] text-muted">To</p>
          <address className="f-head mt-3 text-[clamp(1.8rem,3.4vw,2.8rem)] not-italic leading-[1.15]">
            Dubbelman Dental
            <br />
            {SITE.street}
            <br />
            {SITE.streetLine2}
            <br />
            {SITE.town}, {SITE.province}
          </address>
          {open && <p className="mt-8 text-[17px]">{open.line}.</p>}
          <a href={`tel:${SITE.phone.tel}`} className="f-head mt-2 block py-1 text-[clamp(1.8rem,3vw,2.5rem)] text-brand">
            {SITE.phone.display}
          </a>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={SITE.maps} external>
              Directions
            </Button>
            <Button href={`mailto:${SITE.email}`} variant="light" arrow={false}>
              Email
            </Button>
          </div>
        </div>
        <div className="grid content-between gap-10">
          <dl className="grid gap-1">
            {WEEK.map((d, i) => (
              <div key={d.day} className={`grid grid-cols-[1fr_auto] gap-4 rounded-[10px] px-4 py-2.5 ${open?.today === i ? "bg-white/12" : ""}`}>
                <dt className="f-head text-[19px]">{d.day}</dt>
                <dd className="tnum text-[17px] text-white/85">{d.closed ? "Closed" : `${d.open} to ${d.close}`}</dd>
              </div>
            ))}
          </dl>
          <div data-map className="aspect-[4/3] overflow-hidden rounded-card bg-white/10">
            <iframe title={`Map showing ${SITE.name}`} src={SITE.mapEmbed} loading="lazy" className="size-full border-0" referrerPolicy="no-referrer-when-downgrade" />
          </div>
        </div>
      </div>
    </section>
  );
}
