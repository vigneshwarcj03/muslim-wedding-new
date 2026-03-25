import type { Metadata, Viewport } from "next";
import { Great_Vibes, Amiri, Playfair_Display } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { PetalsBackground } from "@/components/wedding/PetalsBackground";
import "./globals.css";

const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-greatvibes",
});

const amiri = Amiri({
  subsets: ["arabic"],
  weight: "400",
  variable: "--font-amiri",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: "Ahmed & Fatima - Wedding Invitation",
  description:
    "You are cordially invited to celebrate the wedding of Ahmed and Fatima. Join us for our Nikah, Mehndi, and Walima celebrations.",
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
  openGraph: {
    title: "Ahmed & Fatima - Wedding Invitation",
    description: "You are cordially invited to celebrate our wedding",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#4B0D1F",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700&family=Lora:ital,wght@0,400;0,700;1,400&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Montserrat:wght@800&family=Poppins:wght@800&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Niconne&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className={`${greatVibes.variable} ${amiri.variable} ${playfair.variable} antialiased bg-gradient-to-br from-[#3D0A2F] via-[#5A0F2C] to-[#1A0A0F] text-wedding-cream`}
      >
        {/* audio moved to WelcomeScreen for user-triggered play */}
        <PetalsBackground />
        <div className="relative z-10">{children}</div>
        <Analytics />
      </body>
    </html>
  );
}
