import type { Metadata } from "next";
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
  metadataBase: new URL("https://bakersfielddirt.com"),
  verification: { google: "PBfRXo7LyxsgInXZM9Sg2231B8e-Nr-qaZHfdrNiKQg" },
  title: { default: "Bakersfield Dirt | Dirt Delivery, Haul-Away & Aggregates", template: "%s | Bakersfield Dirt" },
  description: "Fill dirt, bulk aggregates and jobsite trucking for Bakersfield and Kern County. Arrange material delivery or haul excess dirt away.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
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
