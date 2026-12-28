import type { Metadata } from "next";
import { WebsiteAnalytics } from "@/components/website-analytics";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { companyConfig } from "@/config/company";
import { defaultTheme, themeBootstrap } from "@/config/themes";
import { ThemeProvider } from "@/components/ui/theme-provider";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space", display: "swap" });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://sntechsolutions.in";

const socialTitle = "SN Tech Solutions | IT Services, CCTV & Web Development in Ankola";
const socialDescription = "SN Tech Solutions provides CCTV installation, computer sales and service, networking, website development, software solutions and IT maintenance in Ankola and Uttara Kannada.";
const socialImage = {
  url: new URL("/images/sntech-social-preview.jpg", siteUrl).href,
  width: 1024,
  height: 512,
  type: "image/jpeg",
  alt: "SN Tech Solutions — Your IT Solution Partner. Sales, Service & Support.",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: socialTitle,
    template: `%s | ${companyConfig.name}`,
  },
  description: socialDescription,
  keywords: [
    "SN Tech Solutions",
    "SN Tech Solutions Ankola",
    "Satvik Nayak SN Tech Solutions",
    "Software Development Karnataka",
    "CCTV Security Systems Uttara Kannada",
    "IT Infrastructure Networking India",
    "Biometric Attendance Systems",
    "Computer Hardware Annual Maintenance Contracts",
  ],
  alternates: { canonical: siteUrl },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    title: socialTitle,
    description: socialDescription,
    images: [socialImage],
    siteName: companyConfig.name,
  },
  twitter: {
    card: "summary_large_image",
    title: socialTitle,
    description: socialDescription,
    images: [{ url: socialImage.url, alt: socialImage.alt }],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": new URL("/#business", siteUrl).href,
    name: companyConfig.name,
    url: siteUrl,
    email: companyConfig.email,
    telephone: [companyConfig.alternatePhone, companyConfig.phone],
    logo: new URL(companyConfig.emblemPath, siteUrl).href,
    image: socialImage.url,
    foundingDate: companyConfig.founded,
    founder: { "@type": "Person", name: companyConfig.founder.name },
    address: {
      "@type": "PostalAddress",
      streetAddress: "Mogta",
      addressLocality: "Ankola",
      postalCode: "581344",
      addressRegion: "Karnataka",
      addressCountry: "IN",
    },
    areaServed: [
      { "@type": "AdministrativeArea", name: "Uttara Kannada, Karnataka, India" },
      { "@type": "Country", name: "India" },
    ],
    description: socialDescription,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "IT, security and software services",
      itemListElement: companyConfig.servicesCatalogue.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.title,
          description: service.description,
          areaServed: service.category === "infrastructure" || service.id === "industry-cctv-security" || service.id === "industry-networking-server" ? "Uttara Kannada, Karnataka, India" : companyConfig.serviceCoverage,
        },
      })),
    },
  };

  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} dark`}
      data-theme={defaultTheme}
      suppressHydrationWarning
    >
      <body className="min-h-screen transition-colors duration-300">
        <script dangerouslySetInnerHTML={{ __html: themeBootstrap }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <ThemeProvider>{children}</ThemeProvider>
        <WebsiteAnalytics />
      </body>
    </html>
  );
}
