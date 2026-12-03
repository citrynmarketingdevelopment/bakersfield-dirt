import type { Metadata } from "next";
import { company } from "@/lib/company";
import { siteOrigin, shareImage } from "@/lib/seo";
import Script from "next/script";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import "./globals.css";
import "@/styles/header.css";
import "@/styles/button.css";
import "@/styles/footer.css";
import "@/styles/site.css";
import "@/styles/quote.css";
import "@/styles/services.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  verification: { google: "PBfRXo7LyxsgInXZM9Sg2231B8e-Nr-qaZHfdrNiKQg" },
  title: { default: "Bakersfield Dirt | Dirt Delivery, Haul-Away & Aggregates", template: "%s | Bakersfield Dirt" },
  description: "Fill dirt, bulk aggregates and jobsite trucking for Bakersfield and Kern County. Arrange material delivery or haul excess dirt away.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org", "@type": "Organization", "@id": siteOrigin + "/#organization",
          name: company.name, url: siteOrigin, telephone: company.phone, email: company.email,
          areaServed: "Kern County, California", image: siteOrigin + shareImage,
        }).replace(/</g, "\\u003c") }} />
        <Header />
        <main id="main-content" tabIndex={-1}>{children}</main>
        <Footer />
        <Script id="google-tag-init">
          {`window.dataLayer = window.dataLayer || [];
            function gtag() { window.dataLayer.push(arguments); }
            gtag('js', new Date());`}
        </Script>
        <Script src="https://www.googletagmanager.com/gtm.js?id=GTM-55DB3VLH" />
      </body>
    </html>
  );
}
