import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/layout/SmoothScroll";
import CustomCursor from "@/components/layout/CustomCursor";
import PageLoader from "@/components/layout/PageLoader";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { SITE } from "@/lib/site";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-poppins",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#050505",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://addictionfitnessfactory.in"),
  title: {
    default: `${SITE.name} — ${SITE.tagline} | ${SITE.city}`,
    template: `%s · ${SITE.name}`,
  },
  description:
    "Addiction Fitness Factory is a premium gym in Sangrur, Punjab — imported equipment, elite trainers, cardio, strength, turf and a luxury training experience built for serious transformations.",
  keywords: [
    "premium gym Sangrur",
    "Addiction Fitness Factory",
    "luxury gym Punjab",
    "fitness Sangrur",
    "personal training Sangrur",
    "best gym in Sangrur",
  ],
  openGraph: {
    type: "website",
    siteName: SITE.name,
    title: `${SITE.name} — Premium Gym in Sangrur`,
    description:
      "Imported equipment. Elite coaches. A cinematic luxury training experience in Sangrur, Punjab.",
    images: [{ url: "/images/hero.jpg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} — Premium Gym in Sangrur`,
    description:
      "Imported equipment. Elite coaches. A cinematic luxury training experience in Sangrur, Punjab.",
    images: ["/images/hero.jpg"],
  },
  icons: {
    icon: "/favicon.svg",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={poppins.variable}>
      <body className="bg-bg text-ink">
        <PageLoader />
        <CustomCursor />
        <SmoothScroll>
          <Navbar />
          <main className="relative">{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
