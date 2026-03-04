import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CompetitorIQ",
  description: "Local competitive intelligence platform",
  openGraph: {
    title: "CompetitorIQ",
    description: "Local competitive intelligence platform",
    type: "website",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
