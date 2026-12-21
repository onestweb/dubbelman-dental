/* ==================================================================
   SITE (shared content for the whole site)
   ------------------------------------------------------------------
   The one place for the practice's name, contact details, hours and
   links. The navbar, footer, assistant, WhatsApp hand-off, contact
   page and metadata all read from here.

   TO CONFIRM before launch (search the code for CONFIRM):
     - WhatsApp number (onestweb's own number is used for the demo)
     - opening hours (typical practice hours are used for the demo)
     - email address, dentist's full name and qualifications
     - which treatments the practice offers (lib/content.ts)

   Sections in this file:
     1. BUSINESS
     2. LINKS
   ================================================================== */

/* ==================================================================
   1. BUSINESS
   ================================================================== */

export const SITE = {
  name: "Dubbelman Dental",
  short: "Dubbelman",
  tagline: "Your dental practice in Riebeeckstad.",
  description: "Dubbelman Dental, 81 Craib Avenue, Riebeeckstad, Welkom. See what a visit is like, read about the treatments in plain words and request an appointment. Call 057 388 3333.",
  url: "https://dubbelman.onestweb.co.za", // CONFIRM the final domain
  verified: false, // demo: keeps search engines out until the practice approves
  street: "81 Craib Avenue",
  streetLine2: "Riebeeckstad",
  town: "Welkom",
  province: "Free State",
  postal: "9459", // CONFIRM
  addressLine: "81 Craib Avenue, Riebeeckstad",
  maps: "https://www.google.com/maps/search/?api=1&query=81+Craib+Avenue,+Riebeeckstad,+Welkom",
  mapEmbed: "https://www.google.com/maps?q=81+Craib+Avenue,+Riebeeckstad,+Welkom&output=embed",
  landmark: "On Craib Avenue in Riebeeckstad", // CONFIRM
  phone: { display: "057 388 3333", tel: "+27573883333" }, // from the practice's Google listing
  email: "reception@dubbelmandental.co.za", // CONFIRM: demo address
  whatsapp: {
    number: "27672993797", // DEMO: onestweb's own number, so no message reaches the practice. CONFIRM the practice's before launch (was 27573883333)
    message: "Hi Dubbelman Dental, I have a question.",
  },
  /** Demo hours: typical practice hours until the practice confirms. CONFIRM */
  hours: [
    {days: "Mon-Fri", open: "08:00", close: "17:00"},
    {days: "Sat", closed: true},
    {days: "Sun", closed: true},
  ] as { days: string; open?: string; close?: string; closed?: boolean }[],
  holidays: "Please call to check public holiday hours.", // CONFIRM
  dentist: {
    name: "Dr Dubbelman", // CONFIRM full name
    title: "Dentist", // CONFIRM: add the exact qualification and HPCSA registration
  },
  credit: { label: "Website by onestweb", href: "https://onestweb.co.za" },
};

/* ==================================================================
   2. LINKS
   ================================================================== */

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Treatments", href: "/treatments" },
] as const;

/** The one main action, in the navbar, the phone menu and the pages. */
export const CTA = { label: "Book Appointment", href: "/#book" } as const;

export const FOOTER_LINKS: { label: string; href: string }[] = [
  ...NAV_LINKS,
  { label: "A check-up in pictures", href: "/about#essay" },
  { label: "Hours and map", href: "/#find-us" },
  CTA,
  { label: "Privacy", href: "/privacy" },
];

export const whatsappHref = (text: string = SITE.whatsapp.message) =>
  `https://wa.me/${SITE.whatsapp.number}?text=${encodeURIComponent(text)}`;
