import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: {
    default: "Techiking | DevOps, Cloud, DevSecOps, AI & Product Engineering",
    template: "%s | Techiking",
  },
  description:
    "Techiking is the sister and outbound engineering brand of ALTechnovations. We deliver DevOps, Cloud, DevSecOps, VAPT, AI automation, and full-stack product engineering. Contact hello@techiking.com.",
  metadataBase: new URL("https://techiking.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Techiking — Engineering-Grade Cloud, DevSecOps, AI & Software",
    description:
      "Sister brand of ALTechnovations. Ship 3x faster, cut cloud waste 30-50%, and pass every security audit.",
    url: "https://techiking.com/",
    siteName: "Techiking",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Techiking — DevOps, Cloud, DevSecOps, AI & Product Engineering",
    description:
      "Sister & outbound engineering brand of ALTechnovations. Reach us at hello@techiking.com.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="font-sans antialiased bg-[#060913] text-slate-100 selection:bg-orange-500/30 selection:text-orange-200">
        {children}
      </body>
    </html>
  );
}
