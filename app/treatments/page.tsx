/* Treatments: the card file to browse, every treatment set out by
   group with a search, and the treatment questions. */

import type { Metadata } from "next";
import CardFile from "@/components/az/CardFile";
import Glossary from "@/components/az/Glossary";
import BookingBand from "@/components/home/booking/BookingBand";
import CircleHero from "@/components/inner/CircleHero";
import LettersPage from "@/components/visit/LettersPage";
import { TREATMENT_FAQ } from "@/lib/content";
import BeforeAfter from "@/components/samples/BeforeAfter";

export const metadata: Metadata = {
  title: "Treatments",
  description: "Dental treatments explained in everyday words by Dubbelman Dental, Riebeeckstad: what each one is, why it may be recommended and what to ask.",
};

export default function TreatmentsPage() {
  return (
    <>
      <CircleHero
        title="Treatments, in everyday words"
        text="Look up a word you heard in the chair, or search for what is bothering you."
        photo={{ src: "/photos/probe.jpg", alt: "A dentist checking a patient's tooth with a probe and mirror", pos: "45% 40%" }}
      />
      <CardFile />
      <BeforeAfter start={2} />
      <Glossary />
      <LettersPage id="treatment-letters" title="Questions about treatment" items={TREATMENT_FAQ} />
      <BookingBand title="Not sure what it is?" text="You don't need to know. Ask for an assessment, and the dentist will talk you through the options." />
    </>
  );
}
