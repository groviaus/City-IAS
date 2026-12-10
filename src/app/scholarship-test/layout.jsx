import { Plus_Jakarta_Sans } from "next/font/google";
import "./scholarship.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const metadata = {
  title:
    "Lukmaan IAS × City IAS Academy | Scholarship Test — RCA Programme 2028–29",
  description:
    "Appear for the Lukmaan IAS × City IAS Academy Scholarship Test on Sunday, 10 January 2027 (Aligarh, Delhi, Lucknow). Top 30 rank-holders win 100% free seats in the GS Foundation Residential Coaching Programme at Aligarh.",
  keywords: [
    "Lukmaan IAS City IAS Academy",
    "RCA Programme 2028-29",
    "IAS Scholarship Test Aligarh",
    "UPSC GS Foundation Aligarh",
    "Free IAS Coaching Scholarship Test",
    "City IAS Academy Scholarship Test",
    "Lukmaan IAS Aligarh",
  ],
  openGraph: {
    title:
      "Lukmaan IAS × City IAS Academy | Scholarship Test (30 Completely Free Seats)",
    description:
      "Scholarship Test on 10 January 2027 across Aligarh, Delhi & Lucknow. Top 30 rank-holders study completely free in the GS Foundation RCA Programme 2028–29.",
    url: "https://www.cityiasacademy.com/scholarship-test",
    siteName: "City IAS Academy × Lukmaan IAS",
    images: [
      {
        url: "https://www.cityiasacademy.com/CityIASLOGO.png",
        width: 1200,
        height: 630,
        alt: "Lukmaan IAS in association with City IAS Academy — Scholarship Test",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  alternates: {
    canonical: "https://www.cityiasacademy.com/scholarship-test",
  },
};

export default function ScholarshipTestLayout({ children }) {
  return (
    <div className={`${plusJakartaSans.variable} scholarship-root`}>
      {children}
    </div>
  );
}
