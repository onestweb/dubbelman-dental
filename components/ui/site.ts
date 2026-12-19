/* ==================================================================
   SITE (shared content for the whole site)
   ------------------------------------------------------------------
   The one place for the practice's name, contact details, hours and
   links. The navbar, footer, assistant, WhatsApp hand-off, contact
   page and metadata all read from here.

   TO CONFIRM before launch (search the code for CONFIRM):
     - WhatsApp number (the landline is used as a stand-in for the demo)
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
  tagline: "Riebeeckstad's family dentist, rated 4.8 on Google.",
  description: "Dubbelman Dental, 81 Craib Avenue, Riebeeckstad, Welkom. Family dentistry rated 4.8 on Google: check-ups, fillings, crowns, whitening and more. Call 057 388 3333.",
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
    number: "27573883333", // CONFIRM: demo uses the practice number; swap for its WhatsApp number
    message: "Hi Dubbelman Dental, I have a question.",
  },
  /** Demo hours: typical practice hours until the practice confirms. CONFIRM */
  hours: [
    {days: "Mon-Fri", open: "08:00", close: "17:00"},
    {days: "Sat", closed: true},
    {days: "Sun", closed: true},
  ] as { days: string; open?: string; close?: string; closed?: boolean }[],
  holidays: "Closed on public holidays. For emergencies, call and follow the message.", // CONFIRM
  dentist: {
    name: "Dr Dubbelman", // CONFIRM full name
    title: "Dentist, BDS", // CONFIRM qualification
  },
  credit: { label: "Website by onestweb", href: "https://onestweb.co.za" },
};

/* ==================================================================
   2. LINKS
   ================================================================== */

export const NAV_LINKS = [
  { label: "The practice", href: "/practice" },
  { label: "Treatments A–Z", href: "/a-z" },
  { label: "Visit Craib Ave", href: "/visit" },
] as const;

export const FOOTER_LINKS: { label: string; href: string }[] = [
  { label: "Home", href: "/" },
  ...NAV_LINKS,
  { label: "A check-up in pictures", href: "/practice#essay" },
  { label: "Write us a line", href: "/visit#book" },
  { label: "Hours and map", href: "/visit#find-us" },
  { label: "Privacy", href: "/privacy" },
];

export const whatsappHref = (text: string = SITE.whatsapp.message) =>
  `https://wa.me/${SITE.whatsapp.number}?text=${encodeURIComponent(text)}`;
