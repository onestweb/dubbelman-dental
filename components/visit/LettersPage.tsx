"use client";

/* ==================================================================
   LETTERS PAGE (visit and a-z pages)
   ------------------------------------------------------------------
   <LettersPage id="..." title="..." items={[{ q, a }]} />

   Questions answered the way a magazine's letters page would: each
   question set as a reader's letter in Fraunces italic, the answer
   underneath in plain type beginning with the practice's name, in two
   columns on desktop like a printed page. Letters rise in turn as the
   page scrolls.
   ================================================================== */

import Reveal from "@/components/ui/reveal/Reveal";

type Props = { id: string; title: string; items: { q: string; a: string }[] };

export default function LettersPage({ id, title, items }: Props) {
  return (
    <Reveal id={id} labelledBy={`${id}-h`} className="py-[clamp(4rem,9vw,7rem)]">
      <div className="wrap">
        <h2 id={`${id}-h`} className="text-[clamp(2.2rem,4.6vw,4rem)] font-normal tracking-[-0.03em]">
          {title}
        </h2>
        <div className="mt-12 gap-14 md:columns-2">
          {items.map((x) => (
            <article data-up key={x.q} className="mb-12 break-inside-avoid">
              <h3 className="f-head text-[clamp(1.45rem,2.2vw,1.85rem)] font-normal italic leading-[1.25]">&ldquo;{x.q}&rdquo;</h3>
              <p className="mt-4 text-[17px]">
                <span className="font-semibold text-brand">Dubbelman Dental: </span>
                {x.a}
              </p>
            </article>
          ))}
        </div>
      </div>
    </Reveal>
  );
}
