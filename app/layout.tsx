import type { Metadata, Viewport } from "next";
import { Fraunces, Karla } from "next/font/google";
import Footer from "@/components/ui/footer/Footer";
import Assistant from "@/components/ui/assistant/Assistant";
import HashSettle from "@/components/ui/motion/HashSettle";
import { SmoothScroll } from "@/components/ui/motion/motion";
import Navbar from "@/components/ui/navbar/Navbar";
import { SITE } from "@/components/ui/site";
import "./globals.css";

// Fraunces: a warm, slightly old-fashioned serif for a family name. Karla: a calm grotesque that keeps the reading easy.
const headingFont = Fraunces({ variable: "--font-heading-face", subsets: ["latin"], weight: ["400", "500", "600"], style: ["normal", "italic"], display: "swap" });
const bodyFont = Karla({ variable: "--font-body-face", subsets: ["latin"], weight: ["400", "500", "600"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.name} | Dentist in Riebeeckstad, Welkom`, template: `%s | ${SITE.name}` },
  description: SITE.description,
  robots: SITE.verified ? undefined : { index: false, follow: false },
  openGraph: { type: "website", locale: "en_ZA", siteName: SITE.name, title: `${SITE.name}: ${SITE.tagline}`, description: SITE.description, images: ["/photos/mirror.jpg"] },
};

export const viewport: Viewport = { themeColor: "#2f4a4f" };

/* Every page: smooth scroll, navbar, the page in <main>, footer and the
   "Ask us anything" assistant (which carries the WhatsApp hand-off). */
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-ZA" className={`${headingFont.variable} ${bodyFont.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-control focus:bg-brand focus:px-5 focus:py-3 focus:text-white">
          Skip to content
        </a>
        <SmoothScroll />
        <HashSettle />
        <Navbar />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <Assistant />
      </body>
    </html>
  );
}
