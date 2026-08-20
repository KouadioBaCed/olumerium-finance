import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { COMPANY } from "@/data/company";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const siteUrl = "https://www.olumeriumfinance.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "OLUMERIUM FINANCE | Financer les ambitions. Accélérer la croissance.",
    template: "%s | Olumerium Finance",
  },
  description:
    "OLUMERIUM FINANCE est la branche financière du Groupe OLUMERIUM. Nous proposons des solutions financières innovantes et responsables pour accompagner les entreprises, les institutions et les projets structurants en Afrique.",
  keywords: [
    "Olumerium Finance",
    "banque d'affaires Afrique",
    "financement de projets",
    "capital-investissement",
    "conseil financier Côte d'Ivoire",
    "gestion d'actifs Afrique",
    "levée de fonds",
    "finance durable Afrique",
  ],
  authors: [{ name: "Olumerium Finance" }],
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: siteUrl,
    siteName: "Olumerium Finance",
    title: "OLUMERIUM FINANCE | Financer les ambitions. Accélérer la croissance.",
    description:
      "La branche financière du Groupe OLUMERIUM. Solutions financières innovantes et responsables pour les entreprises, institutions et projets structurants en Afrique.",
    images: [
      {
        url: "/logo/olumerium_logo_normal.png",
        width: 1200,
        height: 1200,
        alt: "Olumerium Finance",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "OLUMERIUM FINANCE | Financer les ambitions. Accélérer la croissance.",
    description:
      "La branche financière du Groupe OLUMERIUM, engagée dans le financement de l'Afrique de demain.",
    images: ["/logo/olumerium_logo_normal.png"],
  },
  icons: {
    icon: "/favicon.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: COMPANY.name,
    legalName: COMPANY.legalName,
    url: siteUrl,
    logo: `${siteUrl}/logo/olumerium_logo_normal.png`,
    slogan: COMPANY.tagline,
    description: COMPANY.description,
    parentOrganization: {
      "@type": "Organization",
      name: COMPANY.group,
      url: COMPANY.groupUrl,
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: COMPANY.address.street,
      addressLocality: COMPANY.address.city,
      addressCountry: COMPANY.address.country,
    },
    contactPoint: COMPANY.phones.map((phone) => ({
      "@type": "ContactPoint",
      telephone: phone,
      contactType: "customer service",
      email: COMPANY.email,
    })),
  };

  return (
    <html
      lang="fr"
      className={`${cormorant.variable} ${inter.variable} scroll-smooth`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-white text-navy antialiased font-body">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
