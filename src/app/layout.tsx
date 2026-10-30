import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RISE AI Technology — Custom AI Trading Technology",
  description:
    "Custom AI trading technology built around your markets, workflows and risk requirements. Quantitative research, machine learning and execution technology.",
  keywords: [
    "AI trading",
    "trading technology",
    "quantitative research",
    "machine learning",
    "risk management",
    "execution technology",
  ],
  openGraph: {
    title: "RISE AI Technology — Custom AI Trading Technology",
    description: "Built around your markets, workflows and risk requirements.",
    url: "https://riseai.technology",
    siteName: "RISE AI Technology",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
