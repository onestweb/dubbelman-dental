/* Treatments A–Z: the treatments as a searchable dictionary, then the
   treatment questions as a letters page. Sections live in components/az/. */

import type { Metadata } from "next";
import CardFile from "@/components/az/CardFile";
import Glossary from "@/components/az/Glossary";
import BookingBand from "@/components/home/booking/BookingBand";
import CircleHero from "@/components/inner/CircleHero";
import LettersPage from "@/components/visit/LettersPage";
import { TREATMENT_FAQ } from "@/lib/content";

export const metadata: Metadata = {
  title: "Treatments A–Z",
  description: "Check-ups, cleaning, gum care, fillings, crowns, root canals, whitening, extractions, dentures and children's dentistry at Dubbelman Dental, explained A to Z.",
};

export default function AZPage() {
  return (
    <>
      <CircleHero
        title="Every treatment, A to Z"
        text="Look up a word you heard in the chair, or search for the thing that's bothering you. Plain answers, and how long each one takes."
        photo={{ src: "/photos/probe.jpg", alt: "A dentist checking a patient's tooth with a probe and mirror", pos: "45% 40%" }}
      />
      <CardFile />
      <Glossary />
      <LettersPage id="treatment-letters" title="You asked" items={TREATMENT_FAQ} />
      <BookingBand />
    </>
  );
}
