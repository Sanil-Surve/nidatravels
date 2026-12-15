import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import "./globals.css";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { BUSINESS_NAME } from "@/lib/whatsapp";

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-nunito",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${BUSINESS_NAME} | Car Rental in Khed, Maharashtra`,
  description:
    "Self-drive cars in Khed, Maharashtra with transparent daily pricing, doorstep delivery, and 24x7 roadside support. Book instantly on WhatsApp.",
  openGraph: {
    title: `${BUSINESS_NAME} | Car Rental in Khed, Maharashtra`,
    description:
      "Self-drive cars in Khed, Maharashtra with transparent daily pricing. Book instantly on WhatsApp.",
    type: "website",
    locale: "en_IN",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AutoRental",
  name: BUSINESS_NAME,
  description:
    "Self-drive car rental service in Khed, Maharashtra with transparent daily pricing and instant WhatsApp booking.",
  telephone: "+91-9970272093",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Jalal Shah Mohalla, Hanuman Tekari, Bhoste",
    addressLocality: "Khed",
    addressRegion: "MH",
    postalCode: "415709",
    addressCountry: "IN",
  },
  openingHours: "Mo-Su 08:00-22:00",
  priceRange: "₹1200 - ₹3200 / day",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={nunito.variable}>
      <body className="bg-brand-white font-sans text-brand-black antialiased">
        {children}
        <WhatsAppFloat />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
