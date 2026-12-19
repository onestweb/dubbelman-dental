/* Visit Craib Ave: the booking letter, the envelope with hours and map,
   and the booking questions. Sections live in components/visit/. */

import type { Metadata } from "next";
import CircleHero from "@/components/inner/CircleHero";
import Envelope from "@/components/visit/Envelope";
import LetterForm from "@/components/visit/LetterForm";
import LettersPage from "@/components/visit/LettersPage";
import Button from "@/components/buttons/Button";
import { SITE } from "@/components/ui/site";
import { CONTACT_FAQ, HOME_FAQ } from "@/lib/content";

export const metadata: Metadata = {
  title: "Visit Craib Avenue",
  description: `Book at ${SITE.name}, ${SITE.addressLine}. Write us a line on WhatsApp or call ${SITE.phone.display}.`,
};

const QUESTIONS = [...CONTACT_FAQ, ...HOME_FAQ.filter((h) => /pay|book in advance/i.test(h.q))];

export default function VisitPage() {
  return (
    <>
      <CircleHero
        title="Come and see us on Craib Avenue"
        text="Write us a line, call, or just come past. Reception confirms a time on WhatsApp or by phone."
        photo={{ src: "/photos/mirror-wide.jpg", alt: "A patient checking his smile in a hand mirror after a visit", pos: "50% 40%" }}
      >
        <div className="flex flex-wrap gap-3">
          <Button href="#book">Write us a line</Button>
          <Button href={`tel:${SITE.phone.tel}`} variant="ghost" arrow={false}>Call {SITE.phone.display}</Button>
        </div>
      </CircleHero>
      <LetterForm />
      <Envelope />
      <LettersPage id="questions" title="Letters about booking" items={QUESTIONS} />
    </>
  );
}
