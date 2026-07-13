import type { Metadata } from "next";
import "./globals.css";
import SmoothScrollProvider from "@/components/animations/SmoothScrollProvider";

export const metadata: Metadata = {
  title: "ENORV BIOLOGICS — Science for Healthier Living",
  description:
    "ENORV BIOLOGICS PVT LTD develops biologic-based solutions for aquaculture, poultry, and human wellness. Science for healthier living.",
  keywords: ["biotech", "aquaculture", "poultry", "probiotics", "human wellness", "biologics", "ENORV"],
  openGraph: {
    title: "ENORV BIOLOGICS — Science for Healthier Living",
    description:
      "Biological solutions for aquaculture, poultry and human wellness.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
