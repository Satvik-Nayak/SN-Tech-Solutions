import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { companyConfig } from "@/config/company";
import { defaultTheme, themeBootstrap } from "@/config/themes";
import { ThemeProvider } from "@/components/ui/theme-provider";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space", display: "swap" });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://sntechsolutions.in";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${companyConfig.name} | ${companyConfig.tagline}`,
    template: `%s | ${companyConfig.name}`,
  },
  description: companyConfig.description,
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
    title: `${companyConfig.name} | Smart Technology Solutions`,
    description: companyConfig.description,
    ...(process.env.NEXT_PUBLIC_GITHUB_PAGES === "1" && {
      images: [companyConfig.bannerPath],
    }),
    siteName: companyConfig.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `${companyConfig.name} | ${companyConfig.tagline}`,
    description: companyConfig.description,
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: companyConfig.name,
    url: siteUrl,
    email: companyConfig.email,
    telephone: companyConfig.phone,
    foundingDate: companyConfig.founded,
    founder: { "@type": "Person", name: companyConfig.founder.name },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Ankola",
      addressRegion: "Karnataka",
      addressCountry: "IN",
    },
    areaServed: companyConfig.serviceCoverage,
    description: companyConfig.description,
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
      </body>
    </html>
  );
}
