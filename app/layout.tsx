import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.aminebouaouda.me"),
  title: "Amine Bouaouda — Data Science, Data Engineering & AI | ENSAM Casablanca",
  description:
    "Portfolio of Amine Bouaouda, final-year Master's student in Big Data & IoT at ENSAM Casablanca. Deployed Data & AI systems: an agentic Text-to-SQL analyst (96% eval), PFE Radar on Microsoft Azure (1,325 offers), a legal RAG assistant (578 articles), VLM document extraction, and the TalentScope Maroc Power BI dashboard. Open to a 6-month PFE internship in Data & AI from February 2027, Casablanca.",
  keywords: [
    "Amine Bouaouda",
    "Data Science",
    "Data Engineering",
    "Artificial Intelligence",
    "ENSAM Casablanca",
    "Apache Spark",
    "Apache Kafka",
    "Hadoop",
    "Power BI",
    "RAG",
    "LLM Agents",
    "Python",
    "Microsoft Azure",
    "Machine Learning",
  ],
  authors: [{ name: "Amine Bouaouda" }],
  creator: "Amine Bouaouda",
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: ["fr_FR"],
    url: "https://www.aminebouaouda.me",
    title: "Amine Bouaouda — Data Science, Data Engineering & AI",
    description:
      "Final-year Master's student in Big Data & IoT at ENSAM Casablanca. Deployed Data & AI systems with live demos and measured results. Open to a 6-month PFE internship from February 2027.",
    siteName: "Amine Bouaouda",
    images: [
      {
        url: "/avatar.jpg",
        alt: "Amine Bouaouda",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "Amine Bouaouda — Data Science, Data Engineering & AI",
    description:
      "Deployed Data & AI systems: Text-to-SQL agent, PFE Radar on Azure, legal RAG, VLM extraction, TalentScope Power BI. Open to a 6-month PFE internship from February 2027.",
    images: ["/avatar.jpg"],
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      </head>
      <body>
        <div className="grid-overlay" aria-hidden="true" />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
