import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import "./globals.css";
const manrope = localFont({
  src: "../../public/fonts/manrope-latin-variable.woff2",
  variable: "--font-manrope",
  display: "swap",
  weight: "200 800",
});
export const metadata: Metadata = {
  metadataBase: new URL("https://persevereprecision.com"),
  title: {
    default: "Persevere Precision — Software for the work that matters",
    template: "%s | Persevere Precision",
  },
  description:
    "Purposeful software for workforce management, healthcare practice operations, and AI automation. Explore Enterprise HRMS, CPMS, and custom AI workflows.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Persevere Precision",
    title: "Persevere Precision",
    description: "Precision software. For the work that matters.",
    url: "https://persevereprecision.com",
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Persevere Precision",
    description: "Precision software. For the work that matters.",
    images: ["/opengraph-image"],
  },
  icons: { icon: "/icon.svg", apple: "/apple-icon" },
};
export const viewport: Viewport = {
  themeColor: "#FFFFFF",
  width: "device-width",
  initialScale: 1,
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={manrope.variable}>
      {/* Extensions can add body attributes before React hydrates; descendants remain checked. */}
      <body suppressHydrationWarning>
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main-content">{children}</main>
        <SiteFooter />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Persevere Precision",
              url: "https://persevereprecision.com",
              logo: "https://persevereprecision.com/brand/pp-monogram.svg",
              description:
                "Software for workforce management, healthcare operations, and AI automation.",
            }),
          }}
        />
      </body>
    </html>
  );
}
