/* Home page: the sections in order (components/home/<name>/).
   The rating comes early, because 4.8 is what Riebeeckstad knows the
   practice for; the hours, map and questions live on /visit.
   Navbar, footer, assistant and smooth scrolling come from app/layout.tsx. */

import BookingBand from "@/components/home/booking/BookingBand";
import Dentist from "@/components/home/dentist/Dentist";
import FirstVisit from "@/components/home/firstvisit/FirstVisit";
import Hero from "@/components/home/hero/Hero";
import Practice from "@/components/home/practice/Practice";
import Reviews from "@/components/home/reviews/Reviews";
import Services from "@/components/home/services/Services";
import Why from "@/components/home/why/Why";

export default function Home() {
  return (
    <>
      <Hero />
      <Practice />
      <Reviews />
      <Services />
      <Dentist />
      <Why />
      <FirstVisit />
      <BookingBand />
    </>
  );
}
