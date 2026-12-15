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
  title: "Techiking | DevOps, Cloud, DevSecOps, AI & Product Engineering",
  description:
    "Techiking is the sister and outbound engineering brand of ALTechnovations. We deliver DevOps, Cloud, DevSecOps, VAPT, AI automation, and full-stack product engineering. Contact hello@techiking.com.",
  metadataBase: new URL("https://techiking.com"),
  openGraph: {
    title: "Techiking — Engineering-Grade Cloud, DevSecOps, AI & Software",
    description:
      "Sister brand of ALTechnovations. Ship 3x faster, cut cloud waste 30-50%, and pass every security audit.",
    url: "https://techiking.com",
    siteName: "Techiking",
    type: "website",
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
