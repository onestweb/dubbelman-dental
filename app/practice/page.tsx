/* The practice: a check-up told in pictures, and who you'll meet at
   Craib Avenue. Sections live in components/practice/ and inner/. */

import type { Metadata } from "next";
import BookingBand from "@/components/home/booking/BookingBand";
import CircleHero from "@/components/inner/CircleHero";
import Introductions from "@/components/practice/Introductions";
import PhotoEssay from "@/components/practice/PhotoEssay";

export const metadata: Metadata = {
  title: "The practice",
  description: "Dubbelman Dental on Craib Avenue, Riebeeckstad: who you'll meet, what a check-up looks like, and why families rate it 4.8 on Google.",
};

export default function PracticePage() {
  return (
    <>
      <CircleHero
        title="A family practice on Craib Avenue"
        text="Small enough to know your name, rated 4.8 by the families who come back. Here's what a visit looks like."
        photo={{ src: "/photos/two-at-chair.jpg", alt: "A dentist and assistant at the chair with a patient", pos: "50% 40%" }}
      />
      <Introductions />
      <PhotoEssay />
      <BookingBand />
    </>
  );
}
