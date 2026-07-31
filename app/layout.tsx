import type { Metadata } from "next";
import { Syne, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const syne = Syne({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Zain Azam — Digital Marketing Specialist",
  description:
    "Portfolio of Zain Azam — brand strategy, growth marketing, paid media, and social performance.",
  openGraph: {
    title: "Zain Azam — Digital Marketing",
    description:
      "Results-driven digital marketing specialist. Strategy, campaigns, and measurable growth.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${syne.variable} ${jakarta.variable} h-full antialiased`}>
      <body className="min-h-full bg-white text-navy">{children}</body>
    </html>
  );
}
