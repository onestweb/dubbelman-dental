/* About Us: how a visit goes, who you will meet, and a visit in pictures. */

import type { Metadata } from "next";
import Approach from "@/components/about/Approach";
import BookingBand from "@/components/home/booking/BookingBand";
import CircleHero from "@/components/inner/CircleHero";
import Introductions from "@/components/practice/Introductions";
import VisitBook from "@/components/practice/VisitBook";
import Team from "@/components/samples/Team";

export const metadata: Metadata = {
  title: "About Us",
  description: "Dubbelman Dental, a dental practice at 81 Craib Avenue, Riebeeckstad. How a visit goes, who you will meet and what a check-up looks like.",
};

export default function AboutPage() {
  return (
    <>
      <CircleHero
        title="A dental practice on Craib Avenue"
        text="How we like a visit to go, who you will meet, and a check-up told in pictures."
        photo={{ src: "/photos/two-at-chair.jpg", alt: "A dentist and assistant at the chair with a patient", pos: "50% 40%" }}
      />
      <Approach />
      <Introductions />
      <Team />
      <VisitBook />
      <BookingBand />
    </>
  );
}
