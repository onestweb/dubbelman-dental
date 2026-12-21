/* Home page: the sections in order (components/home/<name>/), then the
   booking letter (#book), the envelope with address, hours and map
   (#find-us) and the common questions. Navbar, footer, assistant and
   smooth scrolling come from app/layout.tsx. */

import BookingBand from "@/components/home/booking/BookingBand";
import Dentist from "@/components/home/dentist/Dentist";
import FirstVisit from "@/components/home/firstvisit/FirstVisit";
import Hero from "@/components/home/hero/Hero";
import Practice from "@/components/home/practice/Practice";
import Reviews from "@/components/home/reviews/Reviews";
import Services from "@/components/home/services/Services";
import Why from "@/components/home/why/Why";
import Envelope from "@/components/visit/Envelope";
import LetterForm from "@/components/visit/LetterForm";
import LettersPage from "@/components/visit/LettersPage";
import { HOME_FAQ } from "@/lib/content";
import BeforeAfter from "@/components/samples/BeforeAfter";

export default function Home() {
  return (
    <>
      <Hero />
      <Practice />
      <Services />
      <BeforeAfter />
      <Dentist />
      <Why />
      <FirstVisit />
      <Reviews />
      <LetterForm />
      <Envelope />
      <LettersPage id="questions" title="Common questions" items={HOME_FAQ} />
      <BookingBand />
    </>
  );
}
